// Keep scoring keys on the server. Each exercise has its own project rules.
const ids = ['basics','image','boxes','text','audio','evaluation','privacy','review','final'];
function entryCourse(value) {
  return ids.includes(value)||['labs','test-image','test-text','test-audio'].includes(value)?value:'basics';
}
const size = id => id === 'final' ? 5 : 3;
function progress(academy = {}) {
  const passed = ids.filter(id => academy[id]?.best === size(id));
  return {passed, next:ids.find(id=>!passed.includes(id)), ready:ids.slice(0,-1).every(id=>passed.includes(id))};
}
function record(academy, id, score) {
  if (!ids.includes(id) || !Number.isInteger(score) || score < 0 || score > size(id)) return false;
  const old = academy[id];
  academy[id] = { best:Math.max(score,old?.best || 0), attempts:(old?.attempts || 0)+1, updatedAt:new Date(),
    completedAt:old?.completedAt || (score === size(id) ? new Date() : null) };
  return true;
}
function normalize(s) {
  return s.normalize('NFC').trim().toLowerCase().replace(/[.,!?;:«»“”"]/gu,'').replace(/[’']/g,"'").replace(/\s+/g,' ');
}
function grade(lesson,body) {
  const results=[];
  for(const [i,q] of lesson.questions.entries()) {
    if(q.kind==='box') {
      const coords=['left','top','right','bottom'].map(name=>body[name]);
      if(!coords.every(v=>typeof v==='string' && /^\d{1,3}$/.test(v))) return null;
      const [x,y,r,b]=coords.map(Number);
      if(x>=r || y>=b || r>600 || b>400) return null;
      const [l,t,u,v]=q.key;
      const overlap=Math.max(0,Math.min(r,u)-Math.max(x,l))*Math.max(0,Math.min(b,v)-Math.max(y,t));
      const ratio=overlap/((r-x)*(b-y)+(u-l)*(v-t)-overlap);
      results.push({correct:ratio>=0.8,ratio:Math.floor(ratio*100),coords:[x,y,r,b]});
    } else {
      const value=body['q'+i];
      if(typeof value!=='string' || !value.trim() || value.length>240) return null;
      if(q.options && !q.options.some((_,n)=>String(n)===value)) return null;
      results.push({correct:q.options ? Number(value)===q.key : normalize(value)===normalize(q.key),value});
    }
  }
  return {results,score:results.filter(r=>r.correct).length};
}
module.exports={ids,size,progress,record,grade};

module.exports.entryCourse=entryCourse;
