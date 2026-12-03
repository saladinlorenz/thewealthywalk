const en = require("../locales/en");
const fr = require("../locales/fr");

const LOCALES = { en, fr };
const DEFAULT = "en";
const SITE_URL = (process.env.SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

// Resolve language: cookie -> Accept-Language -> default.
// ?lang=xx switches language for the current page (sets cookie, redirects).
function localeMiddleware(req, res, next) {
  const requested = req.query.lang;
  if (requested && LOCALES[requested]) {
    res.cookie("lang", requested, { maxAge: 365 * 24 * 60 * 60 * 1000, httpOnly: true, sameSite: "lax" });
    const cleanUrl = req.originalUrl.replace(/([?&])lang=[^&]*&?/, "$1").replace(/[?&]$/, "");
    return res.redirect(cleanUrl || "/");
  }

  let code = req.cookies && req.cookies.lang;
  if (!code || !LOCALES[code]) {
    const accept = (req.headers["accept-language"] || "").toLowerCase();
    code = accept.startsWith("fr") ? "fr" : DEFAULT;
  }

  const t = LOCALES[code];
  req.locale = code;
  req.t = t;
  res.locals.locale = code;
  res.locals.t = t;
  res.locals.siteUrl = SITE_URL;
  // Canonical path (no trailing slash) for canonical/og:url/hreflang
  let p = req.path;
  if (p !== "/" && p.endsWith("/")) p = p.replace(/\/+$/, "");
  res.locals.canonicalPath = p;
  // Analytics (GA4) — only loaded when GA_ID is set in the environment
  res.locals.gaId = process.env.GA_ID || "";
  next();
}

module.exports = localeMiddleware;
