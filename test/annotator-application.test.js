const test = require('node:test');
const assert = require('node:assert/strict');
const { validateApplication } = require('../routes/annotator-network');

function application(overrides = {}) {
  return {
    values: {
      name: 'Test Applicant', email: 'test@example.com', country: 'Nigeria', timezone: 'Africa/Lagos', adult: 'yes',
      primarySpecialty: 'text', experienceLevel: 'beginner', workerType: 'individual', instructionFollowing: 'good', hours: '10', computer: 'yes', paymentMethod: 'paypal', sensitiveContentConsent: 'yes', consent: 'yes',
      educationLevel: 'bachelor', graduationYear: '2020', professionalStatus: 'employed', currentOccupation: 'Engineer',
      platforms: '', domains: 'Engineering documentation', diploma: 'BEng', fieldOfStudy: 'Mechanical engineering', institution: 'Test University',
      certifications: '', professionalExperience: 'Maintenance', annotationVolume: '', qualityExperience: 'Inspection', projectExample: 'Technical manuals',
      portfolio: '', rate: '', slots: '', internet: '', headset: '', password: 'StrongPassword!12', passwordConfirmation: 'StrongPassword!12'
    },
    languages: [{ language: 'English', native: false, readLevel: 'C1', writtenLevel: 'C1', spokenLevel: 'C1' }],
    skills: ['text_classification'],
    cv: null,
    ...overrides
  };
}

test('accepts a domain expert even with beginner annotation experience', () => {
  assert.equal(validateApplication(application()), true);
});

test('requires a primary modality and a valid graduation year when supplied', () => {
  assert.equal(validateApplication(application({ values: { ...application().values, primarySpecialty: '' } })), false);
  assert.equal(validateApplication(application({ values: { ...application().values, graduationYear: 'not-a-year' } })), false);
});
