const express = require('express');
const router = express.Router();

// GET /blog — article list
router.get('/', (req, res) => {
  res.render('blog', {
    meta: req.t.meta.blog,
    articles: req.t.blog.articles
  });
});

// GET /blog/:slug — single article
router.get('/:slug', (req, res, next) => {
  const article = req.t.blog.articles.find(a => a.slug === req.params.slug);
  if (!article) return next();

  res.render('blog-post', {
    meta: { title: article.title, description: article.excerpt },
    article,
    // Structured data for this article page
    extraJsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.excerpt,
      datePublished: article.date,
      dateModified: article.date,
      inLanguage: req.locale,
      mainEntityOfPage: res.locals.siteUrl + '/blog/' + article.slug,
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
