const express = require('express');
const router = express.Router();

const articleServices = {
  'ai-automation-save-10-hours': 'automation',
  'short-form-video-strategy': 'video',
  'how-to-plan-batch-short-videos': 'video',
  'website-that-converts': 'web',
  'darija-french-transcription-sample': 'data',
  'darija-french-code-switching': 'data',
  'scope-paid-transcription-pilot': 'data',
  'transcription-qa-checklist': 'data'
};

// GET /blog — article list
router.get('/', (req, res) => {
  res.render('blog', {
    meta: req.t.meta.blog,
    articles: req.t.blog.articles.filter(article => article.published !== false)
  });
});

// GET /blog/:slug — single article
router.get('/150-video-quote-batch', (req, res) => res.redirect(301, res.locals.serviceUrl('video')));
router.get('/:slug', (req, res, next) => {
  const article = req.t.blog.articles.find(a => a.slug === req.params.slug);
  if (!article || article.published === false) return next();

  res.render('blog-post', {
    meta: { title: article.title, description: article.excerpt },
    article,
    relatedService: req.t.services.list.find(service => service.id === articleServices[article.slug]),
    // Structured data for this article page
    extraJsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.excerpt,
      datePublished: article.date,
      dateModified: article.date,
      inLanguage: req.locale,
      mainEntityOfPage: res.locals.siteUrl + res.locals.canonicalPath,
      author: { '@type': 'Person', name: 'Benabderrahmane Lahouari' },
      publisher: {
        '@type': 'Organization',
        name: 'The Wealthy Walk',
        url: res.locals.siteUrl
      }
    }
  });
});

module.exports = router;
