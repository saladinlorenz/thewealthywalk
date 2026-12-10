const express = require('express');
const { mailer, contactEmail } = require('../lib/mailer');

const router = express.Router();
const { SMTP_USER } = process.env;

// Fields per form — used for cleaning, validation and mailto fallback context.
const FIELDS = {
  client: ['company', 'name', 'email', 'task', 'volume', 'deadline', 'message'],
  annotator: ['name', 'email', 'country', 'languages', 'experience', 'availability', 'portfolio', 'message']
};
const FORMS = Object.keys(FIELDS);

// Basic in-memory rate limit per IP (no extra dependency).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(time => now - time < WINDOW_MS);
  if (list.length >= MAX_HITS) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return false;
}

function emptyValues() {
  const values = { website: '' };
  for (const field of [...FIELDS.client, ...FIELDS.annotator]) values[field] = '';
  return values;
}

function readValues(req) {
  const values = emptyValues();
  for (const field of Object.keys(values)) {
    values[field] = typeof req.body?.[field] === 'string' ? req.body[field].trim() : '';
  }
  return values;
}

function isValidEmail(email) {
  return email.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email);
}

function isOption(value, options) {
  return options.some(option => option.id === value);
}

function mailtoContext(req, form, values) {
  const c = req.t.dataAnnotation || {};
  const label = text => text.replace(' *', '');
  if (form === 'client') {
    return [
      label(c.clients.name) + ': ' + values.name,
      label(c.clients.email) + ': ' + values.email,
      values.company && label(c.clients.company) + ': ' + values.company,
      values.task && label(c.clients.tasksLabel) + ': ' + (c.clients.taskTypes.find(option => option.id === values.task)?.label || values.task),
      values.volume && label(c.clients.volume) + ': ' + values.volume,
      values.deadline && label(c.clients.deadline) + ': ' + (c.clients.deadlines.find(option => option.id === values.deadline)?.label || values.deadline)
    ].filter(Boolean).join('\n');
  }
  return [
    label(c.annotators.name) + ': ' + values.name,
    label(c.annotators.email) + ': ' + values.email,
    values.country && label(c.annotators.country) + ': ' + values.country,
    values.languages && label(c.annotators.languages) + ': ' + values.languages,
    values.experience && label(c.annotators.experience) + ': ' + (c.annotators.experienceLevels.find(option => option.id === values.experience)?.label || values.experience),
    values.availability && label(c.annotators.availability) + ': ' + (c.annotators.availabilityOptions.find(option => option.id === values.availability)?.label || values.availability),
    values.portfolio && label(c.annotators.portfolio) + ': ' + values.portfolio
  ].filter(Boolean).join('\n');
}

function render(req, res, { form = 'client', values = emptyValues(), error, status = 200, success = null } = {}) {
  return res.status(status).render('data-annotation', {
    meta: req.t.meta.dataAnnotation,
    extraJsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: req.t.meta.dataAnnotation.title,
      description: req.t.meta.dataAnnotation.description,
      url: res.locals.siteUrl + res.locals.canonicalPath,
      serviceType: 'Data annotation',
      areaServed: 'World',
      provider: { '@type': 'Organization', name: 'The Wealthy Walk', url: res.locals.siteUrl + '/' }
    },
    formEnabled: Boolean(mailer),
    contactEmail,
    form,
    values,
    error,
    success,
    mailtoClient: mailtoContext(req, 'client', values),
    mailtoAnnotator: mailtoContext(req, 'annotator', values)
  });
}

function validate(req, form, values) {
  const c = req.t.dataAnnotation || {};
  const f = c.errors || { required: 'Please fill in the required fields.', email: 'Please enter a valid email address.', send: "Your request couldn't be sent. Please try again or email us directly.", rateLimit: 'Too many attempts from your connection. Wait a few minutes and try again, or email us directly.' };

  if (!isValidEmail(values.email)) return f.email;

  if (form === 'client') {
    const valid =
      values.name.length >= 2 && values.name.length <= 120 &&
      values.message.length >= 5 && values.message.length <= 5000 &&
      values.company.length <= 120 &&
      values.volume.length <= 120 &&
      isOption(values.task, c.clients.taskTypes) &&
      (!values.deadline || isOption(values.deadline, c.clients.deadlines));
    return valid ? null : f.required;
  }

  const valid =
    values.name.length >= 2 && values.name.length <= 120 &&
    values.message.length >= 5 && values.message.length <= 5000 &&
    values.languages.length >= 2 && values.languages.length <= 300 &&
    values.country.length <= 120 &&
    values.portfolio.length <= 300 &&
    isOption(values.experience, c.annotators.experienceLevels) &&
    isOption(values.availability, c.annotators.availabilityOptions);
  return valid ? null : f.required;
}

