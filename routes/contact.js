const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('contact', { meta: req.t.meta.contact });
});

router.post('/', (req, res) => {
  const f = req.t.contact.form;
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).render('contact', { meta: req.t.meta.contact, error: f.errRequired });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).render('contact', { meta: req.t.meta.contact, error: f.errEmail });
  }

  console.log(`📩 Contact [${req.locale}] ${name} <${email}>${subject ? ' — ' + subject : ''}`);
  console.log(message);

  res.render('sent', {
    meta: { title: req.t.sent.title, description: req.t.sent.text.replace('{comma}', name ? ', ' + name : '') },
    name
  });
});

module.exports = router;
