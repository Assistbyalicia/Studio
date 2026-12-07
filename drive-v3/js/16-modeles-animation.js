/* =========================================================================
   ANIMATION — une courte vidéo par slide, avec des éléments qui bougent.
   Principe : on photographie la slide en DEUX couches (le fond seul, puis le
   contenu seul sur transparent), on les redessine dans un canvas en donnant à
   chacune son mouvement, et on enregistre le canvas. Pas de dépendance en plus.
   ========================================================================= */
const ANIM_PRESETS=['none','elements','duo','zoom','monte','respire','balaye'];
function animOf(d){return (d&&ANIM_PRESETS.indexOf(d.anim)>=0)?d.anim:'none';}

function _bgHost(node,d){
  if(!d.bg||!node.querySelector) return false;
  const im=node.querySelector('img');
  return !!(im&&im.getAttribute('src')===d.bg);
}
async function captureLayers(i){
  const d=SLIDES[i], slide=document.getElementById('sl'+i), F=FORMATS[CONFIG.format||'4:5'];
  await document.fonts.ready;
  const kids=Array.prototype.slice.call(slide.children);
  const prevVis=kids.map(k=>k.style.visibility);
  const isBgPart=k=>((k.dataset&&k.dataset.scrim==='1')||_bgHost(k,d));
  const shot=()=>html2canvas(slide,{scale:3,width:F.dw,height:F.dh,backgroundColor:null,useCORS:true,allowTaint:true,logging:false});
  kids.forEach(k=>{k.style.visibility=isBgPart(k)?'':'hidden';});
  const fond=await shot();
  kids.forEach((k,n)=>{k.style.visibility=prevVis[n];});
  const pb=slide.style.background, pbi=slide.style.backgroundImage;
  slide.style.background='transparent'; slide.style.backgroundImage='none';
  kids.forEach(k=>{if(isBgPart(k)) k.style.visibility='hidden';});
  const contenu=await shot();
  kids.forEach((k,n)=>{k.style.visibility=prevVis[n];});
  slide.style.background=pb; slide.style.backgroundImage=pbi;
  return {fond:fond,contenu:contenu};
}

function drawAnim(ctx,W,H,L,preset,t){
  ctx.clearRect(0,0,W,H);
  let fs=1, cs=1, dy=0, al=1;
  if(preset==='duo'||preset==='zoom') fs=1+0.08*t;
  if(preset==='duo'||preset==='monte'){
    const pr=Math.min(t/0.3,1), e=1-Math.pow(1-pr,3);
    dy=(1-e)*H*0.045; al=e;
  }
  if(preset==='respire') cs=1+0.015*Math.sin(t*Math.PI*2);
  const fw=W*fs, fh=H*fs;
  ctx.drawImage(L.fond,(W-fw)/2,(H-fh)/2,fw,fh);
  ctx.save(); ctx.globalAlpha=al;
  const cw=W*cs, ch=H*cs;
  ctx.drawImage(L.contenu,(W-cw)/2,(H-ch)/2+dy,cw,ch);
  ctx.restore();
  if(preset==='balaye'){
    const x=(t*1.6-0.3)*W;
    const g=ctx.createLinearGradient(x-W*0.25,0,x+W*0.25,H);
    g.addColorStop(0,'rgba(255,255,255,0)');
    g.addColorStop(0.5,'rgba(255,255,255,0.20)');
    g.addColorStop(1,'rgba(255,255,255,0)');
    ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.fillStyle=g; ctx.fillRect(0,0,W,H); ctx.restore();
  }
}

/* Les blocs de texte de la slide, dans l'ordre de lecture. On ne garde que les
   plus externes : un bloc imbriqué dans un autre bougerait deux fois. */
function slideParts(slide){
  const all=Array.prototype.slice.call(slide.querySelectorAll('[data-path]'));
  const outer=all.filter(e=>!all.some(o=>o!==e&&o.contains(e)));
  /* On remonte au bloc entier : une puce numérotée doit arriver avec son texte,
     pas avant lui. On s'arrête dès que le parent contient un autre bloc. */
  const lift=e=>{
    let n=e;
    while(n.parentElement && n.parentElement!==slide
          && !n.parentElement.classList.contains('slide')
          && n.parentElement.querySelectorAll('[data-path]').length===1){
      n=n.parentElement;
    }
    return n;
  };
  const out=[];
  outer.forEach(e=>{const n=lift(e); if(out.indexOf(n)<0) out.push(n);});
  return out;
}

