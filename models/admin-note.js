const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  applicantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Applicant', required: true, index: true },
  note: { type: String, required: true, maxlength: 5000 },
  author: { type: String, required: true, maxlength: 120 },
  createdAt: { type: Date, default: Date.now }
}, { collection: 'admin_notes' });
module.exports = mongoose.models.AdminNote || mongoose.model('AdminNote', schema);
