const crypto = require('crypto');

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

function adminAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, encoded] = header.split(' ');
  if (scheme !== 'Basic' || !encoded) {
    res.set('WWW-Authenticate', 'Basic realm="The Wealthy Walk admin"');
    return res.status(401).send('Authentication required');
  }
  let username;
  let password;
  try {
    const decoded = Buffer.from(encoded, 'base64').toString('utf8');
    const separator = decoded.indexOf(':');
    username = separator === -1 ? decoded : decoded.slice(0, separator);
    password = separator === -1 ? '' : decoded.slice(separator + 1);
  } catch {
    return res.status(401).send('Authentication required');
  }
  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD_HASH || username !== process.env.ADMIN_USERNAME || !verifyPassword(password, process.env.ADMIN_PASSWORD_HASH)) {
    res.set('WWW-Authenticate', 'Basic realm="The Wealthy Walk admin"');
    return res.status(401).send('Authentication required');
  }
  req.adminUser = username;
  next();
}

module.exports = { adminAuth, verifyPassword };
