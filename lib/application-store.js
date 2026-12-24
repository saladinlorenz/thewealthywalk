const crypto = require('crypto');
const mongoose = require('mongoose');
const Applicant = require('../models/applicant');
const ApplicantLanguage = require('../models/applicant-language');
const ApplicantSkill = require('../models/applicant-skill');
const TestResult = require('../models/test-result');
const AdminNote = require('../models/admin-note');
const ApplicantAccount = require('../models/applicant-account');
const { scoreApplication } = require('./scoring');
const { storePrivateFile, removePrivateFile } = require('./private-files');
const { hashPassword, verifyPassword, createToken, hashToken } = require('./candidate-security');

const sqliteEnabled = Boolean(process.env.RECRUITMENT_DB) && !process.env.MONGODB_URI && process.env.DEV_MEMORY_DB !== '1';
const sqlite = sqliteEnabled && Number(process.versions.node.split('.')[0]) >= 24
  ? require('./sqlite-store')(process.env.RECRUITMENT_DB, publicAccount) : null;
const memoryEnabled = process.env.DEV_MEMORY_DB === '1';
const memoryState = { applicants: [], languages: [], skills: [], tests: [], notes: [], accounts: [] };

function databaseReady() {
  return memoryEnabled || Boolean(sqlite?.databaseReady()) || mongoose.connection.readyState === 1;
}

function memoryId() {
  return crypto.randomBytes(12).toString('hex');
}

function applicantValues(applicant) {
  return {
    experienceLevel: applicant.experienceLevel,
    hours: applicant.hours,
    computer: applicant.computer ? 'yes' : 'no',
    headset: applicant.headset ? 'yes' : 'no'
  };
}

function accountForApplicant(applicantId) {
  return memoryState.accounts.find(account => String(account.applicantId) === String(applicantId)) || null;
}

function publicAccount(account) {
  if (!account) return null;
  return { _id: account._id, applicantId: account.applicantId, email: account.email, preferredLocale: account.preferredLocale, verifiedAt: account.verifiedAt, createdAt: account.createdAt };
}

function accountPayload(application, applicantId, token) {
  return {
    applicantId,
    email: application.values.email.toLowerCase(),
    preferredLocale: application.locale === 'fr' ? 'fr' : 'en',
    passwordHash: hashPassword(application.values.password),
    verificationTokenHash: token.hash,
    verificationExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    createdAt: new Date(),
    updatedAt: new Date()
  };
}

