const express = require('express');
const { mailer, contactEmail } = require('../lib/mailer');
const { multipartForm } = require('../lib/multipart');
const { applicationRateLimit } = require('../lib/rate-limit');
const { databaseReady, saveApplication } = require('../lib/application-store');
const { detectResumeType } = require('../lib/private-files');

const router = express.Router();
const {entryCourse}=require('../lib/academy');
const route = '/join-annotator-network';
const allowedLevels = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'Native', 'Natif']);
const allowedSkills = new Set([
  'image_classification', 'image_boxes', 'image_polygons', 'image_segmentation', 'image_keypoints',
  'text_classification', 'text_ner', 'text_sentiment', 'text_ai_evaluation', 'text_translation',
  'audio_transcription', 'audio_timestamps', 'audio_speakers'
]);
const allowedTools = new Set(['CVAT', 'Label Studio', 'Labelbox', 'Other', 'Autre']);
const experienceLevels = new Set(['beginner', 'under2', '2to5', 'over5']);
const primarySpecialties = new Set(['image', 'text', 'audio']);
const educationLevels = new Set(['none', 'secondary', 'vocational', 'bachelor', 'master', 'doctorate', 'other']);
const professionalStatuses = new Set(['student', 'employed', 'self_employed', 'freelancer', 'job_seeking', 'other']);
const workerTypes = new Set(['individual', 'freelancer_registered', 'company', 'student', 'other']);
const instructionLevels = new Set(['basic', 'good', 'excellent']);
const paymentMethods = new Set(['paypal', 'payoneer', 'tipalti', 'bank_transfer', 'other', 'not_yet']);
const emailEnabled = Boolean(mailer) && process.env.DISABLE_OUTBOUND_EMAIL !== '1';

function stringValue(value) {
  return Array.isArray(value) ? String(value[0] || '').trim() : typeof value === 'string' ? value.trim() : '';
}

function arrayValue(value) {
  return (Array.isArray(value) ? value : value ? [value] : []).map(item => String(item).trim()).filter(Boolean);
}

function valuesFromRequest(req) {
  const body = req.body || {};
  const names = [
    'name', 'email', 'whatsapp', 'country', 'city', 'timezone', 'adult', 'primarySpecialty', 'experienceLevel', 'workerType', 'instructionFollowing',
    'platforms', 'domains', 'educationLevel', 'diploma', 'fieldOfStudy', 'institution', 'graduationYear',
    'certifications', 'professionalStatus', 'currentOccupation', 'industryExpertise', 'professionalExperience', 'annotationVolume',
    'qualityExperience', 'projectExample', 'portfolio', 'hours', 'slots', 'computer', 'internet', 'headset', 'rate', 'paymentMethod', 'sensitiveContentConsent', 'password', 'passwordConfirmation', 'consent'
  ];
  const values = Object.fromEntries(names.map(name => [name, stringValue(body[name])]));
  const languages = arrayValue(body.language).map((language, index) => ({
    language,
    dialect: stringValue([body.dialect].flat()[index]),
    native: arrayValue(body.native)[index] === 'yes',
    readLevel: arrayValue(body.readLevel)[index] || '',
    writtenLevel: arrayValue(body.writtenLevel)[index] || '',
    spokenLevel: arrayValue(body.spokenLevel)[index] || ''
  }));
  return {
    values,
    languages,
    skills: arrayValue(body.skill).filter(skill => allowedSkills.has(skill)),
    tools: arrayValue(body.tool).filter(tool => allowedTools.has(tool)),
    cv: req.files?.cv || null,
    honeypot: stringValue(body.website)
  };
}

function validPortfolio(value) {
  if (!value) return true;
  try { return ['http:', 'https:'].includes(new URL(value).protocol); } catch { return false; }
}

function validOptionalText(value, max) {
  return !value || value.length <= max;
}

