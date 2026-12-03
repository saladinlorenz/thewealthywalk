const express = require('express');
const nodemailer = require('nodemailer');

const router = express.Router();
const contactEmail = 'hello@thewealthywalk.com';
const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
const port = Number(SMTP_PORT || 465);
const mailer = SMTP_HOST && SMTP_USER && SMTP_PASS && nodemailer.createTransport({
  host: SMTP_HOST,
  port,
  secure: port === 465,
  requireTLS: port !== 465,
  connectionTimeout: 10000,
  socketTimeout: 20000
});

function renderContact(req, res, values, status = 200, error) {
  return res.status(status).render('contact', {
    meta: req.t.meta.contact,
    contactEmail,
    formEnabled: Boolean(mailer),
    values,
    error
  });
}

router.get('/', (req, res) => {
  const service = req.t.services.list.find(item => item.id === req.query.service);
  return renderContact(req, res, { service: service?.id });
});

router.post('/', async (req, res) => {
  const f = req.t.contact.form;
  const values = {};
  for (const field of ['name', 'email', 'subject', 'message', 'service']) {
    values[field] = typeof req.body?.[field] === 'string' ? req.body[field].trim() : '';
  }

  const { name, email, subject, message, service } = values;
  if (!mailer) return renderContact(req, res, values, 503, f.errSend);
  if (name.length < 2 || name.length > 120 || subject.length > 160 || message.length < 5 || message.length > 5000) {
    return renderContact(req, res, values, 400, f.errRequired);
  }
  if (email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    return renderContact(req, res, values, 400, f.errEmail);
  }

  const selected = req.t.services.list.find(item => item.id === service);
  try {
    await mailer.sendMail({
      from: SMTP_USER,
      to: contactEmail,
      replyTo: { address: email },
      subject: 'The Wealthy Walk | Project enquiry',
      text: [
        f.name.replace(' *', '') + ': ' + name,
        f.email.replace(' *', '') + ': ' + email,
        f.service + ': ' + (selected?.name || f.serviceOptional),
        f.subject + ': ' + subject,
        '',
        message
      ].join('\n')
    });
  } catch (error) {
    console.error('Contact email failed:', error.code || 'unknown');
    return renderContact(req, res, values, 503, f.errSend);
  }

  return res.render('sent', {
    meta: { title: req.t.sent.title, description: req.t.sent.text.replace('{comma}', '') },
    name
  });
});

module.exports = router;
