const test=require('node:test');
const assert=require('node:assert/strict');
process.env.DEV_MEMORY_DB='1';
process.env.DISABLE_OUTBOUND_EMAIL='1';
const express=require('express');
const store=require('../lib/application-store');
test('lessons, labs, mini-tests and media require an existing verified account',async t=>{
  const app=express();
  app.set('view engine','ejs');
  app.use(require('cookie-parser')());
  app.use(require('../middleware/locale').localeMiddleware);
  app.use(express.static('public'));
  app.use(express.urlencoded({extended:false}));
  for(const route of ['candidate-auth','academy','annotator-test'])app.use(require('../routes/'+route));
  const server=app.listen(0,'127.0.0.1');
  await require('node:events').once(server,'listening');
  t.after(()=>server.close());
  const base='http://127.0.0.1:'+server.address().port;
  const request=(path,cookie='',body)=>fetch(base+path,{method:body?'POST':'GET',redirect:'manual',headers:{cookie},body:body?new URLSearchParams(body):undefined});
  const email='restricted@example.test',password='ExampleOnly!543';
  const saved=await store.saveApplication({values:{email,password,name:'Access Test',primarySpecialty:'image',hours:'8',experienceLevel:'beginner'},languages:[],skills:[],locale:'fr'});
  const account=await store.getApplicantBundle(saved.applicant._id);
  let pending;
  require('../lib/candidate-session').issueCandidateSession({cookie:(k,v)=>pending=k+'='+v},account.account._id);
  const pages=['/academy/basics','/academy/final','/academy/labs','/academy/labs/polygon','/academy/labs/exam','/annotator-test?specialty=audio','/academy/media/academy-fr.wav','/academy/media/flight-b.mp4','/flight-a.mp4','/academy-en.wav'];
  for(const cookie of ['',pending])for(const page of pages){
    const r=await request('/fr'+page,cookie);
    assert.equal(r.status,302,page);
    assert.match(r.headers.get('location'),/^\/fr\/candidate-login\?course=/);
    assert.match(r.headers.get('cache-control'),/no-store/);
  }
  assert.equal((await request('/annotator-test','',{specialty:'text'})).status,303);
  await store.verifyApplicantEmail(saved.verificationToken);
  const login=await request('/fr/candidate-login','',{email,password,course:'test-audio'});
  assert.equal(login.headers.get('location'),'/fr/annotator-test?specialty=audio');
  const cookie=login.headers.get('set-cookie').split(';')[0];
  for(const page of pages){
    const r=await request(page,cookie);
    assert.equal(r.status,200,page);
    assert.match(r.headers.get('cache-control'),/no-store/);
    await r.arrayBuffer();
  }
});
