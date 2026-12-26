const test=require('node:test');
const assert=require('node:assert/strict');
const express=require('express');
process.env.DEV_MEMORY_DB='1';
process.env.DISABLE_OUTBOUND_EMAIL='1';
const store=require('../lib/application-store');
const {labs,references:r,gradeLab}=require('../lib/visual-labs');
const mask=rows=>JSON.stringify([...rows.join('')].flatMap((s,i)=>s==='#'?[i]:[]));
const work={
  polygon:{polygon:JSON.stringify(r.polygon)},mask:{mask:mask(r.mask)},
  tracking:{tracking:'[[100,253],[300,146],[500,253]]'},
  cvat:{q0:'1',q1:'0',q2:'2'},studio:{q0:'2',q1:'1',q2:'0'},
  exam:{polygon:JSON.stringify(r.exam),mask:mask(r.examMask),tracking:JSON.stringify(r.examTracking)}
};
test('strict geometry and grading',()=>{
  for(const k of labs){
    assert.equal(gradeLab(k,work[k]).score,100);
    assert.equal(gradeLab(k,{}),null);
  }
  assert.equal(gradeLab('polygon',{polygon:'[[0,0],[5,5],[5,0],[0,5]]'}),null);
  assert.equal(gradeLab('polygon',{polygon:'[[0,0],[1,1],[2,2]]'}),null);
  assert.equal(gradeLab('mask',{mask:'[2,2]'}),null);
  assert.equal(gradeLab('tracking',{tracking:'[[121,253],[300,146],[500,253]]'}).score,79);
});
test('practice, exam access and review',async t=>{
  const app=express();
  app.set('view engine','ejs');
  app.use(require('cookie-parser')());
  app.use(require('../middleware/locale').localeMiddleware);
  app.use(require('../routes/candidate-auth'));
  app.use(require('../routes/academy'));
  const server=app.listen(0,'127.0.0.1');
  await require('node:events').once(server,'listening');
  t.after(()=>server.close());
  const base='http://127.0.0.1:'+server.address().port;
  const send=(path,body,cookie='')=>fetch(base+path,{method:body?'POST':'GET',redirect:'manual',headers:{cookie},body:body?new URLSearchParams(body):undefined});
  const root='/fr/academy/labs/';
  for(const k of ['',...labs])for(const prefix of ['/fr','']){
    const page=await send(prefix+'/academy/labs/'+k);
    assert.equal(page.status,302,k);
    await page.text();
  }
  assert.equal((await send(root+'polygon',work.polygon)).status,303);
  assert.equal((await send(root+'exam',work.exam)).status,303);
  const email='vision@example.test',password='IsolatedExample!54';
  const saved=await store.saveApplication({values:{email,name:'Test Learner',primarySpecialty:'image',password,hours:'10',experienceLevel:'beginner'},languages:[],skills:[],locale:'fr'});
  await store.verifyApplicantEmail(saved.verificationToken);
  const login=await send('/candidate-login',{email,password,course:'labs'});
  assert.equal(login.headers.get('location'),'/academy/labs');
  const cookie=login.headers.get('set-cookie').split(';')[0],id=saved.applicant._id;
  for(const k of ['',...labs])assert.equal((await send(root+k,null,cookie)).status,200,k);
  const read=async()=>(await store.getApplicantBundle(id)).applicant;
  assert.equal((await send(root+'exam',work.exam,cookie)).status,303);
  assert.equal((await read()).labs?.exam,undefined);
  for(const k of labs.slice(0,5)){
    assert.match(await (await send(root+k,work[k],cookie)).text(),/Objectif atteint/);
  }
  assert.match(await (await send(root+'exam',null,cookie)).text(),/flight-b/);
  assert.equal((await send(root+'exam',work.exam,cookie)).status,303);
  const applicant=await read(),exam=applicant.labs.exam;
  assert.equal(exam.status,'pending');
  const html=await require('ejs').renderFile('views/partials/lab-review.ejs',{exam,detail:{applicant},labReferences:r,adminCsrf:'test',locale:'fr',urlFor:x=>x});
  assert.match(html,/vision-review/);
  const review={kind:'review',decision:'retry',note:'Revoir les contours',author:'test',attempt:exam.attempt};
  assert.ok(await store.labUpdate(id,review));
  assert.match(await (await send(root+'exam',null,cookie)).text(),/Revoir les contours/);
  await send(root+'exam',work.exam,cookie);
  assert.ok(!await store.labUpdate(id,review));
  assert.ok(await store.labUpdate(id,{...review,decision:'approved',attempt:(await read()).labs.exam.attempt}));
  assert.doesNotMatch(await (await send(root+'exam',null,cookie)).text(),/flight-b/);
  assert.equal((await read()).status,'new');
});
