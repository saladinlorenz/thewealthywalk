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
const SITE_URL = process.env.SITE_URL || 'http://localhost:3000';
const localeMiddleware = require('./middleware/locale');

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
app.use(localeMiddleware);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// 📍 App routes
app.use('/', require('./routes/index'));
app.use('/about', require('./routes/about'));
app.use('/services', require('./routes/services'));
app.use('/contact', require('./routes/contact'));
app.use('/', require('./routes/legal'));

// 🤖 SEO
const PAGES = ['/', '/about', '/services', '/contact', '/legal', '/privacy'];

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(
    'User-agent: *\nAllow: /\n\nSitemap: ' + SITE_URL + '/sitemap.xml\n'
  );
});

app.get('/sitemap.xml', (req, res) => {
  const urls = PAGES.map(p =>
    `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${p === '/' ? '1.0' : '0.7'}</priority>\n  </url>`
  ).join('\n');
  res.type('application/xml').send(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: Math.round(process.uptime()), db: mongoose.connection.readyState === 1 });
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
