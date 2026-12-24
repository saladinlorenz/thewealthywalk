const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const { adminAuth } = require('../lib/admin-auth');
const { databaseReady, listApplicantBundles, getApplicantBundle, addNote, updateStatus, deleteApplicant } = require('../lib/application-store');
const { privateDir } = require('../lib/private-files');

const router = express.Router();
const statuses = new Set(['new', 'tested', 'validated', 'reserve', 'rejected']);

function filterValues(query) {
  return {
    language: typeof query.language === 'string' ? query.language.trim().slice(0, 80) : '',
    skill: typeof query.skill === 'string' ? query.skill.trim().slice(0, 80) : '',
    level: typeof query.level === 'string' ? query.level.trim() : '',
    country: typeof query.country === 'string' ? query.country.trim().slice(0, 100) : '',
    availability: typeof query.availability === 'string' ? query.availability.trim() : '',
    status: typeof query.status === 'string' ? query.status.trim() : ''
  };
}

function matchesAvailability(hours, option) {
  if (!option) return true;
  if (option === 'under5') return hours < 5;
  if (option === '5to9') return hours >= 5 && hours < 10;
  if (option === '10to19') return hours >= 10 && hours < 20;
  if (option === '20plus') return hours >= 20;
  return true;
}

function filterBundles(bundles, filters) {
  return bundles.filter(bundle => {
    const applicant = bundle.applicant;
    return (!filters.language || bundle.languages.some(language => language.language.toLowerCase().includes(filters.language.toLowerCase()))) &&
      (!filters.skill || bundle.skills.some(skill => skill.skill === filters.skill)) &&
      (!filters.level || applicant.experienceLevel === filters.level) &&
      (!filters.country || applicant.country.toLowerCase().includes(filters.country.toLowerCase())) &&
      matchesAvailability(applicant.hours, filters.availability) &&
      (!filters.status || applicant.status === filters.status);
  });
}