/* Photographie la slide en N+2 couches : le fond, le décor (pied de page,
   pagination, plaques), puis chaque bloc de texte seul sur transparent. */
async function captureParts(i){
  const d=SLIDES[i], slide=document.getElementById('sl'+i), F=FORMATS[CONFIG.format||'4:5'];
  await document.fonts.ready;
  const parts=slideParts(slide);
  const kids=Array.prototype.slice.call(slide.children);
  const isBgPart=k=>((k.dataset&&k.dataset.scrim==='1')||_bgHost(k,d));
  const shot=()=>html2canvas(slide,{scale:3,width:F.dw,height:F.dh,backgroundColor:null,useCORS:true,allowTaint:true,logging:false});
  const prevK=kids.map(k=>k.style.visibility), prevP=parts.map(e=>e.style.visibility);
  const restoreVis=()=>{kids.forEach((k,n)=>{k.style.visibility=prevK[n];});parts.forEach((e,n)=>{e.style.visibility=prevP[n];});};
  kids.forEach(k=>{k.style.visibility=isBgPart(k)?'':'hidden';});
  const fond=await shot();
  restoreVis();
  const pb=slide.style.background, pbi=slide.style.backgroundImage;
  slide.style.background='transparent'; slide.style.backgroundImage='none';
  kids.forEach(k=>{if(isBgPart(k)) k.style.visibility='hidden';});
  parts.forEach(e=>{e.style.visibility='hidden';});
  const reste=await shot();
  const layers=[];
  for(let k=0;k<parts.length;k++){
    parts.forEach(o=>{o.style.visibility='hidden';});
    parts[k].style.visibility='visible';
    layers.push(await shot());
  }
  restoreVis();
  slide.style.background=pb; slide.style.backgroundImage=pbi;
  return {fond:fond,reste:reste,layers:layers};
}

/* Chaque bloc entre à son tour, puis flotte légèrement : la slide reste vivante
   pendant toute la durée au lieu de se figer après une seconde. */
function drawParts(ctx,W,H,P,t){
  ctx.clearRect(0,0,W,H);
  const fs=1+0.055*t, fw=W*fs, fh=H*fs;
  ctx.drawImage(P.fond,(W-fw)/2,(H-fh)/2,fw,fh);
  ctx.save(); ctx.globalAlpha=Math.min(t/0.14,1); ctx.drawImage(P.reste,0,0,W,H); ctx.restore();
  const n=P.layers.length, step=(n>1)?Math.min(0.11,0.55/(n-1)):0, span=0.30;
  for(let k=0;k<n;k++){
    const start=0.06+k*step;
    const p=Math.max(0,Math.min((t-start)/span,1));
    if(p<=0) continue;
    const e=1-Math.pow(1-p,3);
    const float=Math.sin(t*Math.PI*2+k*0.9)*H*0.0035*e;
    const dy=(1-e)*H*0.055+float;
    const sc=1+(1-e)*0.018;
    const cw=W*sc, ch=H*sc;
    ctx.save(); ctx.globalAlpha=e;
    ctx.drawImage(P.layers[k],(W-cw)/2,(H-ch)/2+dy,cw,ch);
    ctx.restore();
  }
}