async function saveApplication(application, resumeType) {
  if (!databaseReady()) throw new Error('Database is not configured or connected');
  const email = application.values.email.toLowerCase();
  if (memoryEnabled || sqlite) {
    if (memoryState.applicants.some(applicant => applicant.email === email) || memoryState.accounts.some(account => account.email === email)) return { duplicate: true };
    const values = application.values;
    const cv = application.cv && resumeType
      ? (sqlite ? { storedName:'sqlite', originalName:application.cv.originalname, mimeType:resumeType.mimeType, size:application.cv.size }
        : await storePrivateFile(application.cv, resumeType)) : undefined;
    const score = scoreApplication({ values, languages: application.languages });
    const applicant = {
      _id: memoryId(), source: application.source || 'web', name: values.name, email, whatsapp: values.whatsapp, country: values.country, city: values.city,
      timezone: values.timezone, adult: values.adult === 'yes', primarySpecialty: values.primarySpecialty, experienceLevel: values.experienceLevel,
      workerType: values.workerType, instructionFollowing: values.instructionFollowing,
      platforms: values.platforms, domains: values.domains, educationLevel: values.educationLevel, diploma: values.diploma,
      fieldOfStudy: values.fieldOfStudy, institution: values.institution, graduationYear: values.graduationYear === '' ? undefined : Number(values.graduationYear),
      certifications: values.certifications, professionalStatus: values.professionalStatus, currentOccupation: values.currentOccupation, industryExpertise: values.industryExpertise,
      professionalExperience: values.professionalExperience, annotationVolume: values.annotationVolume, qualityExperience: values.qualityExperience,
      projectExample: values.projectExample, portfolio: values.portfolio,
      hours: Number(values.hours), slots: values.slots, computer: values.computer === 'yes', internet: values.internet,
      headset: values.headset === 'yes', rate: values.rate === '' ? undefined : Number(values.rate), paymentMethod: values.paymentMethod,
      sensitiveContentConsent: values.sensitiveContentConsent === 'yes',
      status: 'new', score: score.total, scoreMax: score.max, scoreComponents: score.components, cv,
      consentAt: new Date(), createdAt: new Date(), updatedAt: new Date()
    };
    const token = createToken();
    const account = accountPayload(application, applicant._id, token);
    account._id = memoryId();
    if (sqlite) return sqlite.insert(applicant, account, application, token);
    memoryState.applicants.push(applicant);
    memoryState.languages.push(...application.languages.map(language => ({ ...language, applicantId: applicant._id })));
    memoryState.skills.push(...application.skills.map(skill => ({ applicantId: applicant._id, skill })));
    memoryState.accounts.push(account);
    return { applicant, account: publicAccount(account), verificationToken: token.raw, duplicate: false };
  }

  const existing = await Applicant.exists({ email }) || await ApplicantAccount.exists({ email });
  if (existing) return { duplicate: true };
  const values = application.values;
  const cv = application.cv && resumeType ? await storePrivateFile(application.cv, resumeType) : undefined;
  let createdApplicant;
  try {
    const score = scoreApplication({ values, languages: application.languages });
    const applicant = await Applicant.create({
      source: application.source || 'web', name: values.name, email, whatsapp: values.whatsapp, country: values.country, city: values.city,
      timezone: values.timezone, adult: values.adult === 'yes', primarySpecialty: values.primarySpecialty, experienceLevel: values.experienceLevel,
      workerType: values.workerType, instructionFollowing: values.instructionFollowing,
      platforms: values.platforms, domains: values.domains, educationLevel: values.educationLevel, diploma: values.diploma,
      fieldOfStudy: values.fieldOfStudy, institution: values.institution, graduationYear: values.graduationYear === '' ? undefined : Number(values.graduationYear),
      certifications: values.certifications, professionalStatus: values.professionalStatus, currentOccupation: values.currentOccupation, industryExpertise: values.industryExpertise,
      professionalExperience: values.professionalExperience, annotationVolume: values.annotationVolume, qualityExperience: values.qualityExperience,
      projectExample: values.projectExample, portfolio: values.portfolio,
      hours: Number(values.hours), slots: values.slots, computer: values.computer === 'yes', internet: values.internet,
      headset: values.headset === 'yes', rate: values.rate === '' ? undefined : Number(values.rate), paymentMethod: values.paymentMethod,
      sensitiveContentConsent: values.sensitiveContentConsent === 'yes',
      score: score.total, scoreMax: score.max, scoreComponents: score.components, cv, consentAt: new Date()
    });
    createdApplicant = applicant;
    await ApplicantLanguage.insertMany(application.languages.map(language => ({ ...language, applicantId: applicant._id })));
    await ApplicantSkill.insertMany(application.skills.map(skill => ({ applicantId: applicant._id, skill })));
    const token = createToken();
    const account = await ApplicantAccount.create(accountPayload(application, applicant._id, token));
    return { applicant, account: publicAccount(account), verificationToken: token.raw, duplicate: false };
  } catch (error) {
    if (createdApplicant) {
      await Promise.allSettled([
        Applicant.deleteOne({ _id: createdApplicant._id }), ApplicantLanguage.deleteMany({ applicantId: createdApplicant._id }),
        ApplicantSkill.deleteMany({ applicantId: createdApplicant._id }), ApplicantAccount.deleteMany({ applicantId: createdApplicant._id })
      ]);
    }
    if (cv) await removePrivateFile(cv.storedName);
    if (error.code === 11000) return { duplicate: true };
    throw error;
  }
}

