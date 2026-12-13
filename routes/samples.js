const express = require('express');
const records = require('../lib/annotationSample.json');

const router = express.Router();
const modalities = new Set(['image', 'text', 'audio']);

router.get('/samples', (req, res) => {
  res.render('samples', {
    meta: req.t.samples.meta,
    records,
    extraJsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: req.t.samples.title,
      description: req.t.samples.meta.description,
      url: res.locals.siteUrl + res.locals.canonicalPath
    }
  });
});

router.get('/services/data/:modality', (req, res, next) => {
  const page = req.t.dataAnnotation.modalityPages[req.params.modality];
  if (!modalities.has(req.params.modality) || !page) return next();
  res.render('data-modality', {
    meta: page.meta,
    modality: req.params.modality,
    page
  });
});

module.exports = router;
