(() => {
  const form=document.querySelector('[data-lab]');
  if(!form)return;
  const L=(a,b)=>document.documentElement.lang.startsWith('fr')?a:b;
  const warning=form.querySelector('[data-warning]');
  const checks=[];
  for(const panel of form.querySelectorAll('[data-task]')){
    const find=s=>panel.querySelector(s), key=panel.dataset.task;
    const field=find('[type=hidden]'),output=find('output'),svg=find('svg'),video=find('video');
    let data=JSON.parse(field.value),frame=0;
    const buttons=[...panel.querySelectorAll('[data-frame]')];
    const cells=[...panel.querySelectorAll('.vl-mask button')];
    function draw(){
      field.value=JSON.stringify(data);
      warning.textContent='';
      const n=data.filter(x=>x!=null).length;
      output.textContent=video?n+' / 3':cells.length?n+L(' cases',' cells'):n+' / 20 points';
      if(cells.length){
        cells.forEach((b,i)=>b.setAttribute('aria-pressed',String(data.includes(i))));
        return;
      }
      const g=find('g');
      g.replaceChildren();
      if(video){
        buttons.forEach((b,i)=>{
          b.setAttribute('aria-pressed',String(frame===i));
          b.textContent=b.textContent.replace(/ ✓$/,'')+(data[i]?' ✓':'');
        });
      }else find('.vl-line').setAttribute('points',data.map(p=>p.join(',')).join(' '));
      for(const p of video?[data[frame]]:data){
        if(!p)continue;
        const c=document.createElementNS(svg.namespaceURI,'circle');
        for(const [k,v] of Object.entries({cx:p[0],cy:p[1],r:video?10:7,fill:video?'none':'white',stroke:'#063c33','stroke-width':4}))c.setAttribute(k,v);
        g.append(c);
      }
    }
    find('[data-clear]').onclick=()=>{data=[];draw()};
    if(cells.length){
      const grid=find('.vl-mask');
      let paint=null;
      function mark(b,value){
        const i=cells.indexOf(b);
        if(i<0||data.includes(i)===value)return;
        if(value)data.push(i);else data.splice(data.indexOf(i),1);
        draw();
      }
      grid.onpointerdown=e=>{
        if(e.button!==0||!cells.includes(e.target))return;
        grid.setPointerCapture(e.pointerId);
        paint=!data.includes(cells.indexOf(e.target));
        mark(e.target,paint);
      };
      grid.onpointermove=e=>{if(paint!==null)mark(document.elementFromPoint(e.clientX,e.clientY),paint)};
      grid.onlostpointercapture=()=>{paint=null};
      cells.forEach((b,i)=>b.onclick=e=>{if(!e.detail)mark(b,!data.includes(i))});
    }else{
      function place(p){
        if(video){
          if(frame<0||video.seeking||video.readyState<2||Math.abs(video.currentTime-frame*2.5)>.04){
            warning.textContent=L('Choisissez une image et attendez son chargement.','Choose a frame and wait for it to load.');return;
          }
          data[frame]=p;
        }else{
          if(data.length>=20||data.some(v=>String(v)===String(p)))return;
          data.push(p);
        }
        draw();
      }
      svg.onclick=e=>{
        const r=svg.getBoundingClientRect();
        place([Math.round(600*(e.clientX-r.left)/r.width),Math.round(400*(e.clientY-r.top)/r.height)]);
      };
      const inputs=[...panel.querySelectorAll('input[type=number]')];
      find('[data-add]').onclick=()=>{
        if(inputs.every(el=>el.value!==''&&el.reportValidity()))place(inputs.map(el=>el.valueAsNumber));
      };
      inputs.forEach(el=>el.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();find('[data-add]').click()}});
      if(video){
        function select(i){video.pause();frame=i;video.currentTime=i*2.5;draw()}
        buttons.forEach((b,i)=>b.onclick=()=>select(i));
        video.onended=()=>select(0);
        video.onerror=()=>warning.textContent=L('Vidéo indisponible. Rechargez la page.','Video unavailable. Reload the page.');
        find('[data-play]').onclick=async()=>{
          frame=-1;video.currentTime=0;draw();
          try{await video.play()}catch{select(0)}
        };
      }else find('[data-undo]').onclick=()=>{data.pop();draw()};
    }
    checks.push(()=>data.filter(v=>v!=null).length>=(cells.length?1:3)?null:panel);
    draw();
  }
  form.onsubmit=e=>{
    const missing=checks.map(check=>check()).find(Boolean);
    if(missing){
      e.preventDefault();
      missing.prepend(warning);
      warning.textContent=L('Terminez cette annotation avant l’envoi.','Complete this annotation before submitting.');
      missing.scrollIntoView({block:'center'});
    }
  };
})();
