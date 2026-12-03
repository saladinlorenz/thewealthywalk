const express = require('express');
const router = express.Router();

router.get('/legal', (req, res) => {
  res.render('legal', { meta: req.t.meta.legal, doc: req.t.legal });
});

router.get('/privacy', (req, res) => {
  res.render('legal', { meta: req.t.meta.privacy, doc: req.t.privacy });
});

module.exports = router;
