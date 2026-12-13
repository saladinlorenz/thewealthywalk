const attempts = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

function candidateRateLimit(req, res, next) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const recent = (attempts.get(ip) || []).filter(timestamp => timestamp > now - WINDOW_MS);
  recent.push(now);
  attempts.set(ip, recent);
  if (recent.length > MAX_ATTEMPTS) {
    res.set('Retry-After', String(Math.ceil(WINDOW_MS / 1000)));
    return res.status(429).send('Too many attempts. Please try again later.');
  }
  next();
}

module.exports = { candidateRateLimit };
