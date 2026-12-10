const express = require('express');
const router = express.Router();
const { servicePath } = require('../lib/servicePaths');

const relatedPages = {
  automation: { url: '/ai-lab#calculator', title: t => t.home.lab.title },
  video: { url: '/blog/short-form-video-strategy', title: t => t.blog.articles.find(article => article.slug === 'short-form-video-strategy').title },
  web: { url: '/website-audit', title: t => t.audit.title },
  data: { url: '/data-annotation', title: t => t.dataAnnotation.navLabel }
};

router.get('/services', (req, res) => {
  res.render('services', {
    meta: req.t.meta.services,
    // FAQ structured data for rich results
    extraJsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: (req.t.services.faq || []).map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a }
      }))
    }
  });
});

router.get(servicePath('video'), (req, res, next) => renderService(req, res, next, 'video'));
router.get('/services/video', (req, res) => {
  return res.redirect(301, res.locals.serviceUrl('video') + req.url.slice(req.path.length));
});
router.get('/services/:id', (req, res, next) => renderService(req, res, next, req.params.id));

function renderService(req, res, next, id) {
  const index = req.t.services.list.findIndex(service => service.id === id);
  if (index === -1) return next();
  const service = req.t.services.list[index];
  const related = relatedPages[service.id];
  const video = service.id === 'video' ? req.t.videoMarketing : null;
  const offers = req.t.offers[service.id];
  const meta = video ? video.meta : { title: service.name, description: service.desc };
  const pageUrl = res.locals.siteUrl + res.locals.canonicalPath;

  return res.render('service-detail', {
    meta,
    service,
    offers,
    examples: req.t.studio.serviceExamples[index],
    video,
    related: { url: related.url, title: related.title(req.t) },
    extraJsonLd: video ? {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: meta.title,
      description: meta.description,
      url: pageUrl,
      provider: { '@type': 'Organization', name: 'The Wealthy Walk', url: res.locals.siteUrl + '/' }
    } : undefined
  });
}

module.exports = router;
