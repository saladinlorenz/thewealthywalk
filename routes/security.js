const express = require('express');

const router = express.Router();

router.get('/security', (req, res) => {
  const meta = req.t.securityPage.meta;
  return res.render('security', { meta });
});

module.exports = router;
