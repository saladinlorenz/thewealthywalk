const assert = require('node:assert/strict');
const store = require('../lib/application-store');

async function check() {
  if (process.env.NODE_ENV !== 'test' || !process.env.RECRUITMENT_DB?.endsWith('probe.sqlite') || process.env.MONGODB_URI) throw new Error('Isolated test database required');
  for (let i=0; !store.databaseReady() && i<100; i++) await new Promise(resolve=>setTimeout(resolve,100));
  assert.ok(store.databaseReady());
  const email = 'probe@example.test';
  if (process.argv[2] === 'write') {
    const saved = await store.saveApplication({values:{name:'Probe',email,password:'ExampleOnly!12', hours:'10',country:'Test',experienceLevel:'beginner',primarySpecialty:'image'}, languages:[],skills:['image_boxes'],locale:'fr',
      cv:{originalname:'sample.pdf',size:5,buffer:Buffer.from('%PDF-')}},{extension:'pdf',mimeType:'application/pdf'});
    assert.ok(await store.verifyApplicantEmail(saved.verificationToken));
    assert.ok(await store.labUpdate(saved.applicant._id,{kind:'submit',id:'polygon',result:{score:91}}));
    assert.ok(await store.saveLesson(saved.applicant._id,'boxes',3));
    assert.ok(await store.saveLesson(saved.applicant._id,'boxes',1));
    assert.ok(await store.savePractice(saved.applicant._id,'image',2));
  } else {
    const account = await store.authenticateApplicant(email,'ExampleOnly!12');
    const bundle = await store.getApplicantBundle(account.applicantId);
    assert.equal(bundle.applicant.practice.image.correct,2);
    assert.equal(bundle.applicant.labs.polygon.best,91);
    assert.equal(bundle.applicant.academy.boxes.best,3);
    assert.equal(bundle.applicant.academy.boxes.attempts,2);
    assert.equal(bundle.account.passwordHash,undefined);
    assert.equal(Buffer.from(await store.getResume(account.applicantId)).toString(),'%PDF-');
    assert.ok(await store.deleteApplicant(account.applicantId));
    assert.equal(await store.getResume(account.applicantId),undefined);
  }
  console.log('Isolated storage check passed',process.argv[2]);
}
check().then(()=>process.exit(0)).catch(e=>{console.error(e.message);process.exit(1)});
