const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('services', {
    meta: req.t.meta.services,
    services: req.t.services.list,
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

module.exports = router;
