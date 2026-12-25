(()=>{
  const room=document.querySelector('[data-room]');
  if(!room)return;
  const one=s=>room.querySelector(s),all=s=>[...room.querySelectorAll(s)];
  const fr=document.documentElement.lang.startsWith('fr'),L=(a,b)=>fr?a:b;
  const pages=all('[data-stage]'),steps=all('[data-explain]'),questions=all('.ac-quiz fieldset');
  const timeline=pages.flatMap(page=>{
    const parts=page.hasAttribute('data-demo')?steps:page.hasAttribute('data-assessment')?questions:[page];
    return parts.map((part,i)=>({page,part,i,stage:Number(page.dataset.stage)}));
  });
  const back=one('[data-back]'),next=one('[data-forward]'),meter=one('.room-meter'),form=one('.ac-quiz');
  const reviewed=!!one('.ac-result'),trial=room.dataset.mode==='trial';
  const storage='ww-class-v1-'+room.dataset.mode+'-'+location.pathname;
  const previewKey='ww-preview-v1-'+location.pathname;
  const quiz=timeline.findIndex(t=>t.stage===3);
  let current=0,furthest=0;
  if(room.dataset.start==='quiz'){
    current=quiz;
    furthest=reviewed?timeline.length-1:quiz;
  }else if(!trial){
    try{
      const finished=!!sessionStorage.getItem(previewKey);
      const pos=Number(sessionStorage.getItem(storage))||(finished?timeline.findIndex(t=>t.stage===2)+1:0);
      sessionStorage.removeItem(previewKey);
      if(Number.isInteger(pos)&&pos>0&&pos<=quiz)current=furthest=pos;
    }catch{}
  }
  const art=one('.room-art svg');
  let box;
  if(art&&room.dataset.course==='boxes'){
    box=document.createElementNS(art.namespaceURI,'rect');
    box.setAttribute('stroke-width','5');
    box.setAttribute('fill','none');
    art.append(box);
  }
  const go=(pos,focus=true)=>{
    if(pos<0||pos>=timeline.length)return;
    room.querySelectorAll('audio').forEach(a=>a.pause());
    current=pos;
    furthest=Math.max(pos,furthest);
    if(!trial)try{
      if(reviewed)sessionStorage.removeItem(storage);
      else sessionStorage.setItem(storage,String(Math.min(pos,quiz)));
    }catch{}
    const {page,part,i,stage}=timeline[pos];
    pages.forEach(el=>el.hidden=el!==page);
    [...questions,...steps].forEach(el=>el.hidden=el!==part);
    if(box&&stage===1){
      const rect=[[170,96,255,200],[35,22,540,350],[119,65,373,257]][i];
      ['x','y','width','height'].forEach((key,j)=>box.setAttribute(key,rect[j]));
      box.setAttribute('stroke',i===2?'#104828':'#b23522');
    }
    all('[data-jump]').forEach(b=>{
      const target=timeline.findIndex(t=>t.stage===Number(b.dataset.jump));
      b.disabled=target>furthest;
      b.setAttribute('aria-current',String(Number(b.dataset.jump)===stage));
      b.onclick=()=>go(target);
    });
    meter.hidden=false;
    const progress=meter.querySelector('progress');
    progress.max=timeline.length;progress.value=pos+1;
    meter.querySelector('span').textContent=(pos+1)+' / '+timeline.length;
    back.disabled=pos===0;
    next.hidden=pos===timeline.length-1;
    next.disabled=stage===2&&!page.querySelector('[aria-pressed=true]');
    next.textContent=(stage===0&&steps.length?L('Voir la démonstration','See walkthrough'):
      stage===1&&i===2?L('Passer à la pratique','Start practice'):
      stage===2&&trial?L('Accéder à la suite','Continue the course'):
      stage===3?L('Question suivante','Next question'):L('Continuer','Continue'))+' →';
    if(form){
      const actions=form.querySelector('.ac-actions');
      actions.hidden=pos!==timeline.length-1&&!reviewed;
      actions.querySelector('[type=submit]').hidden=pos!==timeline.length-1;
      if(one('#result'))one('#result').hidden=i!==0;
    }
    if(focus){
      const main=one('.room-main');
      main.tabIndex=-1;
      main.focus({preventScroll:true});
      main.scrollIntoView({block:'start'});
    }
  };
  all('[data-drill]').forEach(el=>{
    const note=el.querySelector('.ac-comment');
    const choices=[...el.querySelectorAll('[data-pick]')];
    choices.forEach(btn=>btn.onclick=()=>{
      const ok=btn.dataset.pick===el.dataset.drill;
      choices.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      note.hidden=false;note.classList.toggle('good',ok);
      note.querySelector('strong').textContent=ok?L('✓ Bonne décision','✓ Correct decision'):L('À revoir. Réponse attendue · ','Review this. Expected answer · ')+choices[Number(el.dataset.drill)].innerText.slice(1).trim();
      next.disabled=false;
      if(trial)try{sessionStorage.setItem(previewKey,'1')}catch{}
      if(trial)next.textContent=L('Continuer gratuitement','Continue for free')+' →';
    });
  });
  back.onclick=()=>go(current-1);
  next.onclick=()=>{
    const {part,stage}=timeline[current];
    if(form&&stage===3){
      for(const el of part.querySelectorAll('input'))if(!el.reportValidity())return;
    }
    go(current+1);
  };
  if(form){
    form.addEventListener('keydown',e=>{
      if(e.key==='Enter'&&e.target.matches('input')&&!next.hidden){e.preventDefault();next.click()}
    });
    form.addEventListener('invalid',e=>{
      const pos=timeline.findIndex(t=>t.part.contains(e.target));
      if(pos!==-1&&pos!==current)go(pos);
    },true);
  }
  go(current,false);
  one('.room-nav').hidden=false;
  room.classList.add('ready');
})();
