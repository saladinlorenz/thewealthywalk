const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('services', { meta: req.t.meta.services, services: req.t.services.list });
});

module.exports = router;
