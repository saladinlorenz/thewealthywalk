const express = require('express');

const router = express.Router();

router.get('/for-annotators', (req, res) => {
  const page = req.t.forAnnotators;
  return res.render('for-annotators', {
    meta: page.meta
  });
});

module.exports = router;
