const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  applicantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Applicant', required: true, index: true },
  language: { type: String, required: true, maxlength: 80 },
  dialect: { type: String, maxlength: 80 },
  native: { type: Boolean, required: true },
  readLevel: { type: String, required: true },
  writtenLevel: { type: String, required: true },
  spokenLevel: { type: String, required: true }
}, { collection: 'applicant_languages' });
module.exports = mongoose.models.ApplicantLanguage || mongoose.model('ApplicantLanguage', schema);
