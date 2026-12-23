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

test('verification renewal and separate practice results in the signed-in account', async t => {
  const express = require('express');
  const store = require('../lib/application-store');
  const app = express();
  app.set('view engine','ejs');
  app.use(require('cookie-parser')());
  app.use(require('../middleware/locale').localeMiddleware);
  app.use(require('../routes/candidate-auth'));
  const server = app.listen(0,'127.0.0.1');
  await require('events').once(server,'listening');
  t.after(() => server.close());
  const base = 'http://127.0.0.1:' + server.address().port;
  const email = 'practice@example.test';
  const data = application(email);
  const saved = await store.saveApplication(data,null);
  const renewed = await store.renewVerification(email);
  assert.equal(await store.verifyApplicantEmail(saved.verificationToken), null);
  assert.ok(await store.verifyApplicantEmail(renewed));
  assert.equal(await store.renewVerification(email), null);
  const post = (path, body, cookie='') => fetch(base+path, {
    method:'POST', redirect:'manual', headers:{cookie}, body:new URLSearchParams(body)
  });
  assert.equal((await post('/candidate/practice/text',{})).status,302);
  const login = await post('/candidate-login',{email,password:data.values.password});
  const cookie = login.headers.get('set-cookie').split(';')[0];
  for (const [mode, results] of Object.entries({image:['2','3','1'], text:['Dakar','Cotonou','Abidjan'], audio:['3','1','4']})) {
    const [item0,item1,item2] = results;
    const response = await post('/fr/candidate/practice/'+mode,{item0,item1,item2},cookie);
    assert.equal(response.status,303);
  }
  const account = await fetch(base+'/fr/candidate-account',{headers:{cookie}});
  assert.equal(account.status,200);
  assert.match(await account.text(),/Exercices pratiques/);
  const audio = await fetch(base+'/candidate/sound/0',{headers:{cookie}});
  assert.equal(Buffer.from(await audio.arrayBuffer()).toString('ascii',0,4),'RIFF');
  const bundle = await store.getApplicantBundle(saved.applicant._id);
  assert.deepEqual(Object.values(bundle.applicant.practice).map(item=>item.correct),[3,3,3]);
  assert.equal(bundle.applicant.status,'new');
  assert.equal(bundle.applicant.scoreMax,60);
});