async function recordSlide(i,preset,dur){
  const F=FORMATS[CONFIG.format||'4:5'], W=F.w, H=F.h;
  const parMorceaux=(preset==='elements');
  const L=parMorceaux ? await captureParts(i) : await captureLayers(i);
  const cv=document.createElement('canvas'); cv.width=W; cv.height=H;
  const ctx=cv.getContext('2d');
  const types=['video/mp4;codecs=avc1.640028','video/mp4','video/webm;codecs=vp9','video/webm'];
  let mime=''; for(let k=0;k<types.length;k++){ if(MediaRecorder.isTypeSupported(types[k])){mime=types[k];break;} }
  const ext=(mime.indexOf('mp4')>=0)?'mp4':'webm';
  const stream=cv.captureStream(30);
  const rec=new MediaRecorder(stream, mime?{mimeType:mime,videoBitsPerSecond:9000000}:undefined);
  const chunks=[]; rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
  const stopped=new Promise(r=>{rec.onstop=r;});
  const peindre=(tt)=>{ if(parMorceaux) drawParts(ctx,W,H,L,tt); else drawAnim(ctx,W,H,L,preset,tt); };
  peindre(0);
  const t0=performance.now(); let raf;
  (function loopAnim(){
    const t=Math.min((performance.now()-t0)/(dur*1000),1);
    peindre(t);
    raf=requestAnimationFrame(loopAnim);
  })();
  rec.start();
  await new Promise(r=>setTimeout(r,dur*1000+150));
  rec.stop(); cancelAnimationFrame(raf); await stopped;
  return {blob:new Blob(chunks,{type:mime||'video/webm'}),ext:ext};
}


/* Aperçu de l'animation sur la slide elle-même : même moteur que l'export,
   mais on peint dans un canvas posé sur la slide au lieu d'enregistrer.
   Tourne en boucle jusqu'au second clic. */
let _apercuArret=null;
async function jouerApercu(i,preset,dur){
  const F=FORMATS[CONFIG.format||'4:5'], W=F.w, H=F.h;
  const slide=document.getElementById('sl'+i);
  if(!slide) return;
  const parMorceaux=(preset==='elements');
  const L=parMorceaux ? await captureParts(i) : await captureLayers(i);
  const cv=document.createElement('canvas');
  cv.width=W; cv.height=H;
  cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:60;border-radius:inherit;pointer-events:none;';
  const ctx=cv.getContext('2d');
  if(getComputedStyle(slide).position==='static') slide.style.position='relative';
  slide.appendChild(cv);
  const t0=performance.now(); let raf;
  (function boucle(){
    const t=((performance.now()-t0)/(dur*1000))%1;
    if(parMorceaux) drawParts(ctx,W,H,L,t); else drawAnim(ctx,W,H,L,preset,t);
    raf=requestAnimationFrame(boucle);
  })();
  _apercuArret=()=>{ cancelAnimationFrame(raf); cv.remove(); _apercuArret=null; };
}

/* Lecture automatique : dès qu'une slide animée s'affiche, l'aperçu part tout seul.
   Il s'arrête à la première interaction avec la slide, pour ne pas gêner l'édition. */
let _autoMinuteur=null;
function arreterApercu(){
  if(_apercuArret) _apercuArret();
  const b=document.getElementById('apercuAnim');
  if(b) b.textContent="\u25B6 Voir l'animation ici";
}
function planifierApercu(){
  clearTimeout(_autoMinuteur);
  arreterApercu();
  const auto=document.getElementById('animAuto');
  if(!auto||!auto.checked) return;
  const d=SLIDES[cur]; if(!d) return;
  const preset=animOf(d); if(preset==='none') return;
  _autoMinuteur=setTimeout(async()=>{
    try{
      await jouerApercu(cur,preset,+animDurEl.value||4);
      const b=document.getElementById('apercuAnim'); if(b) b.textContent='\u25A0 Arrêter';
    }catch(e){}
  }, 450);
}
/* On se branche sur la reconstruction des slides, sans toucher à son code. */
(function(){
  const _bs=buildSlides;
  buildSlides=function(){ const r=_bs.apply(this,arguments); planifierApercu(); return r; };
})();
/* Miniatures de navigation */

