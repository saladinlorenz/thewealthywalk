const editorial = require('../locales/editorial');
const en = editorial(require('../locales/en'), false);
const fr = editorial(require('../locales/fr'), true);
const { servicePath } = require('../lib/servicePaths');

const SITE_URL = (process.env.SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

function localizedPath(path, locale) {
  return locale === 'fr' ? '/fr' + (path === '/' ? '' : path) : path;
}

function localeMiddleware(req, res, next) {
  const french = req.path === '/fr' || req.path.startsWith('/fr/');
  const path = french ? req.path.slice(3) || '/' : req.path;
  const locale = french ? 'fr' : 'en';
  const query = new URLSearchParams(req.url.slice(req.path.length));
  const requested = query.get('lang');

  if (req.method === 'GET' && (requested === 'fr' || requested === 'en') && /^\/(?![\\/])/.test(path)) {
    query.delete('lang');
    const search = query.toString();
    return res.redirect(301, localizedPath(path, requested) + (search ? '?' + search : ''));
  }

  const t = french ? fr : en;
  const search = query.toString();
  const alternate = french ? 'en' : 'fr';
  Object.assign(res.locals, {
    t,
    locale,
    pagePath: path,
    siteUrl: SITE_URL,
    canonicalPath: localizedPath(path, locale),
    englishPath: localizedPath(path, 'en'),
    frenchPath: localizedPath(path, 'fr'),
    switchPath: localizedPath(path, alternate) + (search ? '?' + search : ''),
    urlFor: target => localizedPath(target, locale),
    serviceUrl: id => localizedPath(servicePath(id), locale),
    gaId: process.env.GA_ID || ''
  });
  req.t = t;
  req.locale = locale;
  if (french) req.url = path + req.url.slice(req.path.length);
  next();
}

module.exports = { localeMiddleware, localizedPath };