async function getApplicantBundle(id) {
  if (memoryEnabled) {
    const applicant = memoryState.applicants.find(item => String(item._id) === String(id));
    if (!applicant) return null;
    return {
      applicant,
      languages: memoryState.languages.filter(item => String(item.applicantId) === String(id)),
      skills: memoryState.skills.filter(item => String(item.applicantId) === String(id)),
      account: publicAccount(accountForApplicant(id)),
      tests: memoryState.tests.filter(item => String(item.applicantId) === String(id)).sort((a, b) => b.createdAt - a.createdAt),
      notes: memoryState.notes.filter(item => String(item.applicantId) === String(id)).sort((a, b) => b.createdAt - a.createdAt)
    };
  }
  const applicant = await Applicant.findById(id).lean();
  if (!applicant) return null;
  const [languages, skills, account, tests, notes] = await Promise.all([
    ApplicantLanguage.find({ applicantId: id }).sort({ language: 1 }).lean(),
    ApplicantSkill.find({ applicantId: id }).sort({ skill: 1 }).lean(),
    ApplicantAccount.findOne({ applicantId: id }).select('-passwordHash -verificationTokenHash -resetTokenHash').lean(),
    TestResult.find({ applicantId: id }).sort({ createdAt: -1 }).lean(),
    AdminNote.find({ applicantId: id }).sort({ createdAt: -1 }).lean()
  ]);
  return { applicant, languages, skills, account, tests, notes };
}

async function listApplicantBundles() {
  if (memoryEnabled) {
    return memoryState.applicants.slice().sort((a, b) => b.createdAt - a.createdAt).map(applicant => ({
      applicant,
      languages: memoryState.languages.filter(item => String(item.applicantId) === String(applicant._id)),
      skills: memoryState.skills.filter(item => String(item.applicantId) === String(applicant._id)),
      account: publicAccount(accountForApplicant(applicant._id)),
      notes: memoryState.notes.filter(item => String(item.applicantId) === String(applicant._id)).sort((a, b) => b.createdAt - a.createdAt)
    }));
  }
  const applicants = await Applicant.find().sort({ createdAt: -1 }).lean();
  if (!applicants.length) return [];
  const ids = applicants.map(applicant => applicant._id);
  const [languages, skills, accounts, notes] = await Promise.all([
    ApplicantLanguage.find({ applicantId: { $in: ids } }).lean(),
    ApplicantSkill.find({ applicantId: { $in: ids } }).lean(),
    ApplicantAccount.find({ applicantId: { $in: ids } }).select('-passwordHash -verificationTokenHash -resetTokenHash').lean(),
    AdminNote.find({ applicantId: { $in: ids } }).sort({ createdAt: -1 }).lean()
  ]);
  const byId = values => values.reduce((map, value) => {
    const key = String(value.applicantId);
    (map[key] ||= []).push(value);
    return map;
  }, {});
  const languageMap = byId(languages);
  const skillMap = byId(skills);
  const noteMap = byId(notes);
  const accountMap = byId(accounts);
  return applicants.map(applicant => ({
    applicant,
    languages: languageMap[String(applicant._id)] || [],
    skills: skillMap[String(applicant._id)] || [],
    account: accountMap[String(applicant._id)]?.[0] || null,
    notes: noteMap[String(applicant._id)] || []
  }));
}

async function recordTestResult(id, specialty, scorePercent, answers) {
  const bundle = await getApplicantBundle(id);
  if (!bundle) return null;
  const score = scoreApplication({
    values: applicantValues(bundle.applicant),
    languages: bundle.languages,
    testPercent: scorePercent
  });
  const now = new Date();
  const test = { applicantId: id, specialty, scorePercent, answers, createdAt: now };
  if (memoryEnabled) {
    memoryState.tests.push(test);
    Object.assign(bundle.applicant, { score: score.total, scoreMax: score.max, scoreComponents: score.components, updatedAt: now });
    if (bundle.applicant.status === 'new') bundle.applicant.status = 'tested';
    return test;
  }
  await TestResult.create(test);
  await Applicant.findByIdAndUpdate(id, {
    score: score.total, scoreMax: score.max, scoreComponents: score.components,
    ...(bundle.applicant.status === 'new' ? { status: 'tested' } : {}), updatedAt: now
  });
  return test;
}

