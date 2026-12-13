const mongoose = require('mongoose');

const applicantSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 120 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
  whatsapp: { type: String, maxlength: 80 },
  country: { type: String, required: true, maxlength: 100 },
  city: { type: String, maxlength: 100 },
  timezone: { type: String, required: true, maxlength: 100 },
  adult: { type: Boolean, required: true },
  experienceLevel: { type: String, required: true, enum: ['beginner', 'under2', '2to5', 'over5'] },
  platforms: { type: String, maxlength: 1000 },
  domains: { type: String, maxlength: 1500 },
  education: { type: String, maxlength: 200 },
  portfolio: { type: String, maxlength: 300 },
  hours: { type: Number, required: true, min: 1, max: 168 },
  slots: { type: String, required: true, maxlength: 500 },
  computer: { type: Boolean, required: true },
  internet: { type: String, required: true, maxlength: 300 },
  headset: { type: Boolean, required: true },
  rate: { type: Number, min: 0, max: 10000 },
  status: { type: String, enum: ['new', 'tested', 'validated', 'reserve', 'rejected'], default: 'new', index: true },
  score: { type: Number, default: 0 },
  scoreMax: { type: Number, default: 60 },
  scoreComponents: { type: mongoose.Schema.Types.Mixed, default: {} },
  cv: {
    storedName: String,
    originalName: String,
    mimeType: String,
    size: Number
  },
  consentAt: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { collection: 'applicants' });

module.exports = mongoose.models.Applicant || mongoose.model('Applicant', applicantSchema);
