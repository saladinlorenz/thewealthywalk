const test = require('node:test');
const assert = require('node:assert/strict');

process.env.DEV_MEMORY_DB = '1';
const { saveApplication, verifyApplicantEmail, requestPasswordReset, resetApplicantPassword, authenticateApplicant, deleteApplicant } = require('../lib/application-store');
const { validPassword } = require('../routes/annotator-network');

function application(email) {
  return {
    locale: 'en',
    values: {
      name: 'Candidate Account Test', email, country: 'Nigeria', timezone: 'Africa/Lagos', adult: 'yes', primarySpecialty: 'text',
      experienceLevel: 'beginner', workerType: 'individual', instructionFollowing: 'good', hours: '10', computer: 'yes', paymentMethod: 'paypal', sensitiveContentConsent: 'yes', consent: 'yes', password: 'StrongPassword!12', passwordConfirmation: 'StrongPassword!12',
      platforms: '', domains: '', educationLevel: '', diploma: '', fieldOfStudy: '', institution: '', graduationYear: '', certifications: '',
      professionalStatus: '', currentOccupation: '', industryExpertise: '', professionalExperience: '', annotationVolume: '', qualityExperience: '', projectExample: '', portfolio: '', slots: '', internet: '', headset: '', rate: ''
    },
    languages: [{ language: 'English', native: false, readLevel: 'C1', writtenLevel: 'C1', spokenLevel: 'C1' }],
    skills: ['text_classification'],
    cv: null
  };
}

test('candidate password and email verification/reset flow', async () => {
  assert.equal(validPassword('StrongPassword!12'), true);
  assert.equal(validPassword('weak'), false);
  const email = 'candidate-account-' + Date.now() + '@example.test';
  const saved = await saveApplication(application(email), null);
  assert.ok(saved.verificationToken);
  assert.equal(await authenticateApplicant(email, 'StrongPassword!12'), null);
  assert.ok(await verifyApplicantEmail(saved.verificationToken));
  assert.ok(await authenticateApplicant(email, 'StrongPassword!12'));
  const resetToken = await requestPasswordReset(email);
  assert.ok(resetToken);
  assert.ok(await resetApplicantPassword(resetToken, 'NewStrongPassword!34'));
  assert.equal(await authenticateApplicant(email, 'StrongPassword!12'), null);
  assert.ok(await authenticateApplicant(email, 'NewStrongPassword!34'));
  await deleteApplicant(saved.applicant._id);
});
