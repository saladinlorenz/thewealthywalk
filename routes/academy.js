const express = require('express');
const {verifiedProfile,deny,membersOnly}=require('../lib/academy-access');
const store = require('../lib/application-store');
const { progress,grade } = require('../lib/academy');
const curriculum = require('../locales/academy');
const router = express.Router();
router.use(require('./visual-labs'));
for(const file of ['academy-fr.wav','academy-en.wav','flight-a.mp4','flight-b.mp4']){
  router.get(['/academy/media/'+file,'/'+file],membersOnly(file.endsWith('.wav')?'audio':'labs'),(req,res)=>{
    res.sendFile(file,{root:require('node:path').join(__dirname,'../lib/academy-media'),cacheControl:false});
  });
}

router.get('/academy/welcome',(req,res)=>{
  const fr=req.locale==='fr';
  res.set('Cache-Control','private, no-store');
  res.render('academy-welcome',{fr,retry:req.query.delivery==='retry',academyLogin:res.locals.urlFor('/candidate-login?course='+require('../lib/academy').entryCourse(req.query.course)),
    meta:{title:fr?'Bienvenue à l’Académie':'Welcome to the Academy',description:'The Wealthy Walk Academy',noindex:true}});
});
async function academy(req,res,next) {
  try {
    const fr=req.locale==='fr';
    const lessons=curriculum(req.locale);
    const slug=req.params.slug;
    const certificate=slug==='certificate';
    const lesson=lessons.find(l=>l.id===slug);
    if (slug && !lesson && !certificate) return next();
    if(req.method==='POST' && !lesson) return res.sendStatus(405);
    res.set('Cache-Control','private, no-store');
    let learner=await verifiedProfile(req);
    if(slug&&!learner)return deny(req,res,slug);
    if(slug)res.set('X-Robots-Tag','noindex');
    let state=progress(learner?.academy);
    if(certificate && (!learner || state.next)) return res.redirect(res.locals.urlFor('/academy'));
    let feedback=null;
    let error='';
    if(req.method==='POST') {

      if(req.get('Sec-Fetch-Site')==='cross-site') return res.sendStatus(403);
      feedback=grade(lesson,req.body || {});
      if(!feedback) {
        res.status(400);
        error=fr?'Complétez chaque réponse et vérifiez les coordonnées du cadre.':'Answer every question and check your box coordinates.';
      } else if(learner) {
        try {
          if(!await store.saveLesson(learner._id,slug,feedback.score)) throw new Error('Not saved');
          learner=await verifiedProfile(req);
          if(!learner) throw new Error('No profile');
          state=progress(learner.academy);
        } catch {
          res.status(503);
          error=fr?'Enregistrement non confirmé. Réessayez dans quelques instants.':'Progress could not be confirmed. Please try again shortly.';
        }
      }
    }
    res.locals.academyJoin=res.locals.urlFor('/join-annotator-network?course='+(lesson?.id||'basics'));
    res.locals.academyLogin=res.locals.urlFor('/candidate-login?course='+(lesson?.id || 'start'));
    const title=certificate ? (fr?'Attestation de fin de parcours':'Course completion record') : lesson?.title || (fr?'Académie d’annotation':'Annotation Academy');
    return res.render('academy',{guide:require('../locales/guide')(fr)[slug],fr,lessons,lesson,learner,state,feedback,error,certificate,
      meta:{title,description:fr?'Apprenez à annoter des images, des textes et des sons avec huit leçons gratuites et un bilan corrigé.':'Learn to label images, text and audio with eight free lessons and a graded assessment.',noindex:certificate || req.method==='POST'}});
  } catch(e) {next(e);}
}
router.get(['/academy','/academy/:slug'],academy);
router.post('/academy/:slug',express.urlencoded({extended:false,limit:'12kb'}),academy);
module.exports=router;