function validPassword(value) {
  return typeof value === 'string' && value.length >= 12 && value.length <= 200 && /[a-z]/.test(value) && /[A-Z]/.test(value) && /\d/.test(value) && /[^A-Za-z0-9]/.test(value);
}

function validateApplication(application) {
  const { values, languages, skills, cv } = application;
  const required = ['name', 'email', 'country', 'timezone', 'adult', 'primarySpecialty', 'experienceLevel', 'workerType', 'instructionFollowing', 'hours', 'computer', 'paymentMethod', 'sensitiveContentConsent'];
  const validEmail = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(values.email) && values.email.length <= 254;
  const validLanguages = languages.length > 0 && languages.every(language =>
    language.language.length >= 2 && language.language.length <= 80 && typeof language.native === 'boolean' &&
    allowedLevels.has(language.readLevel) && allowedLevels.has(language.writtenLevel) && allowedLevels.has(language.spokenLevel)
  );
  const validHours = Number.isInteger(Number(values.hours)) && Number(values.hours) >= 1 && Number(values.hours) <= 168;
  const validRate = values.rate === '' || (Number.isFinite(Number(values.rate)) && Number(values.rate) >= 0 && Number(values.rate) <= 10000);
  const validGraduationYear = values.graduationYear === '' || (/^\d{4}$/.test(values.graduationYear) && Number(values.graduationYear) >= 1900 && Number(values.graduationYear) <= new Date().getFullYear() + 10);
  const validCv = !cv || (cv.size <= 5 * 1024 * 1024 && /\.(pdf|docx)$/i.test(cv.originalname));
  return required.every(field => values[field].length > 0) &&
    ['yes', 'no'].includes(values.computer) && validOptionalText(values.whatsapp, 80) &&
    validOptionalText(values.country, 100) && validOptionalText(values.city, 100) && validOptionalText(values.timezone, 100) &&
    validOptionalText(values.internet, 300) && validOptionalText(values.slots, 500) &&
    values.name.length >= 2 && values.name.length <= 120 &&
    validEmail && values.adult === 'yes' && values.consent === 'yes' &&
    validLanguages && skills.length > 0 && primarySpecialties.has(values.primarySpecialty) && experienceLevels.has(values.experienceLevel) &&
    (!values.educationLevel || educationLevels.has(values.educationLevel)) && workerTypes.has(values.workerType) && instructionLevels.has(values.instructionFollowing) && paymentMethods.has(values.paymentMethod) && values.sensitiveContentConsent === 'yes' &&
    (!values.professionalStatus || professionalStatuses.has(values.professionalStatus)) && validGraduationYear &&
    validOptionalText(values.platforms, 1000) && validOptionalText(values.domains, 1500) && validOptionalText(values.diploma, 200) &&
    validOptionalText(values.fieldOfStudy, 200) && validOptionalText(values.institution, 200) && validOptionalText(values.certifications, 1000) &&
    validOptionalText(values.currentOccupation, 200) && validOptionalText(values.industryExpertise, 1200) && validOptionalText(values.professionalExperience, 1500) &&
    validOptionalText(values.annotationVolume, 300) && validOptionalText(values.qualityExperience, 1500) && validOptionalText(values.projectExample, 1500) &&
    validHours && validRate && validPortfolio(values.portfolio) && validCv && validPassword(values.password) && values.password === values.passwordConfirmation;
}

function render(req, res, { values = {}, languages = [], skills = [], tools = [], consent = false, status = 200, error, sent = false, mailFailed = false } = {}) {
  res.set('Cache-Control', 'no-store');
  const meta = req.t.siteOrganization.joinMeta;
  return res.status(status).render('annotator-network', {
    meta: sent ? { ...meta, noindex: true } : meta,
    values, languages, skills, tools, consent, error, sent,
    mailFailed,
    course:entryCourse(req.query.course),viaAcademy:Boolean(req.query.course),
    fromTikTok: req.query.utm_source === 'tiktok',
    contactEmail,
    formEnabled: Boolean(mailer)
  });
}

