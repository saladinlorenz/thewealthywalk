const crypto = require('crypto');

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const key = crypto.scryptSync(password, salt, 64);
  return 'scrypt$' + salt + '$' + key.toString('base64');
}

function verifyPassword(password, encoded) {
  const [scheme, salt, base64] = String(encoded || '').split('$');
  if (scheme !== 'scrypt' || !salt || !base64) return false;
  try {
    const expected = Buffer.from(base64, 'base64');
    if (expected.length !== 64) return false;
    const actual = crypto.scryptSync(password, salt, 64);
    return crypto.timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

function createToken() {
  const raw = crypto.randomBytes(32).toString('base64url');
  return { raw, hash: hashToken(raw) };
}

function hashToken(raw) {
  return crypto.createHash('sha256').update(String(raw || '')).digest('hex');
}

module.exports = { hashPassword, verifyPassword, createToken, hashToken };
