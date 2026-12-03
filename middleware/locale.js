const en = require("../locales/en");
const fr = require("../locales/fr");

const LOCALES = { en, fr };
const DEFAULT = "en";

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
  next();
}

module.exports = localeMiddleware;
