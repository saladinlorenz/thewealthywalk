const express=require('express');
const router=express.Router();
const {labs,threshold,gradeLab,eligible,references}=require('../lib/visual-labs');
const store=require('../lib/application-store');
const {candidateAccountId}=require('../lib/candidate-session');

async function workshop(req,res,next){
  try {
    const id=req.params.lab;
    if(id && !labs.includes(id))return next();
    const fr=req.locale==='fr', L=(a,b)=>fr?a:b;
    res.set('Cache-Control','private, no-store');
    const aid=candidateAccountId(req);
    const account=aid && store.databaseReady() && await store.getApplicantAccountById(aid);
    const learner=account?.verifiedAt && (await store.getApplicantBundle(account.applicantId))?.applicant;
    const readState=async()=>learner ? (await store.getApplicantBundle(learner._id))?.applicant.labs || {} : {};
    let state=learner?.labs || {}, result=null,error='';
    const exam=id==='exam';
    const allowed=()=>learner && eligible(state) && !['approved','pending'].includes(state.exam?.status);
    res.locals.academyJoin=res.locals.urlFor('/join-annotator-network?course=labs');
    if(req.method==='POST'){
      if(!learner && id!=='polygon')return res.redirect(303,res.locals.academyJoin);
      if(req.get('Sec-Fetch-Site')==='cross-site')return res.sendStatus(403);
      if(exam && !allowed())return res.redirect(303,res.locals.urlFor('/academy/labs'));
      result=gradeLab(id,req.body||{});
      if(!result) {
        res.status(400);
        error=L('Terminez toutes les tâches. Le contour doit avoir au moins trois points distincts et ne pas se croiser.','Complete each task. Use at least three distinct vertices and avoid crossing edges.');
      } else if(learner) {
        if(!await store.labUpdate(learner._id,{kind:'submit',id,result})) {
          return res.status(409).send(L('Actualisez la page pour vérifier votre progression.','Refresh to check your progress.'));
        }
        if(exam)return res.redirect(303,res.locals.urlFor('/academy/labs/exam'));
        state=await readState();
      }
    }
    const content=require('../locales/visual-labs')(L);
    const title=content[id]?.title||L('Ateliers avancés','Advanced workshops');
    const draft={};
    if(error) for(const key of labs.slice(0,3)){
      const valid=gradeLab(key,req.body);
      if(valid) draft[key]=JSON.stringify(valid.work[key]);
    }
    return res.render('visual-labs',{draft,id,fr,L,labs,state,learner,threshold,eligible:eligible(state),allowed:allowed(),exam,result,error,references,content,
      academyLogin:res.locals.urlFor('/candidate-login?course=labs'),
      meta:{title,description:L('Apprenez à détourer, segmenter et suivre des objets dans une vidéo.','Learn to outline, segment and track objects in video.'),noindex:exam||req.method==='POST'}});
  }catch(e){next(e);}
}
router.get(['/academy/labs','/academy/labs/:lab'],workshop);
router.post('/academy/labs/:lab',express.urlencoded({extended:false,limit:'12kb'}),workshop);
module.exports=router;
