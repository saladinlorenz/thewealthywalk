const express = require('express');
const records = require('../lib/annotationSample.json');

const router = express.Router();
const columns = ['id', 'language', 'text', 'label', 'review_required'];
const csv = '\uFEFF' + [
  columns.join(','),
  ...records.map(record => columns.map(key => '"' + String(record[key]).replace(/"/g, '""') + '"').join(','))
].join('\r\n') + '\r\n';
const jsonl = records.map(record => JSON.stringify(record)).join('\n') + '\n';

router.get('/data-annotation', (req, res) => {
  res.redirect(301, res.locals.serviceUrl('data') + req.url.slice(req.path.length));
});

router.get('/services/data', (req, res) => {
  const meta = req.t.meta.dataAnnotation;
  res.render('data-annotation', {
    meta,
    records,
    extraJsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: meta.title,
      description: meta.description,
      url: res.locals.siteUrl + res.locals.canonicalPath,
      provider: { '@type': 'Organization', name: 'The Wealthy Walk', url: res.locals.siteUrl + '/' }
    }
  });
});

router.get('/services/data/sample.csv', (req, res) => {
  res.attachment('annotation-sample.csv').type('text/csv').send(csv);
});

router.get('/services/data/sample.jsonl', (req, res) => {
  res.attachment('annotation-sample.jsonl').type('application/x-ndjson; charset=utf-8').send(jsonl);
});

module.exports = router;
