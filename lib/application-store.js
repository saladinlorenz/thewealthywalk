const mongoose = require('mongoose');
const Applicant = require('../models/applicant');
const ApplicantLanguage = require('../models/applicant-language');
const ApplicantSkill = require('../models/applicant-skill');
const TestResult = require('../models/test-result');
const AdminNote = require('../models/admin-note');
const { scoreApplication } = require('./scoring');
const { storePrivateFile, removePrivateFile } = require('./private-files');

function databaseReady() {
  return mongoose.connection.readyState === 1;
}

async function saveApplication(application, resumeType) {
  if (!databaseReady()) throw new Error('Database is not configured or connected');
  const email = application.values.email.toLowerCase();
  const existing = await Applicant.exists({ email });
  if (existing) return { duplicate: true };

  const values = application.values;
  const cv = application.cv && resumeType ? await storePrivateFile(application.cv, resumeType) : undefined;
  try {
    const score = scoreApplication({ values, languages: application.languages });
    const applicant = await Applicant.create({
      name: values.name,
      email,
      whatsapp: values.whatsapp,
      country: values.country,
      city: values.city,
      timezone: values.timezone,
      adult: values.adult === 'yes',
      experienceLevel: values.experienceLevel,
      platforms: values.platforms,
      domains: values.domains,
      education: values.education,
      portfolio: values.portfolio,
      hours: Number(values.hours),
      slots: values.slots,
      computer: values.computer === 'yes',
      internet: values.internet,
      headset: values.headset === 'yes',
      rate: values.rate === '' ? undefined : Number(values.rate),
      score: score.total,
      scoreMax: score.max,
      scoreComponents: score.components,
      cv,
      consentAt: new Date()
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

async function addNote(id, note, author) {
  if (!note) return;
  await AdminNote.create({ applicantId: id, note, author });
}

async function updateStatus(id, status) {
  await Applicant.findByIdAndUpdate(id, { status, updatedAt: new Date() });
}

async function deleteApplicant(id) {
  const bundle = await getApplicantBundle(id);
  if (!bundle) return false;
  await Promise.all([
    Applicant.deleteOne({ _id: id }),
    ApplicantLanguage.deleteMany({ applicantId: id }),
    ApplicantSkill.deleteMany({ applicantId: id }),
    TestResult.deleteMany({ applicantId: id }),
    AdminNote.deleteMany({ applicantId: id }),
    bundle.applicant.cv?.storedName ? removePrivateFile(bundle.applicant.cv.storedName) : Promise.resolve()
  ]);
  return true;
}

module.exports = { databaseReady, saveApplication, getApplicantBundle, listApplicantBundles, addNote, updateStatus, deleteApplicant };
