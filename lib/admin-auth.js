const crypto = require('crypto');
const failedAttempts = new Map();
const AUTH_WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 10;
const CSRF_COOKIE = 'ww_admin_csrf';

function parseHash(value) {
  const [scheme, salt, encoded] = String(value || '').split('$');
  return scheme === 'scrypt' && salt && encoded ? { salt, key: Buffer.from(encoded, 'base64') } : null;
}

function verifyPassword(password, encoded) {
  const parsed = parseHash(encoded);
  if (!parsed || parsed.key.length !== 64) return false;
  const derived = crypto.scryptSync(password, parsed.salt, 64);
  return crypto.timingSafeEqual(derived, parsed.key);
}

function unauthorized(res) {
  res.set('WWW-Authenticate', 'Basic realm="The Wealthy Walk admin"');
  return res.status(401).send('Authentication required');
}

function csrfMatches(expected, supplied) {
  if (!expected || !supplied || !/^[a-f0-9]{64}$/.test(expected) || !/^[a-f0-9]{64}$/.test(supplied)) return false;
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(supplied));
}

function adminAuth(req, res, next) {
  res.set('Cache-Control', 'no-store');
  res.set('Pragma', 'no-cache');
  if (process.env.NODE_ENV === 'production' && !req.secure) return res.status(400).send('Admin requires HTTPS');
  const header = req.headers.authorization || '';
  const [scheme, encoded] = header.split(' ');
  if (scheme !== 'Basic' || !encoded) return unauthorized(res);
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const recentFailures = (failedAttempts.get(ip) || []).filter(timestamp => timestamp > now - AUTH_WINDOW_MS);
  if (recentFailures.length >= MAX_FAILED_ATTEMPTS) {
    res.set('Retry-After', String(Math.ceil(AUTH_WINDOW_MS / 1000)));
    return res.status(429).send('Too many authentication attempts');
  }
  let username;
  let password;
  try {
    const decoded = Buffer.from(encoded, 'base64').toString('utf8');
    const separator = decoded.indexOf(':');
    username = separator === -1 ? decoded : decoded.slice(0, separator);
    password = separator === -1 ? '' : decoded.slice(separator + 1);
  } catch {
    recentFailures.push(now);
    failedAttempts.set(ip, recentFailures);
    return unauthorized(res);
  }
  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD_HASH || username !== process.env.ADMIN_USERNAME || !verifyPassword(password, process.env.ADMIN_PASSWORD_HASH)) {
    recentFailures.push(now);
    failedAttempts.set(ip, recentFailures);
    return unauthorized(res);
  }
  failedAttempts.delete(ip);
  const cookieToken = req.cookies?.[CSRF_COOKIE];
  const csrfToken = /^[a-f0-9]{64}$/.test(cookieToken || '') ? cookieToken : crypto.randomBytes(32).toString('hex');
  if (csrfToken !== cookieToken) res.cookie(CSRF_COOKIE, csrfToken, { httpOnly: false, sameSite: 'strict', secure: Boolean(req.secure), maxAge: 2 * 60 * 60 * 1000, path: '/' });
  res.locals.adminCsrf = csrfToken;
  if (req.method !== 'GET' && req.method !== 'HEAD' && req.method !== 'OPTIONS' && !csrfMatches(csrfToken, req.body?._csrf || req.get('x-csrf-token'))) {
    return res.status(403).send('CSRF validation failed');
  }
  req.adminUser = username;
  next();
}

module.exports = { adminAuth, verifyPassword };
