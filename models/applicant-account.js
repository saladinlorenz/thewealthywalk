const mongoose = require('mongoose');

const applicantAccountSchema = new mongoose.Schema({
  applicantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Applicant', required: true, unique: true, index: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254, index: true },
  preferredLocale: { type: String, enum: ['en', 'fr'], default: 'en' },
  passwordHash: { type: String, required: true },
  verifiedAt: { type: Date },
  verificationTokenHash: { type: String, index: true },
  verificationExpiresAt: { type: Date },
  resetTokenHash: { type: String, index: true },
  resetExpiresAt: { type: Date },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { collection: 'applicant_accounts' });

module.exports = mongoose.models.ApplicantAccount || mongoose.model('ApplicantAccount', applicantAccountSchema);
