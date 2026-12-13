const crypto = require('crypto');
const mongoose = require('mongoose');
const Applicant = require('../models/applicant');
const ApplicantLanguage = require('../models/applicant-language');
const ApplicantSkill = require('../models/applicant-skill');
const TestResult = require('../models/test-result');
const AdminNote = require('../models/admin-note');
const { scoreApplication } = require('./scoring');
const { storePrivateFile, removePrivateFile } = require('./private-files');

const memoryEnabled = process.env.DEV_MEMORY_DB === '1';
const memoryState = { applicants: [], languages: [], skills: [], tests: [], notes: [] };

function databaseReady() {
  return memoryEnabled || mongoose.connection.readyState === 1;
}

function memoryId() {
  return crypto.randomBytes(12).toString('hex');
}

function applicantValues(applicant) {
  return {
    experienceLevel: applicant.experienceLevel,
    hours: applicant.hours,
    computer: applicant.computer ? 'yes' : 'no',
    headset: applicant.headset ? 'yes' : 'no'
  };
}

async function saveApplication(application, resumeType) {
  if (!databaseReady()) throw new Error('Database is not configured or connected');
  const email = application.values.email.toLowerCase();
  if (memoryEnabled) {
    if (memoryState.applicants.some(applicant => applicant.email === email)) return { duplicate: true };
    const values = application.values;
    const cv = application.cv && resumeType ? await storePrivateFile(application.cv, resumeType) : undefined;
    const score = scoreApplication({ values, languages: application.languages });
    const applicant = {
      _id: memoryId(), name: values.name, email, whatsapp: values.whatsapp, country: values.country, city: values.city,
      timezone: values.timezone, adult: values.adult === 'yes', primarySpecialty: values.primarySpecialty, experienceLevel: values.experienceLevel,
      platforms: values.platforms, domains: values.domains, educationLevel: values.educationLevel, diploma: values.diploma,
      fieldOfStudy: values.fieldOfStudy, institution: values.institution, graduationYear: values.graduationYear === '' ? undefined : Number(values.graduationYear),
      certifications: values.certifications, professionalStatus: values.professionalStatus, currentOccupation: values.currentOccupation, industryExpertise: values.industryExpertise,
      professionalExperience: values.professionalExperience, annotationVolume: values.annotationVolume, qualityExperience: values.qualityExperience,
      projectExample: values.projectExample, portfolio: values.portfolio,
      hours: Number(values.hours), slots: values.slots, computer: values.computer === 'yes', internet: values.internet,
      headset: values.headset === 'yes', rate: values.rate === '' ? undefined : Number(values.rate),
      status: 'new', score: score.total, scoreMax: score.max, scoreComponents: score.components, cv,
      consentAt: new Date(), createdAt: new Date(), updatedAt: new Date()
    };
    memoryState.applicants.push(applicant);
    memoryState.languages.push(...application.languages.map(language => ({ ...language, applicantId: applicant._id })));
    memoryState.skills.push(...application.skills.map(skill => ({ applicantId: applicant._id, skill })));
    return { applicant, duplicate: false };
  }

  const existing = await Applicant.exists({ email });
  if (existing) return { duplicate: true };
  const values = application.values;
  const cv = application.cv && resumeType ? await storePrivateFile(application.cv, resumeType) : undefined;
  try {
    const score = scoreApplication({ values, languages: application.languages });
    const applicant = await Applicant.create({
      name: values.name, email, whatsapp: values.whatsapp, country: values.country, city: values.city,
      timezone: values.timezone, adult: values.adult === 'yes', primarySpecialty: values.primarySpecialty, experienceLevel: values.experienceLevel,
      platforms: values.platforms, domains: values.domains, educationLevel: values.educationLevel, diploma: values.diploma,
      fieldOfStudy: values.fieldOfStudy, institution: values.institution, graduationYear: values.graduationYear === '' ? undefined : Number(values.graduationYear),
      certifications: values.certifications, professionalStatus: values.professionalStatus, currentOccupation: values.currentOccupation, industryExpertise: values.industryExpertise,
      professionalExperience: values.professionalExperience, annotationVolume: values.annotationVolume, qualityExperience: values.qualityExperience,
      projectExample: values.projectExample, portfolio: values.portfolio,
      hours: Number(values.hours), slots: values.slots, computer: values.computer === 'yes', internet: values.internet,
      headset: values.headset === 'yes', rate: values.rate === '' ? undefined : Number(values.rate),
      score: score.total, scoreMax: score.max, scoreComponents: score.components, cv, consentAt: new Date()
    });
    await ApplicantLanguage.insertMany(application.languages.map(language => ({ ...language, applicantId: applicant._id })));
    await ApplicantSkill.insertMany(application.skills.map(skill => ({ applicantId: applicant._id, skill })));
    return { applicant, duplicate: false };
  } catch (error) {
    if (cv) await removePrivateFile(cv.storedName);
    if (error.code === 11000) return { duplicate: true };
    throw error;
  }
}

