const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  applicantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Applicant', required: true, index: true },
  specialty: { type: String, required: true, maxlength: 80 },
  scorePercent: { type: Number, required: true, min: 0, max: 100 },
  answers: { type: mongoose.Schema.Types.Mixed, default: [] },
  createdAt: { type: Date, default: Date.now }
}, { collection: 'test_results' });
module.exports = mongoose.models.TestResult || mongoose.model('TestResult', schema);
