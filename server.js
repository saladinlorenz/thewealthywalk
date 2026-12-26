require('dotenv').config();
// Hostinger rotates the application folder on each build. Keep data and settings outside it.
const releasePath = require('fs').realpathSync(__dirname);
if (releasePath.includes('/domains/thewealthywalk.com/hbuilds/versions/')) {
  const privateConfig = require('path').resolve(releasePath, '../../../../.recruitment/settings.env');
  const { parsed } = require('dotenv').config({path:privateConfig,quiet:true});
  if (parsed?.SMTP_PASS) process.env.SMTP_PASS = parsed.SMTP_PASS;
}
const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const SITE_URL = (process.env.SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');
const SITE_HOST = (() => { try { return new URL(SITE_URL).host.toLowerCase(); } catch { return 'localhost'; } })();
const { localeMiddleware, localizedPath } = require('./middleware/locale');
const { servicePath } = require('./lib/servicePaths');
const serviceIds = require('./locales/en').services.list.map(service => service.id);
const { blogSlugs, blogDates } = require('./lib/blogMeta');

// 📊 Database Connection (optional — site works without it)
const MONGODB_URI = process.env.MONGODB_URI;
if (MONGODB_URI) {
  mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
    .then(() => console.log('📊 Database connected'))
    .catch(err => console.warn('⚠️ DB error (continuing without DB):', err.message));
} else if (process.env.RECRUITMENT_DB) {
  console.log('Private recruitment database configured');
} else {
  console.log('No database configured');
}

// 🔒 Security & Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(cookieParser());
morgan.token('url', req => req.originalUrl.split('?')[0]);
app.use(morgan('dev'));

// Resolve the real client IP when running behind a local reverse proxy
// (nginx/apache on loopback or private ranges) — used by the rate limiter.
// Direct exposure is unaffected: peers are public, so req.ip stays the client.
app.set('trust proxy', ['loopback', 'linklocal', 'uniquelocal']);

// 🌐 Host & URL normalization (SEO: one canonical URL per page)
// 1) www -> apex (301)
app.use((req, res, next) => {
  const host = (req.headers.host || '').split(':')[0].toLowerCase();
  if (host.startsWith('www.') && host !== SITE_HOST) {
    return res.redirect(301, SITE_URL + req.originalUrl);
  }
  next();
});
// 2) trailing slash -> no trailing slash (301)
app.use((req, res, next) => {
  if (req.path !== '/' && req.path.endsWith('/')) {
    const clean = req.path.replace(/\/+$/, '');
    const qs = req.originalUrl.slice(req.path.length);
    return res.redirect(301, clean + qs);
  }
  next();
});

app.use(localeMiddleware);
if (process.env.RECRUITMENT_DB) {
  const store = require('./lib/application-store');
  app.use(async (req, res, next) => {
    if (/^\/(join-annotator-network|candidate|academy|annotator-test|flight-|admin)/.test(req.path)) {
      for (let i=0; i<40 && !store.databaseReady(); i++) await new Promise(resolve=>setTimeout(resolve,50));
    }
    next();
  });
}
app.use(express.static(path.join(__dirname, 'public'), { redirect: false }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 📍 App routes
app.use('/', require('./routes/index'));
app.use('/about', require('./routes/about'));
app.use('/', require('./routes/data-annotation'));
app.use('/', require('./routes/samples'));
app.use('/', require('./routes/annotator-network'));
app.use('/', require('./routes/for-annotators'));
app.use('/', require('./routes/candidate-auth'));
app.use('/', require('./routes/academy'));
app.use('/', require('./routes/admin'));
app.use('/', require('./routes/annotator-test'));
app.use('/', require('./routes/services'));
app.use('/contact', require('./routes/contact'));
app.use('/blog', require('./routes/blog'));
app.use('/', require('./routes/legal'));
app.use('/', require('./routes/security'));

// 🤖 SEO
const PAGES = ['/', '/academy', '/about', '/services', '/services/data/image', '/services/data/text', '/services/data/audio', '/samples', '/contact', '/website-audit', '/ai-lab', '/portfolio', '/project-brief', '/blog', '/legal', '/privacy', '/security', '/for-annotators', '/join-annotator-network'];

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(
    'User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /fr/admin\n\nContent-Signal: search=yes, ai-train=no\n\nSitemap: ' + SITE_URL + '/sitemap.xml\n'
  );
});

app.get('/sitemap.xml', (req, res) => {
  const entries = [];
  function addPage(page, lastmod) {
    const english = SITE_URL + localizedPath(page, 'en');
    const french = SITE_URL + localizedPath(page, 'fr');

    for (const url of [english, french]) {
      entries.push(
        `  <url>
    <loc>${url}</loc>
` +
        `    <xhtml:link rel="alternate" hreflang="en" href="${english}" />
` +
        `    <xhtml:link rel="alternate" hreflang="fr" href="${french}" />
` +
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${english}" />
` +
        (lastmod ? `    <lastmod>${lastmod}</lastmod>
` : '') +
        '  </url>'
      );
    }
  }
  PAGES.forEach(page => addPage(page));
  serviceIds.forEach(id => addPage(servicePath(id)));
  blogSlugs.forEach(slug => addPage('/blog/' + slug, blogDates[slug]));

  res.type('application/xml').send(
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    entries.join('\n') + `\n</urlset>\n`
  );
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: Math.round(process.uptime()), db: mongoose.connection.readyState === 1 });
});

// MCP Server Card (SEP-1649)
app.get('/api/mcp', (req, res) => {
  res.type('application/json').send(require('fs').readFileSync('/.well-known/mcp/server-card.json', 'utf8'));
});

app.get('/markdown', (req, res) => {
  const markdown = '# The Wealthy Walk\n\nPremium digital services studio: AI automation, short-form video, high-converting websites and data operations.\n\n## Services\n- AI Automation\n- Creative Production\n- Web Development\n- Data Operations\n\n## Contact\nEmail: hello@thewealthywalk.com\n';
  if (req.accepts('text/markdown')) {
    res.type('text/markdown').send(markdown);
  } else {
    res.type('text/html').send('<h1>The Wealthy Walk</h1><p>Premium digital services studio</p>');
  }
});

// 🧹 Legacy WordPress URLs (old indexed pages) -> 301 home
const LEGACY = /^\/(wp-.*|wp\/.*|feed\/?|feed\/rss\/?|category\/.*|tag\/.*|author\/.*|comments\/.*|index\.php.*|xmlrpc\.php|sitemap.*|elementor\/.*|oembed\/.*)/i;
app.use((req, res, next) => {
  if (LEGACY.test(req.path)) return res.redirect(301, '/');
  next();
});

// 🚫 404
app.use((req, res) => {
  res.status(404).render('404', { meta: { ...req.t.meta.notFound, noindex: true } });
});

// ⚠️ Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).render('404', { meta: { ...req.t.meta.notFound, noindex: true } });
});

// 🚀 Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Visit: http://localhost:${PORT}`);
});