async function addNote(id, note, author) {
  if (!note) return;
  if (memoryEnabled) return memoryState.notes.push({ applicantId: id, note, author, createdAt: new Date() });
  await AdminNote.create({ applicantId: id, note, author });
}

async function updateStatus(id, status) {
  if (memoryEnabled) {
    const applicant = memoryState.applicants.find(item => String(item._id) === String(id));
    if (applicant) Object.assign(applicant, { status, updatedAt: new Date() });
    return;
  }
  await Applicant.findByIdAndUpdate(id, { status, updatedAt: new Date() });
}

async function deleteApplicant(id) {
  const bundle = await getApplicantBundle(id);
  if (!bundle) return false;
  if (memoryEnabled) {
    memoryState.applicants = memoryState.applicants.filter(item => String(item._id) !== String(id));
    memoryState.languages = memoryState.languages.filter(item => String(item.applicantId) !== String(id));
    memoryState.skills = memoryState.skills.filter(item => String(item.applicantId) !== String(id));
    memoryState.tests = memoryState.tests.filter(item => String(item.applicantId) !== String(id));
    memoryState.notes = memoryState.notes.filter(item => String(item.applicantId) !== String(id));
    memoryState.accounts = memoryState.accounts.filter(item => String(item.applicantId) !== String(id));
    if (bundle.applicant.cv?.storedName) await removePrivateFile(bundle.applicant.cv.storedName);
    return true;
  }
  await Promise.all([
    Applicant.deleteOne({ _id: id }), ApplicantLanguage.deleteMany({ applicantId: id }),
    ApplicantSkill.deleteMany({ applicantId: id }), TestResult.deleteMany({ applicantId: id }),
    AdminNote.deleteMany({ applicantId: id }),
    ApplicantAccount.deleteOne({ applicantId: id }),
    bundle.applicant.cv?.storedName ? removePrivateFile(bundle.applicant.cv.storedName) : Promise.resolve()
  ]);
  return true;
}

async function verifyApplicantEmail(rawToken) {
  const tokenHash = hashToken(rawToken);
  if (memoryEnabled) {
    const account = memoryState.accounts.find(item => item.verificationTokenHash === tokenHash && item.verificationExpiresAt > new Date());
    if (!account) return null;
    Object.assign(account, { verifiedAt: new Date(), verificationTokenHash: undefined, verificationExpiresAt: undefined, updatedAt: new Date() });
    return publicAccount(account);
  }
  const account = await ApplicantAccount.findOneAndUpdate(
    { verificationTokenHash: tokenHash, verificationExpiresAt: { $gt: new Date() } },
    { $set: { verifiedAt: new Date(), updatedAt: new Date() }, $unset: { verificationTokenHash: 1, verificationExpiresAt: 1 } },
    { new: true }
  ).select('-passwordHash -verificationTokenHash -resetTokenHash').lean();
  return account;
}

async function requestPasswordReset(email) {
  const normalized = String(email || '').trim().toLowerCase();
  const token = createToken();
  const expires = new Date(Date.now() + 60 * 60 * 1000);
  if (memoryEnabled) {
    const account = memoryState.accounts.find(item => item.email === normalized && item.verifiedAt);
    if (!account) return null;
    Object.assign(account, { resetTokenHash: token.hash, resetExpiresAt: expires, updatedAt: new Date() });
    return token.raw;
  }
  const account = await ApplicantAccount.findOneAndUpdate(
    { email: normalized, verifiedAt: { $exists: true, $ne: null } },
    { $set: { resetTokenHash: token.hash, resetExpiresAt: expires, updatedAt: new Date() } },
    { new: true }
  ).lean();
  return account ? token.raw : null;
}

async function resetApplicantPassword(rawToken, password) {
  const tokenHash = hashToken(rawToken);
  const passwordHash = hashPassword(password);
  if (memoryEnabled) {
    const account = memoryState.accounts.find(item => item.resetTokenHash === tokenHash && item.resetExpiresAt > new Date());
    if (!account) return null;
    Object.assign(account, { passwordHash, resetTokenHash: undefined, resetExpiresAt: undefined, updatedAt: new Date() });
    return publicAccount(account);
  }
  const account = await ApplicantAccount.findOneAndUpdate(
    { resetTokenHash: tokenHash, resetExpiresAt: { $gt: new Date() } },
    { $set: { passwordHash, updatedAt: new Date() }, $unset: { resetTokenHash: 1, resetExpiresAt: 1 } },
    { new: true }
  ).select('-passwordHash -verificationTokenHash -resetTokenHash').lean();
  return account;
}