function renderSlideMenu(){
  var g=document.getElementById('slideMenuGrid'); if(!g) return;
  g.innerHTML='';
  var F=FORMATS[CONFIG.format||'4:5'], sc=150/F.dw;
  var els=document.querySelectorAll('#stage .slide');
  SLIDES.forEach(function(sl,i){
    var card=document.createElement('div');
    card.draggable=true; card.dataset.si=String(i);
    card.dataset.label=((i+1)+' '+(NAMES[sl.type]||sl.type)+' '+(sl.variant||'')).toLowerCase();
    card.style.cssText='border:2px solid '+(i===cur?'var(--ui)':'rgba(0,0,0,.12)')+';border-radius:8px;padding:4px;cursor:grab;background:#fff;';
    var wrap=document.createElement('div');
    wrap.style.cssText='position:relative;width:150px;height:'+Math.round(F.dh*sc)+'px;overflow:hidden;border-radius:4px;pointer-events:none;';
    if(els[i]){var clone=els[i].cloneNode(true);clone.querySelectorAll('[data-html2canvas-ignore]').forEach(function(e){e.remove();});
      clone.style.cssText='transform:scale('+sc+');transform-origin:top left;width:'+F.dw+'px;height:'+F.dh+'px;position:absolute;top:0;left:0;';wrap.appendChild(clone);}
    card.appendChild(wrap);
    var cap=document.createElement('div');
    cap.style.cssText='font-size:11px;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
    cap.textContent=(i+1)+' · '+(NAMES[sl.type]||sl.type);
    card.appendChild(cap);
    card.addEventListener('dragstart',function(e){e.dataTransfer.setData('text/plain',String(i));});
    card.addEventListener('dragover',function(e){e.preventDefault();});
    card.addEventListener('drop',function(e){e.preventDefault();var from=parseInt(e.dataTransfer.getData('text/plain'),10),to=i;if(isNaN(from)||from===to)return;
      var cs=SLIDES[cur];var x=SLIDES.splice(from,1)[0];SLIDES.splice(to,0,x);cur=SLIDES.indexOf(cs);
      buildSlides();go(cur);save();renderSlideMenu();});
    card.addEventListener('click',function(){go(i);document.getElementById('slideMenu').hidden=true;});
    g.appendChild(card);
  });
  filterSlideMenu();
}
function filterSlideMenu(){
  var q=(document.getElementById('slideMenuQ').value||'').trim().toLowerCase();
  document.querySelectorAll('#slideMenuGrid [data-si]').forEach(function(c){c.style.display=!q||c.dataset.label.indexOf(q)>=0?'':'none';});
}
document.getElementById('slideMenuBtn').addEventListener('click',function(){renderSlideMenu();document.getElementById('slideMenu').hidden=false;});
document.getElementById('slideMenuClose').addEventListener('click',function(){document.getElementById('slideMenu').hidden=true;});
document.getElementById('slideMenuQ').addEventListener('input',filterSlideMenu);
document.getElementById('slideMenu').addEventListener('click',function(e){if(e.target===this)this.hidden=true;});
function fitWrap(){const w=document.querySelector('.wrapper'); if(!w) return; document.body.style.zoom=''; const need=w.scrollWidth+32; const z=Math.min(1,innerWidth/need); document.body.style.zoom=z<1?String(z):'';}
window.addEventListener('resize',fitWrap);

