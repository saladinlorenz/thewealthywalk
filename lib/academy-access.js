const {candidateAccountId}=require('./candidate-session');
const store=require('./application-store');
const {entryCourse}=require('./academy');

async function verifiedProfile(req) {
  const id=candidateAccountId(req);
  if(!id||!store.databaseReady())return null;
  const account=await store.getApplicantAccountById(id);
  if(!account?.verifiedAt)return null;
  return (await store.getApplicantBundle(account.applicantId))?.applicant||null;
}

function deny(req,res,course) {
  const path='/candidate-login?course='+entryCourse(course);
  return res.redirect(req.method==='POST'?303:302,res.locals.urlFor(path));
}

function membersOnly(target){
  return async (req,res,next)=>{
    try{
      res.set({'Cache-Control':'private, no-store','X-Robots-Tag':'noindex'});
      const learner=await verifiedProfile(req);
      if(!learner)return deny(req,res,typeof target==='function'?target(req):target);
      res.locals.learner=learner;
      next();
    }catch(error){next(error)}
  };
}
module.exports={verifiedProfile,deny,membersOnly};
