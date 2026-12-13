const crypto = require('crypto');

const COOKIE_NAME = 'ww_candidate_session';
const MAX_AGE_SECONDS = 7 * 24 * 60 * 60;

function secret() {
  return process.env.CANDIDATE_SESSION_SECRET || process.env.ADMIN_PASSWORD_HASH || 'development-only-candidate-session-secret';
}

function sign(value) {
  return crypto.createHmac('sha256', secret()).update(value).digest('base64url');
}

function issueCandidateSession(res, accountId) {
  const payload = Buffer.from(JSON.stringify({ id: String(accountId), exp: Date.now() + MAX_AGE_SECONDS * 1000 })).toString('base64url');
  res.cookie(COOKIE_NAME, payload + '.' + sign(payload), {
    httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: MAX_AGE_SECONDS * 1000, path: '/'
  });
}

function candidateAccountId(req) {
  const value = req.cookies?.[COOKIE_NAME] || '';
  const [payload, signature] = value.split('.');
  const expected = payload ? sign(payload) : '';
  if (!payload || !signature || signature.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data.exp > Date.now() ? data.id : null;
  } catch {
    return null;
  }
}

function clearCandidateSession(res) {
  res.clearCookie(COOKIE_NAME, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/' });
}

function requireCandidate(req, res, next) {
  const id = candidateAccountId(req);
  if (!id) return res.redirect(res.locals.urlFor('/candidate-login'));
  req.candidateAccountId = id;
  next();
}

module.exports = { issueCandidateSession, candidateAccountId, clearCandidateSession, requireCandidate };
