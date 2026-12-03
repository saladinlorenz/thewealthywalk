require('dotenv').config();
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
const localeMiddleware = require('./middleware/locale');
const { blogSlugs, blogDates } = require('./lib/blogMeta');

// 📊 Database Connection (optional — site works without it)
const MONGODB_URI = process.env.MONGODB_URI;
if (MONGODB_URI) {
  mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
    .then(() => console.log('📊 Database connected'))
    .catch(err => console.warn('⚠️ DB error (continuing without DB):', err.message));
} else {
  console.log('ℹ️ No MONGODB_URI set — running without database');
}

// 🔒 Security & Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan('dev'));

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
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// 📍 App routes
app.use('/', require('./routes/index'));
app.use('/about', require('./routes/about'));
app.use('/services', require('./routes/services'));
app.use('/contact', require('./routes/contact'));
app.use('/blog', require('./routes/blog'));
app.use('/', require('./routes/legal'));

// 🤖 SEO
const PAGES = ['/', '/about', '/services', '/contact', '/blog', '/legal', '/privacy'];

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(
    'User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ' + SITE_URL + '/sitemap.xml\n'
  );
});

app.get('/sitemap.xml', (req, res) => {
  const today = new Date().toISOString().slice(0, 10);
  const entries = [];

  const addUrl = (locPath, lastmod, priority, alternates) => {
    let entry = `  <url>\n    <loc>${SITE_URL}${locPath}</loc>\n`;
    if (alternates) {
      entry += `    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${locPath}"/>\n`;
      entry += `    <xhtml:link rel="alternate" hreflang="fr" href="${SITE_URL}${locPath}?lang=fr"/>\n`;
      entry += `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${locPath}"/>\n`;
    }
    entry += `    <lastmod>${lastmod}</lastmod>\n`;
    entry += `    <changefreq>${locPath === '/' ? 'weekly' : 'monthly'}</changefreq>\n`;
    entry += `    <priority>${priority}</priority>\n  </url>`;
    entries.push(entry);
  };

  PAGES.forEach(p => addUrl(p, today, p === '/' ? '1.0' : '0.8', true));
  blogSlugs.forEach(slug => addUrl(`/blog/${slug}`, blogDates[slug] || today, '0.7', true));

  res.type('application/xml').send(
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    entries.join('\n') + `\n</urlset>\n`
  );
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: Math.round(process.uptime()), db: mongoose.connection.readyState === 1 });
});

// Browsers request /favicon.ico by default — serve the SVG instead of a 404
app.get('/favicon.ico', (req, res) => res.redirect(301, '/favicon.svg'));

// 🧹 Legacy WordPress URLs (old indexed pages) -> 301 home
const LEGACY = /^\/(wp-.*|wp\/.*|feed\/?|feed\/rss\/?|category\/.*|tag\/.*|author\/.*|comments\/.*|index\.php.*|xmlrpc\.php|sitemap.*|elementor\/.*|oembed\/.*)/i;
app.use((req, res, next) => {
  if (LEGACY.test(req.path)) return res.redirect(301, '/');
  next();
});

// 🚫 404
app.use((req, res) => {
  res.status(404).render('404', { meta: req.t.meta.notFound });
});

// ⚠️ Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('404', { meta: req.t.meta.notFound });
});

// 🚀 Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Visit: http://localhost:${PORT}`);
});
