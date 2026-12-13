const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  applicantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Applicant', required: true, index: true },
  skill: { type: String, required: true, maxlength: 80 }
}, { collection: 'applicant_skills' });
module.exports = mongoose.models.ApplicantSkill || mongoose.model('ApplicantSkill', schema);
