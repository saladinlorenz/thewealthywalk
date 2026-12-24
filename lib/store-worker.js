const { fork } = require('node:child_process');
const methods = ['getResume','saveApplication','getApplicantBundle','listApplicantBundles','addNote','updateStatus','deleteApplicant',
  'verifyApplicantEmail','requestPasswordReset','resetApplicantPassword','authenticateApplicant','getApplicantAccountById',
  'savePractice','labUpdate','saveLesson','renewVerification'];

if (require.main === module) {
  if (Number(process.versions.node.split('.')[0]) < 24) throw new Error('Node 24 required');
  const store = require('./application-store');
  process.on('disconnect', () => process.exit(0));
  process.on('message', async ({id,method,args})=>{
    try {
      if (!methods.includes(method)) throw new Error('Unknown method');
      const result = await store[method](...args);
      process.send({id,result});
    } catch (error) {
      console.error('Recruitment storage operation failed',method,error.code);
      process.send({id,failed:true});
    }
  });
  process.send({ready:store.databaseReady()});
}

function connect() {
  let ready = false;
  let child;
  let sequence = 0;
  const pending = new Map();
  function start() {
    child = fork(__filename, [], {
      execPath:process.env.RECRUITMENT_NODE || '/opt/alt/alt-nodejs24/root/bin/node',
      serialization:'advanced', execArgv:[],
      env:{RECRUITMENT_DB:process.env.RECRUITMENT_DB, PRIVATE_UPLOAD_DIR:process.env.PRIVATE_UPLOAD_DIR, NODE_ENV:process.env.NODE_ENV}
    });
    child.on('message', msg=>{
      if (msg.ready) { ready=true; return; }
      const call = pending.get(msg.id);
      if (!call) return;
      pending.delete(msg.id);
      clearTimeout(call.timer);
      if (msg.failed) call.reject(new Error('Storage operation failed'));
      else call.resolve(msg.result);
    });
    child.on('error', err=>console.error('Storage process error',err.code));
    child.once('close', ()=>{
      ready=false;
      for (const call of pending.values()) {
        clearTimeout(call.timer);
        call.reject(new Error('Storage unavailable'));
      }
      pending.clear();
      setTimeout(start,5000).unref();
    });
  }
  start();
  const api = {databaseReady:()=>ready};
  for (const method of methods) {
    api[method] = (...args)=>new Promise((resolve,reject)=>{
      if (!ready) return reject(new Error('Storage starting'));
      const id = ++sequence;
      const timer = setTimeout(()=>{
        pending.delete(id);
        reject(new Error('Storage timeout'));
      },30000);
      pending.set(id,{resolve,reject,timer});
      child.send({id,method,args});
    });
  }
  return api;
}
module.exports = {connect};
