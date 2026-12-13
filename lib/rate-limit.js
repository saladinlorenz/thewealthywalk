const attempts = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function applicationRateLimit(req, res, next) {
  const now = Date.now();
  const key = req.ip || req.socket.remoteAddress || 'unknown';
  const recent = (attempts.get(key) || []).filter(timestamp => timestamp > now - WINDOW_MS);
  recent.push(now);
  attempts.set(key, recent);
  if (recent.length > MAX_ATTEMPTS) return res.status(429).render('annotator-network', {
    meta: { ...req.t.siteOrganization.joinMeta, noindex: true },
    values: {}, languages: [], skills: [], tools: [], consent: false,
    error: req.t.contact.form.rateLimit, sent: false, contactEmail: 'hello@thewealthywalk.com', formEnabled: true
  });
  next();
}

module.exports = { applicationRateLimit };
