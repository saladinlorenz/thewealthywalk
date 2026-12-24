const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');
const { serialize, deserialize } = require('node:v8');
const { hashToken, createToken, hashPassword, verifyPassword } = require('./candidate-security');
const { removePrivateFile } = require('./private-files');

module.exports = function openStore(filename, publicAccount) {
  if (!path.isAbsolute(filename) || path.resolve(filename).startsWith(path.resolve(__dirname, '../public') + path.sep)) {
    throw new Error('Use an absolute private database path');
  }
  fs.mkdirSync(path.dirname(filename), { recursive:true, mode:0o700 });
  const db = new DatabaseSync(filename);
  fs.chmodSync(filename, 0o600);
  db.exec(`PRAGMA busy_timeout=5000;
    PRAGMA synchronous=FULL;
    PRAGMA journal_mode=PERSIST;
    PRAGMA journal_size_limit=1048576;
    PRAGMA foreign_keys=ON;
    CREATE TABLE IF NOT EXISTS candidates (
      id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, account_id TEXT NOT NULL UNIQUE,
      verification TEXT UNIQUE, reset TEXT UNIQUE, data BLOB NOT NULL
    );
    CREATE TABLE IF NOT EXISTS resumes (
      id TEXT PRIMARY KEY REFERENCES candidates(id) ON DELETE CASCADE, content BLOB NOT NULL
    )`);
  function get(column, value) {
    const row = db.prepare('SELECT data FROM candidates WHERE ' + column + ' = ?').get(String(value));
    return row ? deserialize(row.data) : null;
  }
  function visible(bundle) {
    if (!bundle) return null;
    return { ...bundle, account:publicAccount(bundle.account) };
  }
  function mutate(column, key, change) {
    db.exec('BEGIN IMMEDIATE');
    try {
      const bundle = get(column,key);
      const result = bundle ? change(bundle) : null;
      if (bundle && result) {
        const a = bundle.account;
        db.prepare('UPDATE candidates SET verification=?, reset=?, data=? WHERE id=?')
          .run(a.verificationTokenHash || null,a.resetTokenHash || null,serialize(bundle),bundle.applicant._id);
      }
      db.exec('COMMIT');
      return result;
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }
  const normalize = email => String(email).trim().toLowerCase();
  return {
    databaseReady: () => db.isOpen,
    async insert(applicant, account, application, token) {
      const bundle = { applicant, account, languages:application.languages,
        skills:application.skills.map(skill=>({skill})), notes:[], tests:[] };
      let result;
      db.exec('BEGIN IMMEDIATE');
      try {
        result = db.prepare('INSERT INTO candidates (id,email,account_id,verification,data) VALUES (?,?,?,?,?) ON CONFLICT(email) DO NOTHING')
          .run(applicant._id,applicant.email,account._id,account.verificationTokenHash,serialize(bundle));
        if (result.changes && applicant.cv) db.prepare('INSERT INTO resumes (id,content) VALUES (?,?)').run(applicant._id,application.cv.buffer);
        db.exec('COMMIT');
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
      return result.changes ? {applicant,account:publicAccount(account),verificationToken:token.raw,duplicate:false} : {duplicate:true};
    },
    getResume: id => db.prepare('SELECT content FROM resumes WHERE id=?').get(id)?.content,
    getApplicantBundle: id => visible(get('id',id)),
    listApplicantBundles: () => db.prepare('SELECT data FROM candidates ORDER BY rowid DESC').all().map(row=>visible(deserialize(row.data))),
    getApplicantAccountById: id => publicAccount(get('account_id',id)?.account),
    authenticateApplicant(email,password) {
      const a = get('email',normalize(email))?.account;
      return a?.verifiedAt && verifyPassword(password,a.passwordHash) ? publicAccount(a) : null;
    },
    verifyApplicantEmail(raw) {
      return mutate('verification',hashToken(raw),({account:a})=>{
        if (!(a.verificationExpiresAt > new Date())) return null;
        a.verifiedAt = new Date();
        delete a.verificationTokenHash;
        delete a.verificationExpiresAt;
        return publicAccount(a);
      });
    },
    renewVerification(email) {
      return mutate('email',normalize(email),({account:a})=>{
        if (a.verifiedAt) return null;
        const token = createToken();
        a.verificationTokenHash = token.hash;
        a.verificationExpiresAt = new Date(Date.now()+86400000);
        return token.raw;
      });
    },
    requestPasswordReset(email) {
      return mutate('email',normalize(email),({account:a})=>{
        if (!a.verifiedAt) return null;
        const token = createToken();
        a.resetTokenHash = token.hash;
        a.resetExpiresAt = new Date(Date.now()+3600000);
        return token.raw;
      });
    },
    resetApplicantPassword(raw,password) {
      return mutate('reset',hashToken(raw),({account:a})=>{
        if (!(a.resetExpiresAt > new Date())) return null;
        a.passwordHash = hashPassword(password);
        delete a.resetTokenHash;
        delete a.resetExpiresAt;
        return publicAccount(a);
      });
    },
    addNote: (id,note,author) => mutate('id',id,b=>b.notes.unshift({note,author,createdAt:new Date()})),
    updateStatus: (id,status) => mutate('id',id,b=>Object.assign(b.applicant,{status,updatedAt:new Date()})),
    labUpdate(id,action) {
      return mutate('id',id,b=>require('./visual-labs').update(b.applicant,action));
    },
    saveLesson(id,lesson,score) {
      return mutate('id',id,b=>{
        b.applicant.academy ||= {};
        return require('./academy').record(b.applicant.academy,lesson,score);
      });
    },
    savePractice(id,mode,correct) {
      if (!['image','text','audio'].includes(mode) || !Number.isInteger(correct) || correct<0 || correct>3) return false;
      return mutate('id',id,b=>{
        b.applicant.practice ||= {};
        b.applicant.practice[mode] = { correct, updatedAt:new Date() };
        return true;
      });
    },
    async deleteApplicant(id) {
      const row = db.prepare('DELETE FROM candidates WHERE id=? RETURNING data').get(id);
      if (!row) return false;
      const cv = deserialize(row.data).applicant.cv;
      if (cv && cv.storedName !== 'sqlite') await removePrivateFile(cv.storedName);
      return true;
    }
  };
};
