const test=require('node:test');
const assert=require('node:assert/strict');
const {grade,progress,ids,size}=require('../lib/academy');
const curriculum=require('../locales/academy');
const express=require('express');
process.env.DEV_MEMORY_DB='1';
process.env.DISABLE_OUTBOUND_EMAIL='1';
const store=require('../lib/application-store');

function answers(lesson) {
  const body={};
  lesson.questions.forEach((item,i)=>{
    if (item.kind==='box') Object.assign(body,{left:'119',top:'65',right:'492',bottom:'322'});
    else body['q'+i]=String(item.key);
  });
  return body;
}

test('guided examples and practice cases match across languages',()=>{
  for(const fr of [true,false]){
    const guide=require('../locales/guide')(fr);
    assert.deepEqual(Object.keys(guide),ids.slice(0,-1));
    assert.equal(Object.values(guide).flatMap(g=>g.drills).length,20);
    for(const g of Object.values(guide)){
      assert.equal(g.steps.length,3);
      for(const d of g.drills)assert.ok(d.options[d.key]&&d.why);
    }
  }
});

test('both curricula have the same milestones and validate expected answers',()=>{
  for(const lang of ['fr','en']) {
    const lessons=curriculum(lang);
    assert.deepEqual(lessons.map(l=>l.id),ids);
    for (const l of lessons) {
      assert.equal(l.questions.length,size(l.id));
      assert.equal(grade(l,answers(l)).score,size(l.id));
      assert.equal(grade(l,{}),null);
    }
    const box=lessons[2], body=answers(box);
    assert.equal(grade(box,{...body,left:'500'}),null);
    assert.equal(grade(box,{...body,right:'601'}),null);
    assert.equal(grade(box,{...body,left:'0',right:'600',top:'0',bottom:'400'}).score,2);
    assert.equal(grade(box,{...body,left:'120',bottom:'316'}).score,3);
    assert.equal(grade(lessons[0],{...answers(lessons[0]),q0:['0']}),null);
  }
});

test('guest access restrictions, personalized saved progress and gated completion record',async t=>{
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
  const course=curriculum('fr');
  for (const prefix of ['', '/fr']) {
    for(const id of ['',...ids.map(id=>'/'+id)]) {
      const response=await send(prefix+'/academy'+id);
      assert.equal(response.status,id?302:200,id);
      assert.equal(response.headers.get('cache-control'),'private, no-store');
      if(id)assert.equal(response.headers.get('location'),prefix+'/candidate-login?course='+id.slice(1));
      else assert.match(await response.text(),/class="academy"/);
    }
  }
  assert.equal((await send('/academy/certificate')).status,302);
  assert.equal((await send('/academy/unknown')).status,404);
  assert.equal((await send('/academy/audio',{})).status,303);
  const guest=await send('/fr/academy/basics',answers(course[0]));
  assert.equal(guest.headers.get('location'),'/fr/candidate-login?course=basics');
  const register=async email=>{
    const password='IsolatedExample!54';
    const saved=await store.saveApplication({values:{email,name:'Test Learner',primarySpecialty:'text',password,hours:'10',experienceLevel:'beginner'},languages:[],skills:[],locale:'fr'});
    await store.verifyApplicantEmail(saved.verificationToken);
    const login=await send('/candidate-login',{email,password,course:'boxes'});
    assert.equal(login.headers.get('location'),'/academy/boxes');
    return {cookie:login.headers.get('set-cookie').split(';')[0],id:saved.applicant._id};
  };
  const first=await register('learner@example.test');
  const other=await register('other@example.test');
  assert.equal((await send('/academy/certificate',null,first.cookie)).status,302);
  for (const lesson of course) {
    const response=await send('/fr/academy/'+lesson.id,{...answers(lesson),applicantId:other.id},first.cookie);
    assert.equal(response.status,200);
    assert.match(await response.text(),/Étape réussie/);
  }
  const retry=await send('/fr/academy/basics',{...answers(course[0]),q0:'2'},first.cookie);
  assert.match(await retry.text(),/À retravailler/);
  const a=(await store.getApplicantBundle(first.id)).applicant;
  assert.equal(a.status,'new');
  assert.equal(a.scoreMax,60);
  assert.equal(a.academy.basics.best,3);
  assert.equal(a.academy.basics.attempts,2);
  assert.equal(progress(a.academy).passed.length,9);
  assert.equal((await store.getApplicantBundle(other.id)).applicant.academy,undefined);
  assert.equal((await send('/academy/certificate',null,other.cookie)).status,302);
  const cert=await send('/academy/certificate',null,first.cookie);
  assert.equal(cert.status,200);
  assert.match(await cert.text(),/Test Learner/);
});