router.get('/data-annotation', (req, res) => {
  const success = FORMS.includes(req.query.sent) ? req.query.sent : null;
  return render(req, res, { success });
});

router.post('/data-annotation', async (req, res) => {
  const c = req.t.dataAnnotation || {};
  const errors = c.errors || { required: 'Please fill in the required fields.', email: 'Please enter a valid email address.', send: 'Your request couldn\'t be sent. Please try again or email us directly.', rateLimit: 'Too many attempts from your connection. Wait a few minutes and try again, or email us directly.' };
  const values = readValues(req);
  const form = FORMS.includes(req.body?.form) ? req.body.form : 'client';

  // Honeypot filled in by a bot → pretend success, send nothing.
  if (values.website) {
    return res.redirect(303, res.locals.urlFor('/data-annotation') + '?sent=' + form + '#form-' + form);
  }
  if (rateLimited(req.ip)) {
    return render(req, res, { form, values, error: errors.rateLimit, status: 429 });
  }
  if (!mailer) {
    return render(req, res, { form, values, error: errors.send, status: 503 });
  }

  const error = validate(req, form, values);
  if (error) {
    return render(req, res, { form, values, error, status: 400 });
  }

  const label = text => text.replace(' *', '');
  const isClient = form === 'client';
  const taskLabel = c.clients.taskTypes.find(option => option.id === values.task)?.label || values.task;
  const deadlineLabel = c.clients.deadlines.find(option => option.id === values.deadline)?.label || values.deadline;
  const experienceLabel = c.annotators.experienceLevels.find(option => option.id === values.experience)?.label || values.experience;
  const availabilityLabel = c.annotators.availabilityOptions.find(option => option.id === values.availability)?.label || values.availability;

  const lines = [];
  if (isClient) {
    lines.push(label(c.clients.name) + ': ' + values.name);
    lines.push(label(c.clients.email) + ': ' + values.email);
    if (values.company) lines.push(label(c.clients.company) + ': ' + values.company);
    lines.push(label(c.clients.tasksLabel) + ': ' + taskLabel);
    if (values.volume) lines.push(label(c.clients.volume) + ': ' + values.volume);
    if (values.deadline) lines.push(label(c.clients.deadline) + ': ' + deadlineLabel);
  } else {
    lines.push(label(c.annotators.name) + ': ' + values.name);
    lines.push(label(c.annotators.email) + ': ' + values.email);
    if (values.country) lines.push(label(c.annotators.country) + ': ' + values.country);
    lines.push(label(c.annotators.languages) + ': ' + values.languages);
    lines.push(label(c.annotators.experience) + ': ' + experienceLabel);
    lines.push(label(c.annotators.availability) + ': ' + availabilityLabel);
    if (values.portfolio) lines.push(label(c.annotators.portfolio) + ': ' + values.portfolio);
  }
  lines.push('', values.message);

  try {
    await mailer.sendMail({
      from: SMTP_USER,
      to: contactEmail,
      replyTo: { address: values.email },
      subject: isClient
        ? 'The Wealthy Walk | Annotation project enquiry'
        : 'The Wealthy Walk | Annotator application',
      text: lines.join('\n')
    });
  } catch (err) {
    console.error('Data annotation email failed:', err.code || 'unknown');
    return render(req, res, { form, values, error: errors.send, status: 503 });
  }

  // Post/Redirect/Get: avoids duplicate submissions on refresh.
  return res.redirect(303, res.locals.urlFor('/data-annotation') + '?sent=' + form + '#form-' + form);
});

module.exports = router;