async function authenticateApplicant(email, password) {
  const normalized = String(email || '').trim().toLowerCase();
  const account = memoryEnabled
    ? memoryState.accounts.find(item => item.email === normalized)
    : await ApplicantAccount.findOne({ email: normalized }).lean();
  if (!account || !account.verifiedAt || !verifyPassword(password, account.passwordHash)) return null;
  return publicAccount(account);
}

async function getApplicantAccountById(id) {
  if (memoryEnabled) return publicAccount(memoryState.accounts.find(item => String(item._id) === String(id)));
  return ApplicantAccount.findById(id).select('-passwordHash -verificationTokenHash -resetTokenHash').lean();
}

async function savePractice(id, mode, correct) {
  if (!['image', 'text', 'audio'].includes(mode) || !Number.isInteger(correct) || correct < 0 || correct > 3) return false;
  const result = { correct, updatedAt: new Date() };
  if (memoryEnabled) {
    const applicant = memoryState.applicants.find(item => String(item._id) === String(id));
    if (!applicant) return false;
    applicant.practice ||= {};
    applicant.practice[mode] = result;
    return true;
  }
  const saved = await Applicant.updateOne({ _id: id }, { $set: { ['practice.' + mode]: result } });
  return saved.matchedCount === 1;
}

async function renewVerification(email) {
  const normalized = String(email).trim().toLowerCase();
  const token = createToken();
  const update = { verificationTokenHash: token.hash, verificationExpiresAt: new Date(Date.now() + 86400000) };
  if (memoryEnabled) {
    const account = memoryState.accounts.find(item => item.email === normalized && !item.verifiedAt);
    if (!account) return null;
    Object.assign(account, update);
    return token.raw;
  }
  const saved = await ApplicantAccount.updateOne({ email: normalized, verifiedAt: null }, { $set: update });
  return saved.matchedCount ? token.raw : null;
}

async function saveLesson(id, lesson, score) {
  const {record} = require('./academy');
  if (memoryEnabled) {
    const applicant = memoryState.applicants.find(item=>String(item._id)===String(id));
    if (!applicant) return false;
    applicant.academy ||= {};
    return record(applicant.academy,lesson,score);
  }
  if (!record({},lesson,score)) return false;
  const prefix = 'academy.' + lesson;
  const saved = await Applicant.updateOne({_id:id},{
    $max:{[prefix+'.best']:score}, $inc:{[prefix+'.attempts']:1}, $set:{[prefix+'.updatedAt']:new Date()}
  });
  return saved.matchedCount === 1;
}

async function labUpdate(id,action) {
  const update=require('./visual-labs').update;
  if(memoryEnabled){
    const applicant=memoryState.applicants.find(a=>String(a._id)===String(id));
    return applicant && update(applicant,action);
  }
  const applicant=await Applicant.findById(id).select('labs').lean();
  if(!applicant) return false;
  const previous=applicant.labs?.version || 0;
  if(!update(applicant,action)) return false;
  const result=await Applicant.updateOne({_id:id,'labs.version':previous || {$exists:false}},{$set:{labs:applicant.labs}});
  return result.matchedCount===1;
}

module.exports = { labUpdate, saveLesson, savePractice, renewVerification, databaseReady, saveApplication, getApplicantBundle, listApplicantBundles, recordTestResult, addNote, updateStatus, deleteApplicant, verifyApplicantEmail, requestPasswordReset, resetApplicantPassword, authenticateApplicant, getApplicantAccountById };

if (sqlite) {
  const { insert, ...operations } = sqlite;
  Object.assign(module.exports, operations);
} else if (sqliteEnabled) {
  // Keep the hosting provider's Node 20 web runtime. Only SQLite needs Node 24.
  module.exports = require('./store-worker').connect();
}
