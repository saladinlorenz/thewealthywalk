const test = require('node:test');
const assert = require('node:assert/strict');

process.env.DEV_MEMORY_DB = '1';
process.env.DISABLE_OUTBOUND_EMAIL = '1';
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

test('academy login gate, signup, verification and course return',async t=>{
  const app=require('express')();
  app.set('view engine','ejs');
  app.use(require('cookie-parser')());
  app.use(require('../middleware/locale').localeMiddleware);
  for(const route of ['annotator-network','candidate-auth','academy'])app.use(require('../routes/'+route));
  const server=app.listen(0,'127.0.0.1');
  await require('node:events').once(server,'listening');
  t.after(()=>server.close());
  const base='http://127.0.0.1:'+server.address().port+'/fr';
  const send=(path,body,cookie='')=>fetch(base+path,{method:body?'POST':'GET',redirect:'manual',headers:{cookie},body});
  const blocked=await send('/academy/text');
  assert.equal(blocked.status,302);
  const demo=await (await send('/candidate-login?course=text')).text();
  assert.match(demo,/join-annotator-network\?course=text/);
  assert.doesNotMatch(demo,/data-drill=/);
  assert.doesNotMatch(demo,/class="ac-quiz"/);
  const data=application('course-join@example.test');
  const form=new FormData();
  for(const [k,v] of Object.entries({...data.values,...data.languages[0],skill:data.skills[0]}))form.set(k,v);
  const joined=await send('/join-annotator-network?course=text',form);
  assert.equal(joined.status,303);
  assert.match(joined.headers.get('location'),/^\/fr\/academy\/welcome\?course=text/);
  assert.match(await (await send('/academy/welcome?course=text')).text(),/candidate-login\?course=text/);
  const token=await require('../lib/application-store').renewVerification(data.values.email);
  const verified=await send('/candidate/verify-email?token='+encodeURIComponent(token)+'&course=text');
  assert.equal(verified.headers.get('location'),'/fr/candidate-login?course=text&confirmed=1');
  assert.equal(verified.headers.get('set-cookie'),null);
  const login=await send('/candidate-login',new URLSearchParams({email:data.values.email,password:data.values.password,course:'text'}));
  assert.equal(login.headers.get('location'),'/fr/academy/text');
  const cookie=login.headers.get('set-cookie').split(';')[0];
  const course=await (await send('/academy/text',null,cookie)).text();
  assert.match(course,/class="ac-quiz"/);
  assert.equal((course.match(/data-drill=/g)||[]).length,2);
  assert.equal(require('../lib/academy').entryCourse('//example.test'),'basics');
});
