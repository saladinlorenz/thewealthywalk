const express = require('express');
const router = express.Router();

const relatedPages = {
  automation: { url: '/ai-lab#calculator', title: t => t.home.lab.title },
  video: { url: '/blog/short-form-video-strategy', title: t => t.blog.articles.find(article => article.slug === 'short-form-video-strategy').title },
  web: { url: '/website-audit', title: t => t.audit.title },
  data: { url: '/ai-lab#data-demo', title: t => t.dataDemo.title }
};

router.get('/', (req, res) => {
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

router.get('/:id', (req, res, next) => {
  const index = req.t.services.list.findIndex(service => service.id === req.params.id);
  if (index === -1) return next();
  const service = req.t.services.list[index];
  const related = relatedPages[service.id];
  return res.render('service-detail', {
    meta: { title: service.name, description: service.desc },
    service,
    examples: req.t.studio.serviceExamples[index],
    related: { url: related.url, title: related.title(req.t) }
  });
});

module.exports = router;
