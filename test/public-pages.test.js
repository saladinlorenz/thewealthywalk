const {test} = require('node:test');
const assert = require('node:assert/strict');
process.env.DEV_MEMORY_DB='1';
process.env.DISABLE_OUTBOUND_EMAIL='1';
Object.assign(process.env,{SMTP_HOST:'localhost',SMTP_PORT:'465',SMTP_USER:'mock@example.test',SMTP_PASS:'mock'});
const express = require('express');

test('French and English public pages render both journeys and isolate the pilot request',async t=>{
  const app=express();
  app.set('view engine','ejs');
  app.use(require('../middleware/locale').localeMiddleware);
  for (const route of ['index','data-annotation','samples','annotator-network','for-annotators','candidate-auth','annotator-test','security','legal']) {
    app.use('/',require('../routes/'+route));
  }
  app.use('/about',require('../routes/about'));
  app.use('/contact',require('../routes/contact'));
  const server=app.listen(0,'127.0.0.1');
  await require('node:events').once(server,'listening');
  t.after(()=>server.close());
  for(const lang of ['','/fr']){
    for(const path of ['','/about','/samples','/services/data','/services/data/image','/services/data/text','/services/data/audio','/security','/for-annotators','/annotator-test','/candidate-login','/tiktok','/contact?service=data','/contact','/privacy']){
      const url='http://127.0.0.1:'+server.address().port+lang+path;
      const res=await fetch(url);
      assert.equal(res.status,200,url);
      const html=await res.text();
      assert.equal((html.match(/<h1[ >]/g)||[]).length,1,url);
      assert.ok(!html.includes('undefined') && !html.includes('�'),url);
      if(!path) {
        assert.match(html,/data-workshop-tab="audio"/);
        assert.ok(html.includes('href="'+lang+'/for-annotators"'));
      }
      if(path==='/tiktok') assert.match(html,/utm_source=tiktok/);
      if(path.includes('?service')) {
        assert.match(html,/type="hidden" name="service" value="data"/);
        assert.doesNotMatch(html,/select id="service"/);
        assert.match(html,/name="volume"/);
      }
      if(path==='/contact') assert.match(html,/select id="service"/);
    }
  }
});