var LIB=[];try{LIB=JSON.parse(localStorage.getItem('iac_photos_v3')||'[]')||[];}catch(e){LIB=[];}
function saveLibPhotos(){try{localStorage.setItem('iac_photos_v3',JSON.stringify(LIB));}catch(e){console.warn('Bibliothèque pleine',e);}}
function compressImg(f){return new Promise(function(res){const r=new FileReader();r.onload=function(){const im=new Image();im.onload=function(){const m=1000,k=Math.min(1,m/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',0.85));};im.src=r.result;};r.readAsDataURL(f);});}
function renderLib(){const g=document.getElementById('phLib');if(!g) return;g.innerHTML='';LIB.forEach(function(src,i){const w=document.createElement('div');w.style.cssText='position:relative;border:2px solid #333;border-radius:8px;overflow:hidden;cursor:pointer;background:#111;';const im=document.createElement('img');im.src=src;im.style.cssText='width:100%;height:100px;object-fit:cover;display:block;';w.appendChild(im);const x=document.createElement('button');x.textContent='×';x.title='Supprimer';x.style.cssText='position:absolute;top:2px;right:2px;background:#000a;color:#fff;border:0;border-radius:4px;cursor:pointer;padding:0 6px;';x.addEventListener('click',function(e){e.stopPropagation();LIB.splice(i,1);saveLibPhotos();renderLib();});w.addEventListener('click',function(){const d=SLIDES[cur];if(!d) return;if(d.video){try{URL.revokeObjectURL(d.video);}catch(_){}delete d.video;}d.bg=src;buildSlides();save();});w.appendChild(x);g.appendChild(w);});}
function renderCh(){const box=document.getElementById('chPrev');if(!box) return;const cs=getComputedStyle(document.getElementById('stage')||document.body);const names=['--c-fond','--c-ink','--c-acc','--c-acc2','--c-doux'];box.innerHTML='';names.forEach(function(n){const v=cs.getPropertyValue(n).trim();if(!v) return;const c=document.createElement('div');c.style.cssText='background:#111;border:1px solid #333;border-radius:8px;padding:6px;font-size:11px;color:#ccc;';c.innerHTML='<div style="height:48px;border-radius:6px;background:'+v+';border:1px solid #333;"></div><div style="margin-top:4px;">'+n+'<br>'+v+'</div>';box.appendChild(c);});const f=document.getElementById('chFonts');if(f){const t=cs.getPropertyValue('--f-txt').trim()||'Montserrat';const h=cs.getPropertyValue('--f-titre').trim()||'League Spartan';f.innerHTML='<div style="font-family:'+h+';font-weight:700;font-size:22px;color:#CAFF00;">Titre · '+h+'</div><div style="font-family:'+t+';font-size:14px;color:#ddd;margin-top:4px;">Corps · '+t+'</div>';}}
(function(){const a=document.getElementById('phAdd');if(!a) return;a.addEventListener('change',async function(e){for(const f of Array.from(e.target.files)){if(!/^image\//.test(f.type)) continue;LIB.push(await compressImg(f));}saveLibPhotos();renderLib();e.target.value='';});})();
renderLib();renderCh();
function buildThumbs(){
  var strip=document.getElementById('slide-thumbs'); if(!strip) return;
  strip.innerHTML='';
  var F=FORMATS[CONFIG.format||'4:5'];
  var scale=52/F.dw, tw=Math.round(F.dw*scale), th=Math.round(F.dh*scale);
  document.querySelectorAll('#stage .slide').forEach(function(el,i){
    var wrap=document.createElement('div');
    wrap.dataset.ti=String(i);
    wrap.style.cssText='position:relative;width:'+tw+'px;height:'+th+'px;overflow:hidden;cursor:pointer;border-radius:3px;border:2px solid '+(i===cur?'var(--ui)':'rgba(0,0,0,0.12)')+';flex-shrink:0;';
    var clone=el.cloneNode(true);
    clone.querySelectorAll('[data-html2canvas-ignore]').forEach(function(e){e.remove();});
    clone.style.cssText='transform:scale('+scale+');transform-origin:top left;width:'+F.dw+'px;height:'+F.dh+'px;pointer-events:none;position:absolute;top:0;left:0;';
    wrap.appendChild(clone);
    var lbl=document.createElement('div');
    lbl.textContent=String(i+1);
    lbl.style.cssText='position:absolute;bottom:2px;right:3px;font-size:8px;font-weight:700;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,0.8);pointer-events:none;';
    wrap.appendChild(lbl);
    wrap.addEventListener('click',function(){go(i);});
    strip.appendChild(wrap);
  });
}
(function(){var _bs2=buildSlides; buildSlides=function(){var r=_bs2.apply(this,arguments); buildThumbs(); return r;};})();
(function(){var _go=go; go=function(n){_go(n);
  var strip=document.getElementById('slide-thumbs'); if(!strip) return;
  strip.querySelectorAll('[data-ti]').forEach(function(w){w.style.borderColor=+w.dataset.ti===n?'var(--ui)':'rgba(0,0,0,0.12)';});
  var aw=strip.querySelector('[data-ti="'+n+'"]'); if(aw) aw.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});
  if(typeof animDurEl!=='undefined'&&animDurEl){animDurEl.value=SLIDES[n]&&SLIDES[n].dur?SLIDES[n].dur:4; animDurVal.textContent=animDurEl.value+' s';}
};})();
/* La moindre interaction avec la zone des slides coupe l'aperçu. */
['pointerdown','keydown'].forEach(ev=>{
  document.addEventListener(ev,e=>{
    if(!_apercuArret) return;
    const z=document.getElementById('stage');
    if(z && (z.contains(e.target)||e.target===z)) arreterApercu();
  }, true);
});
document.addEventListener('change',e=>{ if(e.target&&e.target.id==='animAuto') planifierApercu(); });

document.getElementById('apercuAnim').onclick=async()=>{
  const btn=document.getElementById('apercuAnim');
  if(_apercuArret){ _apercuArret(); btn.textContent="Voir l'animation ici"; return; }
  const preset=animOf(SLIDES[cur]);
  if(preset==='none'){ animConfirm.textContent='Choisis une animation au-dessus.'; return; }
  btn.disabled=true; btn.textContent='Préparation…'; animConfirm.textContent='';
  try{
    await jouerApercu(cur,preset,+animDurEl.value||4);
    btn.textContent='■ Arrêter';
  }catch(e){ animConfirm.textContent='Erreur : '+e.message; btn.textContent="Voir l'animation ici"; }
  btn.disabled=false;
};

const animSel=document.getElementById('animPreset');
const animDurEl=document.getElementById('animDur');
const animDurVal=document.getElementById('animDurVal');
const animConfirm=document.getElementById('animConfirm');
animDurEl.oninput=()=>{animDurVal.textContent=animDurEl.value+' s'; if(SLIDES[cur]) SLIDES[cur].dur=+animDurEl.value; save();};
const flecheSel=document.getElementById('flecheSel');
flecheSel.onchange=()=>{ if(flecheSel.value) SLIDES[cur].fleche=flecheSel.value; else delete SLIDES[cur].fleche; buildSlides(); save(); };
document.getElementById('filigraneFile').onchange=e=>{
  const f=e.target.files[0]; if(!f) return;
  const r=new FileReader();
  r.onload=()=>{ CONFIG.filigrane=r.result; buildSlides(); save(); };
  r.readAsDataURL(f);
};
document.getElementById('filigraneOp').oninput=e=>{ CONFIG.filigraneOpacite=(+e.target.value)/100; buildSlides(); save(); };
document.getElementById('filigraneOff').onclick=()=>{ delete CONFIG.filigrane; buildSlides(); save(); };
animSel.onchange=()=>{SLIDES[cur].anim=animSel.value;save();};

const _refreshControlsBase=refreshControls;
refreshControls=function(){
  _refreshControlsBase.apply(this,arguments);
  try{ animSel.value=animOf(SLIDES[cur]); }catch(e){}
  try{ flecheSel.value=SLIDES[cur].fleche||''; }catch(e){}
};

function _dl(blob,name){
  const a=document.createElement('a'); a.download=name; a.href=URL.createObjectURL(blob); a.click();
  setTimeout(()=>{try{URL.revokeObjectURL(a.href);}catch(_){}} ,4000);
}

document.getElementById('dlAnim').onclick=async()=>{
  if(!window.MediaRecorder){animConfirm.textContent='Ton navigateur ne sait pas enregistrer de vidéo.';return;}
  const btn=document.getElementById('dlAnim'); btn.disabled=true; const lb=btn.textContent;
  btn.textContent='Enregistrement…'; animConfirm.textContent='';
  try{
    const dur=+animDurEl.value||4;
    const r=await recordSlide(cur,animOf(SLIDES[cur]),dur);
    _dl(r.blob,'carrousel-anime-'+String(cur+1).padStart(2,'0')+'.'+r.ext);
    animConfirm.textContent='Slide '+(cur+1)+' en '+r.ext.toUpperCase()+' ('+dur+'s)';
  }catch(e){animConfirm.textContent='Erreur : '+e.message;}
  btn.disabled=false; btn.textContent=lb;
};

document.getElementById('dlAnimAll').onclick=async()=>{
  if(!window.MediaRecorder){animConfirm.textContent='Ton navigateur ne sait pas enregistrer de vidéo.';return;}
  const btn=document.getElementById('dlAnimAll'); btn.disabled=true; const lb=btn.textContent;
  const back=cur, dur=+animDurEl.value||4;
  try{
    for(let i=0;i<SLIDES.length;i++){
      cur=i; buildSlides();
      await new Promise(r=>setTimeout(r,180));
      btn.textContent='Slide '+(i+1)+' / '+SLIDES.length+'…';
      const r=await recordSlide(i,animOf(SLIDES[i]),dur);
      _dl(r.blob,'carrousel-anime-'+String(i+1).padStart(2,'0')+'.'+r.ext);
      await new Promise(r2=>setTimeout(r2,700));
    }
    animConfirm.textContent=''+SLIDES.length+' vidéos de '+dur+'s';
  }catch(e){animConfirm.textContent='Erreur : '+e.message;}
  cur=back; buildSlides();
  btn.disabled=false; btn.textContent=lb;
};

/* ---------- légende ---------- */
const capEl=document.getElementById('caption');
capEl.innerText=CAPTION;
capEl.addEventListener('input',()=>{CAPTION=capEl.innerText;save();});
/* Copie robuste (16/10/2026) : le presse-papiers moderne échoue en silence selon le navigateur ou quand la page
   s'ouvre depuis le disque. Repli sur une zone de texte cachée, et « copié » seulement si la copie a réussi. */
function copierTexte(txt){return new Promise(function(ok){
  var repli=function(){var z=document.createElement('textarea');z.value=txt;z.setAttribute('readonly','');z.style.position='fixed';z.style.top='-1000px';
    document.body.appendChild(z);z.select();z.setSelectionRange(0,txt.length);var r=false;try{r=document.execCommand('copy');}catch(e){}document.body.removeChild(z);ok(r);};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){ok(true);},repli);}else{repli();}});}
document.getElementById('copyCap').onclick=()=>{const b=document.getElementById('copyCap');copierTexte(capEl.innerText||CAPTION).then(r=>{b.textContent=r?'copié ':'sélectionne le texte et copie-le (⌘C)';setTimeout(()=>b.textContent='copier la légende',r?1200:3500);});};


/* ---------- branding panel ---------- */
function applyBrand(){buildSlides();}
function syncColor(cpId,hexId,key){
  const cp=document.getElementById(cpId),hi=document.getElementById(hexId);
  if(!cp||!hi)return;
  cp.addEventListener('input',()=>{hi.value=cp.value;CONFIG[key]=cp.value;applyBrand();save();});
  hi.addEventListener('input',()=>{const v=hi.value.trim();if(/^#[0-9a-fA-F]{6}$/.test(v)){cp.value=v;CONFIG[key]=v;applyBrand();save();}});
}

let activeRole='fond';
var scope='slide';
const FONTS=['Montserrat','League Spartan','Satisfy'];
function renderFonts(){
  [['fontTitre','fTitre'],['fontTxt','fTxt']].forEach(([id,key])=>{
    const g=document.getElementById(id); if(!g)return;
    g.innerHTML=FONTS.map(f=>`<button type="button" data-f="${f}" style="font-family:'${f}',sans-serif">${f}</button>`).join('');
    g.querySelectorAll('button').forEach(b=>b.onclick=()=>{CONFIG[key]=b.dataset.f;buildSlides();save();renderFonts();});
    g.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.f===(CONFIG[key]||(key==='fTitre'?'League Spartan':'Montserrat'))));
  });
}
renderFonts();
document.getElementById('slReset').onclick=()=>{delete SLIDES[cur].look;buildSlides();refreshRoleDots();save();};
document.getElementById('applyAll').onclick=()=>{const L=SLIDES[cur].look||{};['fond','texte','acc'].forEach(k=>{if(L[k])CONFIG[k]=L[k];});SLIDES.forEach(d=>delete d.look);applyBrand();buildSlides();refreshRoleDots();save();};
function roleColor(r){const L=(SLIDES[cur]&&SLIDES[cur].look)||{};return L[r]||CONFIG[r]||'#888888';}
function renderPalette(){
  const wrap=document.getElementById('paletteSwatches'); if(!wrap)return;
  const pal=(CONFIG.palette&&CONFIG.palette.length)?CONFIG.palette:PALETTE;
  wrap.innerHTML=pal.map(c=>`<div class="sw" data-c="${c}" style="background:${c}" title="${c}"></div>`).join('');
  wrap.querySelectorAll('.sw').forEach(sw=>sw.onclick=()=>setRoleColor(sw.dataset.c));
}
function refreshRoleDots(){
  ['fond','texte','acc','claude'].forEach(r=>{const d=document.getElementById('dot-'+r);if(d)d.style.background=roleColor(r);});
  const cc=document.getElementById('customCol'),ch=document.getElementById('customHex');
  if(cc)cc.value=roleColor(activeRole); if(ch)ch.value=roleColor(activeRole);
}
function setRoleColor(c){
  if(activeRole==='claude')return;const d=SLIDES[cur];d.look={...(d.look||{}),[activeRole]:c};buildSlides();save();refreshRoleDots();return;
  CONFIG[activeRole]=c;applyBrand();save();refreshRoleDots();
}
document.querySelectorAll('.rolebtn[data-role]').forEach(b=>b.onclick=()=>{activeRole=b.dataset.role;document.querySelectorAll('.rolebtn[data-role]').forEach(x=>x.classList.toggle('active',x===b));refreshRoleDots();});
(function initCustom(){
  const cc=document.getElementById('customCol'),ch=document.getElementById('customHex');
  if(cc)cc.addEventListener('input',()=>{ch.value=cc.value;setRoleColor(cc.value);});
  if(ch)ch.addEventListener('input',()=>{const v=ch.value.trim();if(/^#[0-9a-fA-F]{6}$/.test(v)){cc.value=v;setRoleColor(v);}});
})();
renderPalette(); refreshRoleDots();
document.getElementById('avFile').onchange=e=>{const fl=e.target.files[0];if(!fl)return;const r=new FileReader();r.onload=()=>{CONFIG.avatar=r.result;if(!CONFIG.avCover&&!CONFIG.avInner&&!CONFIG.avCta)CONFIG.avInner=true;buildSlides();save();syncAvatar();};r.readAsDataURL(fl);e.target.value='';};
document.getElementById('avRemove').onclick=()=>{delete CONFIG.avatar;buildSlides();save();};
['avCover','avInner','avCta'].forEach(k=>{const el=document.getElementById(k);if(el)el.addEventListener('change',ev=>{CONFIG[k]=ev.target.checked;buildSlides();save();});});
function syncAvatar(){['avCover','avInner','avCta'].forEach(k=>{const el=document.getElementById(k);if(el)el.checked=!!CONFIG[k];});}
syncAvatar();





/* ---------- init ---------- */
SLIDES.forEach(d=>{if(d.type==='cover'&&d.variant&&d.variant!=='classic'&&!COVERS[d.variant])migreCouverture(d); /* 13/10/2026 : les modèles simples restent tels quels */ migrePageProvisoire(d);});
initInputs();
const _gfLink=document.querySelector('link[href*="fonts.googleapis"]');
const _gfReady=new Promise(res=>{ if(!_gfLink||_gfLink.sheet){res();return;} _gfLink.addEventListener('load',res); _gfLink.addEventListener('error',res); setTimeout(res,3000); });
_gfReady.then(()=>Promise.all(['400 20px Poppins','600 20px Poppins','700 20px Poppins','800 20px Poppins','900 20px Poppins','400 20px Montserrat','700 20px Montserrat','800 20px Montserrat','900 20px Montserrat','700 20px "League Spartan"','800 20px "League Spartan"','20px Satisfy'].map(f=>document.fonts.load(f))).catch(()=>{})).then(()=>(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve())).then(()=>{rythme(); buildSlides();});
if(document.fonts&&document.fonts.addEventListener) document.fonts.addEventListener('loadingdone',()=>{ if(document.fonts.status==='loaded'){ rythme(); buildSlides(); } });
// Sync charte panel avec CONFIG chargé depuis localStorage
(function syncBrandPanel(){
  const gOn=document.getElementById('grid-on');if(gOn)gOn.checked=!!CONFIG.grid;
  if(typeof renderPalette==='function'){renderPalette();refreshRoleDots();}
})();