router.get('/tiktok', (req, res) => res.redirect((req.locale === 'fr' ? '/fr' : '') + route + '?utm_source=tiktok'));
router.get(route, (req, res) => render(req, res, databaseReady() ? {} : {
  status: 503, error: req.t.annotatorNetwork.unavailable
}));

router.post(route, applicationRateLimit, multipartForm, async (req, res) => {
  const course=entryCourse(req.query.course);
  const welcome='/academy/welcome?course='+course;
  const application = valuesFromRequest(req);
  application.locale = req.locale;
  application.source = req.query.utm_source === 'tiktok' ? 'tiktok' : 'web';
  const { values, languages, skills, tools } = application;
  const form = { values, languages, skills, tools, consent: values.consent === 'yes' };
  const resumeType = application.cv ? detectResumeType(application.cv) : null;
  if (application.honeypot) return res.redirect(303,res.locals.urlFor(welcome));
  if (!validateApplication(application) || (application.cv && !resumeType)) {
    return render(req, res, { ...form, status: 400, error: req.t.annotatorNetwork.invalid });
  }
  if (!databaseReady()) return render(req, res, { ...form, status: 503, error: req.t.annotatorNetwork.unavailable });

  let mailFailed = !emailEnabled;
  try {
    const saved = await saveApplication(application, resumeType);
    if (saved.duplicate) return res.redirect(303,res.locals.urlFor(welcome));
    if (emailEnabled && saved.verificationToken) {
      try {
        const site = (process.env.SITE_URL || 'https://thewealthywalk.com').replace(/\/+$/, '');
        const prefix = req.locale === 'fr' ? '/fr' : '';
        await mailer.sendMail({
          from: process.env.SMTP_USER,
          to: values.email,
          replyTo: { address: contactEmail },
          subject: req.locale === 'fr' ? 'The Wealthy Walk | Vérifiez votre adresse e-mail' : 'The Wealthy Walk | Verify your email address',
          text: req.locale === 'fr'
            ? 'Pour confirmer votre adresse e-mail de candidature, ouvrez ce lien (valable 24 heures) : ' + site + prefix + '/candidate/verify-email?token=' + encodeURIComponent(saved.verificationToken)+'&course='+course
            : 'To verify the email address used for your application, open this link (valid for 24 hours): ' + site + prefix + '/candidate/verify-email?token=' + encodeURIComponent(saved.verificationToken)+'&course='+course
        });
      } catch (verificationError) {
        mailFailed = true;
        console.error('Candidate verification email failed:', verificationError.code || 'unknown');
      }
    }
    if (emailEnabled) {
      try {
        await mailer.sendMail({
          from: process.env.SMTP_USER,
          to: process.env.ADMIN_ALERT_EMAIL || contactEmail,
          replyTo: { address: values.email },
          subject: 'The Wealthy Walk | New annotator application',
          text: [
            'A new application is available in /admin.',
            'Source: ' + application.source,
            'Name: ' + values.name,
            'Email: ' + values.email,
            'Country: ' + values.country,
            'Languages: ' + languages.map(language => language.language).join(', '),
            'Skills: ' + skills.join(', '),
            'Status: new',
            'Score: ' + saved.applicant.score + ' / ' + saved.applicant.scoreMax
          ].join('\n')
        });
      } catch (alertError) {
        console.error('Annotator application alert failed:', alertError.code || 'unknown');
      }
    }
  } catch (error) {
    console.error('Annotator application persistence failed:', error.message);
    return render(req, res, { ...form, status: 503, error: req.t.annotatorNetwork.unavailable });
  }
  return res.redirect(303,res.locals.urlFor(welcome+(mailFailed?'&delivery=retry':'')));
});

module.exports = router;
module.exports.validateApplication = validateApplication;
module.exports.validPassword = validPassword;
