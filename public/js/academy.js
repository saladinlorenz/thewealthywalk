(() => {
  document.querySelector('[data-print]')?.addEventListener('click',()=>window.print());
  const art=document.querySelector('.ac-draw svg');
  if (!art) return;
  const frame=art.querySelector('[data-frame]');
  const origin=art.querySelector('[data-origin]');
  const coords=[...document.querySelectorAll('.ac-coordinates input')];
  const reset=document.querySelector('[data-reset]');
  const status=document.querySelector('[data-draw-status]');
  const fr=document.documentElement.lang==='fr';
  let first=null, active=null, moved=false;
  function point(e) {
    const rect=art.getBoundingClientRect();
    return [Math.round(600*(e.clientX-rect.left)/rect.width), Math.round(400*(e.clientY-rect.top)/rect.height)]
      .map((v,i)=>Math.max(0,Math.min(i?400:600,v)));
  }
  function update(values) {
    const [x,y,r,b]=values;
    const valid=x<r && y<b;
    coords[2].setCustomValidity(valid?'':fr?'Vérifiez les deux coins.':'Check both corners.');
    frame.setAttribute('x',x);
    frame.setAttribute('y',y);
    frame.setAttribute('width',Math.max(r-x,0));
    frame.setAttribute('height',Math.max(b-y,0));
    origin.setAttribute('cx',x);
    origin.setAttribute('cy',y);
  }
  function draw(a,b) {
    const values=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
    coords.forEach((el,i)=>el.value=values[i]);
    update(values);
  }
  function finish() {
    first=null; active=null; moved=false;
    status.textContent='';
  }
  coords.forEach(el=>el.addEventListener('input',()=>{finish();update(coords.map(el=>Number(el.value)));}));
  reset.hidden=false;
  reset.addEventListener('click',()=>{finish();draw([45,45],[554,360]);});
  art.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0) return;
    art.setPointerCapture(e.pointerId);
    active=e.pointerId;
    moved=Boolean(first);
    first ||= point(e);
    draw(first,point(e));
  });
  art.addEventListener('pointermove',e=>{
    if(active!==e.pointerId || !first) return;
    const p=point(e);
    if(Math.hypot(p[0]-first[0],p[1]-first[1])>10) moved=true;
    if(moved) draw(first,p);
  });
  art.addEventListener('pointerup',e=>{
    if(active!==e.pointerId) return;
    active=null;
    if(moved) {draw(first,point(e));finish();}
    else status.textContent=fr?'Touchez le coin opposé.':'Tap the opposite corner.';
  });
  art.addEventListener('pointercancel',finish);
})();
