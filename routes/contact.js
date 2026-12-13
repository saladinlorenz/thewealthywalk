const express = require('express');
const { mailer, contactEmail } = require('../lib/mailer');

const router = express.Router();
const { SMTP_USER } = process.env;

function getStage(stage, req) {
  return typeof stage === 'string' && /^[0-2]$/.test(stage) ? req.t.studio.stages[Number(stage)] : '';
}

function getOffer(req, service, offer) {
  if (!service) return undefined;
  return req.t.offers[service.id].find((_, index) => offer === service.id + '-' + index);
}

function videoContext(req, values) {
  if (values.service !== 'video') return [];
  const { videoBrief, videoMarketing } = req.t;
  const format = videoMarketing.uses.find(item => item.id === values.format);
  const cadence = Object.entries(videoBrief.cadences).find(([id]) => id === values.cadence)?.[1];
  return [
    videoBrief.request + ': ' + (values.intent === 'samples' ? videoBrief.samples : videoBrief.quote),
    ...(format ? [videoBrief.format + ': ' + format.title] : []),
    ...(cadence ? [videoBrief.cadence + ': ' + cadence] : [])
  ];
}

function projectFields(req, service) {
  return Object.hasOwn(req.t.projectFields, service) ? req.t.projectFields[service] : [];
}

function renderContact(req, res, values, status = 200, error) {
  const stageLabel = getStage(values.stage, req);
  const service = req.t.services.list.find(item => item.id === values.service);
  const offer = getOffer(req, service, values.offer);
  const mailtoContext = [
    service && req.t.contact.form.service + ': ' + service.name,
    offer && req.t.studio.offerLabel + ': ' + offer.name,
    stageLabel && req.t.studio.stage + ': ' + stageLabel,
    ...videoContext(req, values)
  ].filter(Boolean).join('\n');

  return res.status(status).render('contact', {
    meta: req.t.meta.contact,
    contactEmail,
    formEnabled: Boolean(mailer),
    values,
    stageLabel,
    offer,
    mailtoContext,
    error
  });
}

router.get('/', (req, res) => {
  const { service, stage, offer, intent, format, cadence } = req.query;
  const selected = req.t.services.list.find(item => item.id === service);
  return renderContact(req, res, { service: selected?.id || '', stage, offer, intent, format, cadence });
});

router.post('/', async (req, res) => {
  const f = req.t.contact.form;
  const values = {};
  for (const field of ['name', 'email', 'subject', 'message', 'service', 'stage', 'offer', 'intent', 'format', 'cadence', 'company', 'dataType', 'volume', 'languages', 'outputFormat', 'timeline']) {
    values[field] = typeof req.body?.[field] === 'string' ? req.body[field].trim() : '';
  }

  const fields = projectFields(req, values.service);
  for (const { name } of fields) {
    values[name] = typeof req.body?.[name] === 'string' ? req.body[name].trim() : '';
  }

  const { name, email, subject, message, service, stage } = values;
  if (!mailer) return renderContact(req, res, values, 503, f.errSend);
  if (name.length < 2 || name.length > 120 || subject.length > 160 || message.length < 5 || message.length > 5000) {
    return renderContact(req, res, values, 400, f.errRequired);
  }
  if (fields.some(({ name }) => values[name].length > 300)) {
    return renderContact(req, res, values, 400, f.errFieldLength);
  }
  if (['company', 'dataType', 'volume', 'languages', 'outputFormat', 'timeline'].some(name => values[name].length > 300)) {
    return renderContact(req, res, values, 400, f.errFieldLength);
  }
  if (email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    return renderContact(req, res, values, 400, f.errEmail);
  }

  const selected = req.t.services.list.find(item => item.id === service);
  const stageLabel = getStage(stage, req);
  const offer = getOffer(req, selected, values.offer);
  try {
    await mailer.sendMail({
      from: SMTP_USER,
      to: contactEmail,
      replyTo: { address: email },
      subject: 'The Wealthy Walk | Project enquiry',
      text: [
        f.name.replace(' *', '') + ': ' + name,
        f.email.replace(' *', '') + ': ' + email,
        ...(values.company ? [f.company + ': ' + values.company] : []),
        f.service + ': ' + (selected?.name || f.serviceOptional),
        ...(values.dataType ? [f.dataType + ': ' + values.dataType] : []),
        ...(values.volume ? [f.volume + ': ' + values.volume] : []),
        ...(values.languages ? [f.languages + ': ' + values.languages] : []),
        ...(values.outputFormat ? [f.outputFormat + ': ' + values.outputFormat] : []),
        ...(values.timeline ? [f.timeline + ': ' + values.timeline] : []),
        ...(offer ? [req.t.studio.offerLabel + ': ' + offer.name] : []),
        ...(stageLabel ? [req.t.studio.stage + ': ' + stageLabel] : []),
        ...videoContext(req, values),
        ...fields.filter(field => values[field.name]).map(field => field.label + ': ' + values[field.name]),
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
    meta: { title: req.t.sent.title, description: req.t.sent.text.replace('{comma}', ''), noindex: true },
    name
  });
});

module.exports = router;