async function getApplicantBundle(id) {
  if (memoryEnabled) {
    const applicant = memoryState.applicants.find(item => String(item._id) === String(id));
    if (!applicant) return null;
    return {
      applicant,
      languages: memoryState.languages.filter(item => String(item.applicantId) === String(id)),
      skills: memoryState.skills.filter(item => String(item.applicantId) === String(id)),
      tests: memoryState.tests.filter(item => String(item.applicantId) === String(id)).sort((a, b) => b.createdAt - a.createdAt),
      notes: memoryState.notes.filter(item => String(item.applicantId) === String(id)).sort((a, b) => b.createdAt - a.createdAt)
    };
  }
  const applicant = await Applicant.findById(id).lean();
  if (!applicant) return null;
  const [languages, skills, tests, notes] = await Promise.all([
    ApplicantLanguage.find({ applicantId: id }).sort({ language: 1 }).lean(),
    ApplicantSkill.find({ applicantId: id }).sort({ skill: 1 }).lean(),
    TestResult.find({ applicantId: id }).sort({ createdAt: -1 }).lean(),
    AdminNote.find({ applicantId: id }).sort({ createdAt: -1 }).lean()
  ]);
  return { applicant, languages, skills, tests, notes };
}

async function listApplicantBundles() {
  if (memoryEnabled) {
    return memoryState.applicants.slice().sort((a, b) => b.createdAt - a.createdAt).map(applicant => ({
      applicant,
      languages: memoryState.languages.filter(item => String(item.applicantId) === String(applicant._id)),
      skills: memoryState.skills.filter(item => String(item.applicantId) === String(applicant._id)),
      notes: memoryState.notes.filter(item => String(item.applicantId) === String(applicant._id)).sort((a, b) => b.createdAt - a.createdAt)
    }));
  }
  const applicants = await Applicant.find().sort({ createdAt: -1 }).lean();
  if (!applicants.length) return [];
  const ids = applicants.map(applicant => applicant._id);
  const [languages, skills, notes] = await Promise.all([
    ApplicantLanguage.find({ applicantId: { $in: ids } }).lean(),
    ApplicantSkill.find({ applicantId: { $in: ids } }).lean(),
    AdminNote.find({ applicantId: { $in: ids } }).sort({ createdAt: -1 }).lean()
  ]);
  const byId = values => values.reduce((map, value) => {
    const key = String(value.applicantId);
    (map[key] ||= []).push(value);
    return map;
  }, {});
  const languageMap = byId(languages);
  const skillMap = byId(skills);
  const noteMap = byId(notes);
  return applicants.map(applicant => ({
    applicant,
    languages: languageMap[String(applicant._id)] || [],
    skills: skillMap[String(applicant._id)] || [],
    notes: noteMap[String(applicant._id)] || []
  }));
}

async function recordTestResult(id, specialty, scorePercent, answers) {
  const bundle = await getApplicantBundle(id);
  if (!bundle) return null;
  const score = scoreApplication({
    values: applicantValues(bundle.applicant),
    languages: bundle.languages,
    testPercent: scorePercent
  });
  const now = new Date();
  const test = { applicantId: id, specialty, scorePercent, answers, createdAt: now };
  if (memoryEnabled) {
    memoryState.tests.push(test);
    Object.assign(bundle.applicant, { score: score.total, scoreMax: score.max, scoreComponents: score.components, updatedAt: now });
    if (bundle.applicant.status === 'new') bundle.applicant.status = 'tested';
    return test;
  }
  await TestResult.create(test);
  await Applicant.findByIdAndUpdate(id, {
    score: score.total, scoreMax: score.max, scoreComponents: score.components,
    ...(bundle.applicant.status === 'new' ? { status: 'tested' } : {}), updatedAt: now
  });
  return test;
}

async function addNote(id, note, author) {
  if (!note) return;
  if (memoryEnabled) return memoryState.notes.push({ applicantId: id, note, author, createdAt: new Date() });
  await AdminNote.create({ applicantId: id, note, author });
}

async function updateStatus(id, status) {
  if (memoryEnabled) {
    const applicant = memoryState.applicants.find(item => String(item._id) === String(id));
    if (applicant) Object.assign(applicant, { status, updatedAt: new Date() });
    return;
  }
  await Applicant.findByIdAndUpdate(id, { status, updatedAt: new Date() });
}

async function deleteApplicant(id) {
  const bundle = await getApplicantBundle(id);
  if (!bundle) return false;
  if (memoryEnabled) {
    memoryState.applicants = memoryState.applicants.filter(item => String(item._id) !== String(id));
    memoryState.languages = memoryState.languages.filter(item => String(item.applicantId) !== String(id));
    memoryState.skills = memoryState.skills.filter(item => String(item.applicantId) !== String(id));
    memoryState.tests = memoryState.tests.filter(item => String(item.applicantId) !== String(id));
    memoryState.notes = memoryState.notes.filter(item => String(item.applicantId) !== String(id));
    if (bundle.applicant.cv?.storedName) await removePrivateFile(bundle.applicant.cv.storedName);
    return true;
  }
  await Promise.all([
    Applicant.deleteOne({ _id: id }), ApplicantLanguage.deleteMany({ applicantId: id }),
    ApplicantSkill.deleteMany({ applicantId: id }), TestResult.deleteMany({ applicantId: id }),
    AdminNote.deleteMany({ applicantId: id }),
    bundle.applicant.cv?.storedName ? removePrivateFile(bundle.applicant.cv.storedName) : Promise.resolve()
  ]);
  return true;
}

module.exports = { databaseReady, saveApplication, getApplicantBundle, listApplicantBundles, recordTestResult, addNote, updateStatus, deleteApplicant };
