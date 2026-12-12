const express = require('express');
const { mailer, contactEmail } = require('../lib/mailer');

const router = express.Router();
const route = '/join-annotator-network';
const lengths = {
  name: 120,
  email: 254,
  country: 100,
  zone: 100,
  languages: 300,
  availability: 300,
  experience: 2000,
  portfolio: 300
};
const required = ['name', 'email', 'country', 'zone', 'languages', 'availability'];

function render(req, res, { values = {}, tasks = [], consent = false, status = 200, error, sent = false } = {}) {
  const meta = req.t.siteOrganization.joinMeta;
  return res.status(status).render('annotator-network', {
    meta: sent ? { ...meta, noindex: true } : meta,
    values,
    tasks,
    lengths,
    required,
    consent,
    error,
    sent,
    contactEmail,
    formEnabled: Boolean(mailer)
  });
}

function validPortfolio(value) {
  if (!value) return true;
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

router.get(route, (req, res) => render(req, res));

router.post(route, async (req, res) => {
  const t = req.t.annotatorNetwork;
  const body = req.body || {};
  const values = Object.fromEntries(Object.keys(lengths).map(field => [
    field, typeof body[field] === 'string' ? body[field].trim() : ''
  ]));
  const choices = Array.isArray(body.task) ? body.task : [body.task];
  const tasks = Object.keys(t.tasks).filter(task => choices.includes(task));
  const consent = body.consent === 'yes';
  const form = { values, tasks, consent };
  const valid = consent && tasks.length > 0 &&
    required.every(field => values[field].length >= 2) &&
    Object.entries(lengths).every(([field, max]) => values[field].length <= max) &&
    /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(values.email) &&
    validPortfolio(values.portfolio);

  if (!valid) return render(req, res, { ...form, status: 400, error: t.invalid });
  if (!mailer) return render(req, res, { ...form, status: 503, error: t.unavailable });

  try {
    await mailer.sendMail({
      from: process.env.SMTP_USER,
      to: contactEmail,
      replyTo: { address: values.email },
      subject: 'The Wealthy Walk | ' + t.subject,
      text: [
        ...Object.entries(values).filter(([, value]) => value).map(([field, value]) => t.fields[field][0] + ': ' + value),
        t.tasksTitle + ': ' + tasks.map(task => t.tasks[task]).join(', '),
        '',
        t.consent
      ].join('\n')
    });
  } catch (error) {
    console.error('Annotator application email failed:', error.code || 'unknown');
    return render(req, res, { ...form, status: 503, error: req.t.contact.form.errSend });
  }

  return render(req, res, { sent: true });
});

module.exports = router;
