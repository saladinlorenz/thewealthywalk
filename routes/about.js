const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('about', { meta: req.t.meta.about });
});

module.exports = router;
