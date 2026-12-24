
// Advanced visual annotation. These scores never count towards the beginner record.
const labs=['polygon','mask','tracking','cvat','studio','exam'];
const threshold=id=>['cvat','studio'].includes(id)?100:80;
const references={
  tracking:[[100,253],[300,146],[500,253]],
  examTracking:[[490,251],[300,108],[110,251]],
  polygon:[[90,150],[316,150],[316,83],[518,200],[316,317],[316,250],[90,250]],
  exam:[[97,177],[300,54],[503,177],[460,177],[460,328],[140,328],[140,177]],
  mask:['............','.....##.....','....####....','...######...','..###..###..','.####..####.','............','............'],
  examMask:['............','....####....','...######...','..##....##..','..##....##..','...######...','....####....','............']
};
function inside(x,y,points){
  let hit=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const [a,b]=points[i],[c,d]=points[j];
    if((b>y)!==(d>y) && x<(c-a)*(y-b)/(d-b)+a) hit=!hit;
  }
  return hit;
}
function simple(points){
  const side=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  for(let i=0;i<points.length;i++){
    const a=points[i],b=points[(i+1)%points.length];
    for(let j=i+2;j<points.length;j++){
      if(i===0 && j===points.length-1) continue;
      const c=points[j],d=points[(j+1)%points.length];
      if(Math.max(a[0],b[0])<Math.min(c[0],d[0]) || Math.max(c[0],d[0])<Math.min(a[0],b[0]) ||
         Math.max(a[1],b[1])<Math.min(c[1],d[1]) || Math.max(c[1],d[1])<Math.min(a[1],b[1])) continue;
      if(side(a,b,c)*side(a,b,d)<=0 && side(c,d,a)*side(c,d,b)<=0) return false;
    }
  }
  return points.some((p,i)=>side(points[(i+1)%points.length],points[(i+2)%points.length],p)!==0);
}
function gradeLab(id,body) {
  if(!labs.includes(id)) return null;
  const exam=id==='exam', scores={}, work={};
  const points=(v,min,max)=>Array.isArray(v) && v.length>=min && v.length<=max &&
    v.every(p=>Array.isArray(p)&&p.length===2&&p.every((n,i)=>Number.isInteger(n)&&n>=0&&n<=(i?400:600)));
  function read(name) {
    if(typeof body[name]!=='string'||body[name].length>1200) return null;
    try{return JSON.parse(body[name]);}catch{return null;}
  }
  if(id==='polygon'||exam){
    const poly=read('polygon');
    if(!points(poly,3,20) || new Set(poly.map(String)).size!==poly.length || !simple(poly)) return null;
    const ref=exam?references.exam:references.polygon;
    let intersection=0,union=0;
    for(let x=2;x<600;x+=4)for(let y=2;y<400;y+=4){
      const a=inside(x,y,poly),b=inside(x,y,ref);
      if(a||b) union++;
      if(a&&b) intersection++;
    }
    scores.polygon=Math.floor(100*intersection/union);
    work.polygon=poly;
  }
  if(id==='mask'||exam){
    const cells=read('mask');
    if(!Array.isArray(cells)||!cells.length||cells.length>96||new Set(cells).size!==cells.length||
       !cells.every(n=>Number.isInteger(n)&&n>=0&&n<96)) return null;
    const ref=(exam?references.examMask:references.mask).join('');
    const hit=cells.filter(n=>ref[n]==='#').length;
    scores.mask=Math.floor(100*hit/(cells.length+ref.split('#').length-1-hit));
    work.mask=cells;
  }
  if(id==='tracking'||exam){
    const track=read('tracking');
    if(!points(track,3,3)) return null;
    const target=exam?references.examTracking:references.tracking;
    work.tracking=track;
    scores.tracking=Math.min(...track.map(([x,y],i)=>Math.max(0,100-Math.round(Math.hypot(x-target[i][0],y-target[i][1])))));
  }
  if(id==='cvat'||id==='studio'){
    const key=id==='cvat'?['1','0','2']:['2','1','0'];
    if(!key.every((_,i)=>['0','1','2'].includes(body['q'+i]))) return null;
    work.choices=key.map((_,i)=>body['q'+i]);
    scores[id]=Math.round(100*key.filter((v,i)=>v===work.choices[i]).length/3);
    work.correct=key.map((v,i)=>v===work.choices[i]);
  }
  return {score:Math.min(...Object.values(scores)),scores,work};
}
module.exports.labs=labs;
module.exports.references=references;
module.exports.threshold=threshold;
module.exports.gradeLab=gradeLab;

function eligible(state={}) {
  return labs.slice(0,-1).every(id=>(state[id]?.best??-1)>=threshold(id));
}
function update(applicant,action) {
  const state=applicant.labs ||= {};
  if(action.kind==='review'){
    if(state.exam?.status!=='pending'||action.attempt!==state.exam.attempt||!['approved','retry'].includes(action.decision)) return false;
    Object.assign(state.exam,{status:action.decision,note:action.note,author:action.author,reviewedAt:new Date()});
  } else if(action.kind==='submit'){
    const {id,result}=action;
    if(!labs.includes(id) || !Number.isInteger(result?.score) || result.score<0 || result.score>100) return false;
    if(id==='exam'){
      if(!eligible(state) || ['pending','approved'].includes(state.exam?.status)) return false;
      state.exam={...result,status:'pending',attempt:require('node:crypto').randomUUID(),submittedAt:new Date()};
    } else {
      state[id]={best:Math.max(state[id]?.best||0,result.score),updatedAt:new Date()};
    }
  } else return false;
  state.version=(state.version||0)+1;
  return true;
}
Object.assign(module.exports,{eligible,update});