function csvCell(value) {
  let text = value === null || value === undefined ? '' : String(value);
  if (/^[=+\-@]/.test(text)) text = "'" + text;
  return '"' + text.replace(/"/g, '""') + '"';
}

function csvFor(bundles) {
  const columns = ['id', 'source', 'created_at', 'name', 'email', 'email_verified_at', 'country', 'city', 'timezone', 'languages', 'primary_specialty', 'specialties', 'annotation_experience', 'worker_type', 'instruction_following', 'annotation_volume', 'education_level', 'diploma', 'field_of_study', 'institution', 'graduation_year', 'certifications', 'professional_status', 'current_occupation', 'industry_expertise', 'professional_experience', 'quality_experience', 'project_example', 'hours', 'slots', 'computer', 'internet', 'headset', 'payment_method', 'rate_usd', 'sensitive_content_consent', 'status', 'score', 'score_max'];
  const lines = [columns.join(',')];
  bundles.forEach(bundle => {
    const a = bundle.applicant;
    lines.push([
      a._id, a.source || '', a.createdAt?.toISOString(), a.name, a.email, bundle.account?.verifiedAt?.toISOString?.() || '', a.country, a.city, a.timezone,
      bundle.languages.map(item => item.language + (item.native ? ' (native)' : '') + ' ' + item.readLevel + '/' + item.writtenLevel + '/' + item.spokenLevel).join('; '),
      a.primarySpecialty, bundle.skills.map(item => item.skill).join('; '), a.experienceLevel, a.workerType, a.instructionFollowing, a.annotationVolume,
      a.educationLevel, a.diploma, a.fieldOfStudy, a.institution, a.graduationYear, a.certifications, a.professionalStatus,
      a.currentOccupation, a.industryExpertise, a.professionalExperience, a.qualityExperience, a.projectExample, a.hours, a.slots,
      a.computer ? 'yes' : 'no', a.internet, a.headset === undefined ? '' : (a.headset ? 'yes' : 'no'), a.paymentMethod, a.rate,
      a.sensitiveContentConsent ? 'yes' : 'no', a.status, a.score, a.scoreMax
    ].map(csvCell).join(','));
  });
  return '\uFEFF' + lines.join('\r\n') + '\r\n';
}

async function loadList(req) {
  const all = await listApplicantBundles();
  const filters = filterValues(req.query);
  return { bundles: filterBundles(all, filters), filters };
}

router.use('/admin', adminAuth);

router.get('/admin', async (req, res, next) => {
  try {
    if (!databaseReady()) return res.status(503).render('admin', { meta: { ...req.t.admin, noindex: true }, error: req.t.admin.databaseUnavailable, bundles: [], filters: filterValues({}), detail: null, saved: false, adminCsrf: res.locals.adminCsrf });
    const { bundles, filters } = await loadList(req);
    let detail = null;
    if (req.query.id && mongoose.isValidObjectId(req.query.id)) detail = await getApplicantBundle(req.query.id);
    return res.render('admin', { meta: { ...req.t.admin, noindex: true }, error: null, labReferences:require("../lib/visual-labs").references, bundles, filters, detail, saved: req.query.saved === '1' });
  } catch (error) { return next(error); }
});

router.get('/admin/export.csv', async (req, res, next) => {
  try {
    if (!databaseReady()) return res.status(503).send(req.t.admin.databaseUnavailable);
    const { bundles } = await loadList(req);
    res.attachment('annotator-applications.csv').type('text/csv').send(csvFor(bundles));
  } catch (error) { next(error); }
});

router.get('/admin/cv/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).send('Not found');
    const detail = await getApplicantBundle(req.params.id);
    if (!detail?.applicant.cv?.storedName) return res.status(404).send('Not found');
    if (detail.applicant.cv.storedName === 'sqlite') {
      const data = await require('../lib/application-store').getResume(req.params.id);
      if (!data) return res.sendStatus(404);
      return res.attachment(detail.applicant.cv.originalName).type(detail.applicant.cv.mimeType).send(Buffer.from(data));
    }
    const filePath = path.join(privateDir, path.basename(detail.applicant.cv.storedName));
    res.download(filePath, detail.applicant.cv.originalName || 'cv');
  } catch (error) { next(error); }
});

router.post('/admin/:id/status', express.urlencoded({ extended: false }), async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id) || !statuses.has(req.body.status)) return res.status(400).send('Invalid status');
    await updateStatus(req.params.id, req.body.status);
    res.redirect(res.locals.urlFor('/admin?id=' + encodeURIComponent(req.params.id) + '&saved=1'));
  } catch (error) { next(error); }
});

router.post('/admin/:id/vision-review',express.urlencoded({extended:false}),async(req,res,next)=>{
  try {
    const {decision,attempt,note}=req.body;
    if(!mongoose.isValidObjectId(req.params.id) || !['approved','retry'].includes(decision) || typeof attempt!=='string' || typeof note!=='string' || !note.trim() || note.length>600) return res.sendStatus(400);
    const ok=await require('../lib/application-store').labUpdate(req.params.id,{kind:'review',attempt,decision,note:note.trim(),author:req.adminUser});
    if(!ok) return res.sendStatus(409);
    res.redirect(303,res.locals.urlFor('/admin?id='+req.params.id+'&saved=1'));
  } catch(e){next(e);}
});
router.post('/admin/:id/notes', express.urlencoded({ extended: false }), async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).send('Not found');
    const note = typeof req.body.note === 'string' ? req.body.note.trim().slice(0, 5000) : '';
    await addNote(req.params.id, note, req.adminUser);
    res.redirect(res.locals.urlFor('/admin?id=' + encodeURIComponent(req.params.id) + '&saved=1'));
  } catch (error) { next(error); }
});

router.post('/admin/:id/delete', express.urlencoded({ extended: false }), async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).send('Not found');
    await deleteApplicant(req.params.id);
    res.redirect(res.locals.urlFor('/admin?saved=1'));
  } catch (error) { next(error); }
});

module.exports = router;
