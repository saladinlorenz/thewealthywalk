const express = require('express');
const { mailer, contactEmail } = require('../lib/mailer');
const { databaseReady, verifyApplicantEmail, requestPasswordReset, resetApplicantPassword, authenticateApplicant, getApplicantAccountById, getApplicantBundle } = require('../lib/application-store');
const { candidateRateLimit } = require('../lib/candidate-rate-limit');
const { issueCandidateSession, clearCandidateSession, requireCandidate } = require('../lib/candidate-session');

const router = express.Router();
const practice = require('../lib/practice');
const { savePractice, renewVerification } = require('../lib/application-store');
const emailEnabled = Boolean(mailer) && process.env.DISABLE_OUTBOUND_EMAIL !== '1';

function passwordIsStrong(password) {
  return typeof password === 'string' && password.length >= 12 && password.length <= 200 && /[a-z]/.test(password) && /[A-Z]/.test(password) && /\d/.test(password) && /[^A-Za-z0-9]/.test(password);
}

function baseUrl(req, path) {
  const site = (process.env.SITE_URL || 'https://thewealthywalk.com').replace(/\/+$/, '');
  return site + (req.locale === 'fr' ? '/fr' : '') + path;
}

function renderPage(req, res, view, data = {}) {
  res.set('Cache-Control', 'no-store');
  return res.render(view, { meta: { ...req.t.siteOrganization.joinMeta, noindex: true }, ...data });
}

async function sendVerification(req, email, token) {
  if (!emailEnabled || !token) return;
  await mailer.sendMail({
    from: process.env.SMTP_USER,
    to: email,
    replyTo: { address: contactEmail },
    subject: req.locale === 'fr' ? 'The Wealthy Walk | Vérifiez votre adresse e-mail' : 'The Wealthy Walk | Verify your email address',
    text: req.locale === 'fr'
      ? 'Pour confirmer votre adresse e-mail de candidature, ouvrez ce lien (valable 24 heures) : ' + baseUrl(req, '/candidate/verify-email?token=' + encodeURIComponent(token)+'&course='+require('../lib/academy').entryCourse(req.body?.course))
      : 'To verify the email address used for your application, open this link (valid for 24 hours): ' + baseUrl(req, '/candidate/verify-email?token=' + encodeURIComponent(token)+'&course='+require('../lib/academy').entryCourse(req.body?.course))
  });
}

async function sendReset(req, email, token) {
  if (!emailEnabled || !token) return;
  await mailer.sendMail({
    from: process.env.SMTP_USER,
    to: email,
    replyTo: { address: contactEmail },
    subject: req.locale === 'fr' ? 'The Wealthy Walk | Réinitialisation du mot de passe' : 'The Wealthy Walk | Reset your password',
    text: req.locale === 'fr'
      ? 'Pour choisir un nouveau mot de passe, ouvrez ce lien (valable 1 heure) : ' + baseUrl(req, '/candidate/reset-password?token=' + encodeURIComponent(token))
      : 'To choose a new password, open this link (valid for 1 hour): ' + baseUrl(req, '/candidate/reset-password?token=' + encodeURIComponent(token))
  });
}

router.get('/candidate/verify-email', async (req, res, next) => {
  try {
    if (!databaseReady()) return renderPage(req, res, 'candidate-message', { message: req.t.candidateAuth.unavailable });
    const account = await verifyApplicantEmail(typeof req.query.token === 'string' ? req.query.token : '');
    res.set({'Cache-Control':'no-store','Referrer-Policy':'no-referrer'});
    if(account) return res.redirect(303,res.locals.urlFor('/candidate-login?course='+require('../lib/academy').entryCourse(req.query.course)+'&confirmed=1'));
    return renderPage(req,res,'candidate-message',{message:req.t.candidateAuth.invalidToken,loginLink:true});
  } catch (error) { return next(error); }
});

function courseReturn(value) {
  if(['test-image','test-text','test-audio'].includes(value))return '/annotator-test?specialty='+value.slice(5);
  if (value==='labs') return '/academy/labs';
  if (value==='start') return '/academy';
  if (require('../lib/academy').ids.includes(value)) return '/academy/'+value;
  return '';
}
router.use('/candidate-login', express.urlencoded({extended:false}), (req,res,next)=>{
  res.locals.confirmed=req.query.confirmed==='1';
  const requested=req.query.course||req.body?.course;
  res.locals.courseTarget=courseReturn(requested);
  res.locals.courseKey=res.locals.courseTarget?requested:'';
  if(res.locals.courseTarget)res.locals.academyJoin=res.locals.urlFor('/join-annotator-network?course='+res.locals.courseKey);
  next();
});
router.get('/candidate-login', (req, res) => renderPage(req, res, 'candidate-login', { error: null, values: {} }));

router.post('/candidate-login', candidateRateLimit, express.urlencoded({ extended: false }), async (req, res, next) => {
  try {
    const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    if (!databaseReady()) return renderPage(req, res, 'candidate-login', { error: req.t.candidateAuth.unavailable, values: { email } });
    const account = await authenticateApplicant(email, password);
    if (!account) return renderPage(req, res, 'candidate-login', { error: req.t.candidateAuth.loginInvalid, values: { email } });
    issueCandidateSession(res, account._id);
    return res.redirect(res.locals.urlFor(res.locals.courseTarget || '/candidate-account'));
  } catch (error) { return next(error); }
});

router.get('/candidate/forgot-password', (req, res) => renderPage(req, res, 'candidate-forgot-password', { error: null, sent: false, values: {} }));

router.post('/candidate/forgot-password', candidateRateLimit, express.urlencoded({ extended: false }), async (req, res, next) => {
  try {
    const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
    let token = null;
    if (databaseReady() && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) token = await requestPasswordReset(email);
    if (token) {
      try { await sendReset(req, email, token); } catch (mailError) { console.error('Candidate reset email failed:', mailError.code || 'unknown'); }
    }
    return renderPage(req, res, 'candidate-forgot-password', { error: !databaseReady() ? req.t.candidateAuth.unavailable : null, sent: databaseReady(), values: { email } });
  } catch (error) { return next(error); }
});

router.get('/candidate/reset-password', (req, res) => renderPage(req, res, 'candidate-reset-password', { error: null, success: false, token: typeof req.query.token === 'string' ? req.query.token : '' }));

router.post('/candidate/reset-password', candidateRateLimit, express.urlencoded({ extended: false }), async (req, res, next) => {
  try {
    const token = typeof req.body.token === 'string' ? req.body.token : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    const confirmation = typeof req.body.passwordConfirmation === 'string' ? req.body.passwordConfirmation : '';
    if (!passwordIsStrong(password) || password !== confirmation) return renderPage(req, res, 'candidate-reset-password', { error: req.t.candidateAuth.passwordInvalid, success: false, token });
    const account = databaseReady() ? await resetApplicantPassword(token, password) : null;
    return renderPage(req, res, 'candidate-reset-password', { error: account ? null : req.t.candidateAuth.invalidToken, success: Boolean(account), token: '' });
  } catch (error) { return next(error); }
});

router.post('/candidate/resend', candidateRateLimit, express.urlencoded({ extended: false }), async (req, res, next) => {
  try {
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    if (!databaseReady() || !emailEnabled) return renderPage(req, res, 'candidate-message', { message: req.t.candidateAuth.unavailable });
    if (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
      const token = await renewVerification(email);
      if (token) await sendVerification(req, email, token);
    }
    return renderPage(req, res, 'candidate-message', { loginLink: true, message: req.locale === 'fr' ? 'Si votre adresse reste à confirmer, consultez votre boîte de réception et vos indésirables.' : 'If your address still needs verification, check your inbox and spam folder.' });
  } catch (error) { return next(error); }
});

router.get('/candidate/sound/:index', requireCandidate, require('../lib/academy-access').membersOnly('audio'), (req, res) => {
  if (!/^[012]$/.test(req.params.index)) return res.sendStatus(404);
  return res.type('audio/wav').send(practice.clip(Number(req.params.index)));
});

router.post('/candidate/practice/:mode', requireCandidate, express.urlencoded({ extended: false }), async (req, res, next) => {
  try {
    const mode = req.params.mode;
    const correct = practice.grade(mode, req.body || {});
    if (correct === null) return res.sendStatus(400);
    const account = databaseReady() && await getApplicantAccountById(req.candidateAccountId);
    if (!account || !account.verifiedAt) return res.redirect(res.locals.urlFor('/candidate-login'));
    if (!await savePractice(account.applicantId, mode, correct)) return res.sendStatus(503);
    return res.redirect(303, res.locals.urlFor('/candidate-account?practice=' + mode + '#' + mode));
  } catch (error) { return next(error); }
});

router.get('/candidate-account', requireCandidate, async (req, res, next) => {
  try {
    if (!databaseReady()) return renderPage(req, res, 'candidate-message', { message: req.t.candidateAuth.unavailable });
    const account = await getApplicantAccountById(req.candidateAccountId);
    const bundle = account ? await getApplicantBundle(account.applicantId) : null;
    if (!account?.verifiedAt || !bundle) { clearCandidateSession(res); return res.redirect(res.locals.urlFor('/candidate-login')); }
    return renderPage(req, res, 'candidate-account', { account, applicant: bundle.applicant, active: req.query.practice });
  } catch (error) { return next(error); }
});

router.post('/candidate-logout', express.urlencoded({ extended: false }), (req, res) => {
  clearCandidateSession(res);
  return res.redirect(res.locals.urlFor('/candidate-login'));
});

module.exports = router;
module.exports.passwordIsStrong = passwordIsStrong;
