/* =========================================================================
   CHARTE — les modeles de pages et de couvertures ne portent aucune couleur ni
   police en dur : ils lisent des jetons CSS (--c-*, --f-*) calcules ici a partir
   de "config" (fond, texte, acc, claude) et des polices posees sur .slide
   (texte), .cover-title (titres) et .mot-fort (mot mis en avant).
   ========================================================================= */
function _rgbDe(h){return _hx(h).join(',');}
function _sondePolices(){
  let p=document.getElementById('sonde-polices');
  if(!p){
    p=document.createElement('div'); p.id='sonde-polices'; p.setAttribute('aria-hidden','true');
    p.style.cssText='position:fixed;left:-9999px;top:0;width:10px;height:10px;overflow:hidden;visibility:hidden;pointer-events:none;';
    p.innerHTML='<div class="slide" style="position:static;opacity:0"><span class="cover-title">a<span class="mot-fort">a</span></span></div>';
    document.body.appendChild(p);
  }
  const f=sel=>getComputedStyle(p.querySelector(sel)).fontFamily;
  return {txt:f('.slide'),titre:f('.cover-title'),accent:f('.mot-fort')};
}
function appliqueTheme(v=CONFIG,el=document.documentElement){
  const ok=c=>/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(c||'').trim());
  const fond=ok(v.fond)?v.fond:'#FFFFFF', ink=ok(v.texte)?v.texte:'#111111', acc=ok(v.acc)?v.acc:'#475569', acc2=ok(v.claude)?v.claude:acc;
  const c={fond:mix(fond,fond,0),ink:mix(ink,ink,0),acc:mix(acc,acc,0),acc2:mix(acc2,acc2,0),
    'acc2-txt':mix(acc2,ink,.12),'acc-clair':mix(acc,'#ffffff',.3),'acc-fonce':mix(acc,'#000000',.45),'acc-deep':mix(acc,'#000000',.15),
    rose:mix(acc,'#ffffff',.8),ivoire:mix(fond,ink,.05),pale:mix(fond,acc,.06),ligne:mix(fond,ink,.12),
    doux:mix(ink,fond,.5),mid:mix(ink,fond,.22),
    'nuit-ink':mix(ink,'#000000',.7),nuit1:mix(mix(ink,'#000000',.7),'#ffffff',.08),nuit3:mix(ink,'#000000',.75)};
  const r=el.style;
  Object.keys(c).forEach(k=>{r.setProperty('--c-'+k,c[k]);r.setProperty('--c-'+k+'-rgb',_rgbDe(c[k]));});
  r.setProperty('--f-txt',`'${v.fTxt||'Montserrat'}',sans-serif`);
  r.setProperty('--f-titre',`'${v.fTitre||'League Spartan'}',sans-serif`);
  r.setProperty('--f-accent','var(--f-titre)');
}

/* ---------- rendu ---------- */
const stage=document.getElementById('stage');
/* html2canvas 1.4.1 casse les grandes cartes arrondies qui portent une ombre
   (moitié grise, raccord vertical). L'ombre reste à l'écran ; pendant chaque
   export, elle est retirée des cartes larges (pages ET couvertures). */
if(window.html2canvas && !window.html2canvas._dsSafe){
  const _h2c=window.html2canvas;
  window.html2canvas=async function(el,opts){
    const touched=[];
    (el.querySelectorAll?el.querySelectorAll('div,span'):[]).forEach(n=>{
      if(n.offsetWidth>300 && getComputedStyle(n).boxShadow!=='none'){touched.push([n,n.style.boxShadow]);n.style.boxShadow='none';}
    });
    try{return await _h2c(el,opts);}
    finally{touched.forEach(([n,b])=>{n.style.boxShadow=b;});}
  };
  window.html2canvas._dsSafe=true;
}
const prevB=document.getElementById('prev'), nextB=document.getElementById('next');
const cntEl=document.getElementById('cnt'), nameEl=document.getElementById('slide-name'), confirmEl=document.getElementById('confirm');
let cur=0;

function darkBg(type){return type==='imsg'?'#1c1c1e':type==='igdm'?'#000':type==='google'?'#fff':type==='note'?'#061824':null;}

function buildSlides(){
  switchModelPositions();
  stage.innerHTML='';
  const v=CONFIG;
  appliqueTheme();
  const F=FORMATS[CONFIG.format||'4:5']; CH=F.h;
  stage.style.width=F.dw+'px'; stage.style.height=F.dh+'px';
  stage.style.setProperty('--mark-img', traitMarqueur(v.acc));
  stage.style.setProperty('--sel-trait', v.acc);
  stage.style.setProperty('--sel-fond', hexA(v.acc,0.20));
  stage.style.setProperty('--u-img', traitSouligne(v.acc));
  SLIDES.forEach((d,i)=>{
    const el=document.createElement('div');
    let cls='slide layout-'+d.type;
    const isTplCover = (d.type==='cover' && d.variant && d.variant!=='classic') || d.type==='page';
    if(v.grid && !isTplCover && !['imsg','google','igdm','split','faqsplit'].includes(d.type)) cls+=' ia-grid';
    el.className=cls+(i===cur?' on':'');
    el.id='sl'+i;
    el.dataset.si=i;
    el.style.width=F.dw+'px'; el.style.height=F.dh+'px'; el.dataset.fmt=CONFIG.format;
    const bg=darkBg(d.type);
    const L=d.look||{};
    if(d.look) appliqueTheme({...v,fond:L.fond||v.fond,texte:L.texte||v.texte,acc:L.acc||v.acc},el);
    el.style.background = L.fond||bg||v.fond;
    el.style.color=L.texte||v.texte;
    el.innerHTML=buildHTML(d,v,i,SLIDES.length)+(d.extras||[]).map(x=>`<div style="position:absolute;inset:0;width:1080px;height:calc(100% * 3);transform:scale(0.3333333333333333);transform-origin:top left;pointer-events:none;"><div style="position:absolute;left:80px;right:80px;top:42%;z-index:20;pointer-events:auto;transform:translate(${x.ox||0}px,${x.oy||0}px);${x.st?x.st:'font-size:28px;font-weight:700;line-height:1.2;'}">${B(d,'x_'+x.id,x.t)}</div></div>`).join('');
    if(d.bg && !isTplCover && !d.video && !['imsg','igdm','google','note'].includes(d.type)){
      const hasPB=!!el.querySelector('.tb[data-blk="photo"]');
      if(!hasPB) el.style.backgroundImage='url('+d.bg+')';
      el.style.backgroundSize=(d.bgFit==='contain'?'contain':'cover');
      el.style.backgroundPosition='center'; el.style.backgroundRepeat='no-repeat';
      const tone=d.scrimColor||((d.scrimTone==='dark')?'#000000':(d.scrimTone==null&&d.type==='note')?'#061824':v.fond);
      const op=(d.scrimOpacity!=null)?d.scrimOpacity:(d.type==='note'?.42:.88);
      const scrim=document.createElement('div');
      /* Degrade du bas vers le haut : couvrant la ou se pose le texte, transparent
         en haut pour qu'on voie le visage. Le voile uniforme reste dispo via
         scrimUniforme, et les notes le gardent (leur carte est au centre). */
      const uniforme = d.scrimUniforme || d.type==='note';
      const remplissage = uniforme
        ? tone
        : 'linear-gradient(to top, '+hexA(tone,Math.min(op*1.08,0.97))+' 0%, '+hexA(tone,Math.min(op*1.05,0.96))+' 40%, '+hexA(tone,op*0.42)+' 54%, '+hexA(tone,0)+' 66%)';
      scrim.style.cssText='position:absolute;inset:0;z-index:0;pointer-events:none;background:'+remplissage+';'
        +(uniforme?('opacity:'+op+';'):'');
      scrim.dataset.scrim='1';
      const pbEl=el.querySelector('.tb[data-blk="photo"]');
      if(hasPB&&pbEl&&pbEl.parentElement) pbEl.parentElement.insertBefore(scrim,pbEl.nextSibling); else el.insertBefore(scrim, el.firstChild);
    }
    /* Filigrane : un motif tres pale repete derriere le texte (un logo d'outil
       recolore, par exemple). Vit dans CONFIG pour valoir sur tout le carrousel. */
    poseFiligrane(el, v, i, SLIDES.length, F.dw, d);
    /* Sur une photo, le bloc de texte descend au bas de la slide : le degrade
       le porte, et le visage reste degage en haut. */
    if(d.bg && !isTplCover && d.type!=='note' && !['imsg','igdm','google'].includes(d.type)){
      el.querySelectorAll('div[style*="inset:0"][style*="justify-content:center"]').forEach(w=>{
        w.style.justifyContent='flex-end';
        w.style.paddingBottom='130px';
      });
      /* Le pseudo repete au milieu du CTA tombait sur elle : le pied de slide
         l'affiche deja, on le retire ici. */
      el.querySelectorAll('.cta-handle').forEach(x=>{x.style.display='none';});
    }
    /* Fleche de fin, posee en bas a droite comme sur ses carrousels Canva. */
    if(d.fleche){
      const fl=document.createElement('img');
      fl.src=flecheSvg(d.fleche, (darkBg(d.type)||d.bg)?'#FFFFFF':v.acc, ((darkBg(d.type)||d.bg)?'#FFFFFF':v.acc)+'59');
      fl.style.cssText='position:absolute;right:22px;bottom:46px;width:44px;height:auto;z-index:4;pointer-events:none;';
      el.appendChild(fl);
    }
    applyPosDrag(el,d,i);
    if(d.video && !['imsg','igdm','google'].includes(d.type)){
      const vid=document.createElement('video');
      vid.src=d.video; vid.autoplay=true; vid.loop=true; vid.muted=true; vid.playsInline=true; vid.setAttribute('playsinline','');
      vid.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:'+(d.bgFit==='contain'?'contain':'cover')+';z-index:0;pointer-events:none;';
      const tone=d.scrimColor||((d.scrimTone==='dark')?'#000000':(d.scrimTone==null&&d.type==='note')?'#061824':v.fond);
      const op=(d.scrimOpacity!=null)?d.scrimOpacity:(d.type==='note'?.42:.88);
      const scrim=document.createElement('div');
      /* Degrade du bas vers le haut : couvrant la ou se pose le texte, transparent
         en haut pour qu'on voie le visage. Le voile uniforme reste dispo via
         scrimUniforme, et les notes le gardent (leur carte est au centre). */
      const uniforme = d.scrimUniforme || d.type==='note';
      const remplissage = uniforme
        ? tone
        : 'linear-gradient(to top, '+hexA(tone,Math.min(op*1.08,0.97))+' 0%, '+hexA(tone,Math.min(op*1.05,0.96))+' 40%, '+hexA(tone,op*0.42)+' 54%, '+hexA(tone,0)+' 66%)';
      scrim.style.cssText='position:absolute;inset:0;z-index:0;pointer-events:none;background:'+remplissage+';'
        +(uniforme?('opacity:'+op+';'):'');
      scrim.dataset.scrim='1';
      const pbEl=el.querySelector('.tb[data-blk="photo"]');
      if(pbEl&&pbEl.parentElement) pbEl.parentElement.insertBefore(scrim,pbEl.nextSibling); else el.insertBefore(scrim, el.firstChild);
      el.insertBefore(vid, el.firstChild);
      try{vid.play();}catch(_){}
    }
    /* Stories (9:16) : fond de ma charte, sans @, sans numéro, sans sorcière. Une photo, une vidéo
       ou un fond réglé à la main sur la slide gardent la main. */
    const enStory=CONFIG.format==='9:16' && !d.bg && !d.video && !L.fond;
    const estCta=['cta','ctaFollow','ctaQuestion'].includes(d.type);
    if(enStory && (estCta || ['texte','liste','process','checklist','citation','stat'].includes(d.type) || (d.type==='page'&&d.variant==='tx'))){
      stage.style.setProperty('--m-fond-int','url('+mFondURL('marine')+')');
      stage.style.setProperty('--m-fond-cta','url('+mFondURL('bleu')+')');
      el.classList.add(estCta?'m-story-cta':'m-story-int');
      if(d.keyword==='') el.classList.add('m-sans-motcle'); /* mot-clé vidé : pas de bouton */
      el.style.background='';
    }
    if(estCta && !d.bg && !d.video){
      el.classList.add('m-cta');
      if(CONFIG.format!=='9:16' && !(d.els&&d.els.length)) el.insertAdjacentHTML('beforeend','<div data-html2canvas-ignore="true" class="m-sorc m-sorc-cta">Emplacement sorcière<br><span>panneau « Éléments »</span></div>');
    }
    stage.appendChild(el);
    elagueVides(el,d);
  });
  promoteCards();
  bindEdits();
  rythme();
  if(cur>SLIDES.length-1) cur=SLIDES.length-1;
  cntEl.textContent=(cur+1)+' / '+SLIDES.length;
  nameEl.textContent=nomSlide(SLIDES[cur]);
  prevB.disabled=cur===0; nextB.disabled=cur===SLIDES.length-1;
  refreshControls();
}

/* Rythme du carrousel, d'après le design system : deux fonds clairs identiques
   ne se suivent pas, 3 pages sombres au plus, jamais deux sombres côte à côte.
   Ne juge que les pages du design system (les anciens modèles n'ont pas de fond typé). */
function nomSlide(d){
  if(d.type==='page'){const pv=PAGES[d.variant]?d.variant:'1a';for(const [,o] of PAGE_GROUPS)for(const [k,l] of o)if(k===pv)return 'Page · '+l;}
  return NAMES[d.type]||d.type;
}
function fondDe(d){
  if(d.type==='page'){ if(d.bg&&(d.variant==='tx'||d.variant==='nt')) return 'photo'; return PAGE_FOND[PAGES[d.variant]?d.variant:'1a']; }
  return null;
}
/* Nombre de lignes réellement affichées par un bloc titre : je regroupe les
   rectangles de texte par hauteur de ligne. Règle du design system : 3 lignes au plus. */
function lignesTitre(box){
  const lignes=[]; const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT); let n;
  while((n=w.nextNode())){
    if(!n.nodeValue.trim()) continue;
    const r=document.createRange(); r.selectNodeContents(n);
    for(const rc of r.getClientRects()){
      if(rc.width<1||rc.height<1) continue;
      const c=rc.top+rc.height/2;
      if(!lignes.some(l=>Math.abs(l.c-c)<Math.max(l.h,rc.height)*0.45)) lignes.push({c:c,h:rc.height});
    }
  }
  return lignes.length;
}
function titresTropLongs(){
  const out=[];
  SLIDES.forEach((d,i)=>{
    const sl=document.getElementById('sl'+i); if(!sl) return;
    let max=0; sl.querySelectorAll('[data-titre]').forEach(b=>{if(!b.parentElement.closest('[data-titre]')) max=Math.max(max,lignesTitre(b));});
    if(max>3) out.push(`titre de la page ${i+1} sur ${max} lignes, 3 au maximum : raccourcis-le`);
  });
  return out;
}
let _rythmeT=null;
function rythmePlusTard(){clearTimeout(_rythmeT);_rythmeT=setTimeout(rythme,350);}
function rythme(){
  const el=document.getElementById('rythme'); if(!el) return;
  const f=SLIDES.map(fondDe);
  const longs=titresTropLongs();
  if(!f.some(Boolean)){el.innerHTML=longs.length?'<b style="color:#C26841">À corriger :</b> '+longs.join(' · '):'';return;}
  const noms={clair:'clair quadrillé',ivoire:'clair teinté',rose:'teinté couleur'};
  const pb=longs.slice();
  for(let k=1;k<f.length;k++){
    if(f[k]&&f[k]===f[k-1]&&noms[f[k]]) pb.push(`pages ${k} et ${k+1} : même fond ${noms[f[k]]}, alterne`);
    if(f[k]==='nuit'&&f[k-1]==='nuit') pb.push(`pages ${k} et ${k+1} : deux pages sombres côte à côte`);
  }
  const nuits=f.filter(x=>x==='nuit').length;
  if(nuits>3) pb.push(`${nuits} pages sombres, 3 au maximum`);
  el.innerHTML=pb.length
    ?'<b style="color:#C26841">À corriger :</b> '+pb.join(' · ')
    :'<b style="color:#1A8847">Rythme ✓</b> fonds alternés, '+nuits+' page'+(nuits>1?'s':'')+' sombre'+(nuits>1?'s':'');
}

/* Cartes (fond coloré arrondi contenant un seul bloc de texte) : deviennent un bloc à part entière, avec poignées. */
function promoteCards(){
  stage.querySelectorAll('.slide').forEach(slide=>{
    const si=+slide.dataset.si, d=SLIDES[si]; if(!d) return;
    let n=0;
    slide.querySelectorAll('div').forEach(card=>{
      if(card.classList.contains('tb')) return;
      if(card.parentElement===slide||card.closest('.tb')) return;
      if(!card.querySelector('.tb')) return;
      const cs=getComputedStyle(card);
      if(cs.backgroundColor==='rgba(0, 0, 0, 0)'&&cs.borderTopWidth==='0px') return;
      const sr=slide.getBoundingClientRect(), cr=card.getBoundingClientRect();
      if(cr.width>=sr.width*0.85||cr.height>=sr.height*0.85) return;
      if(cr.width<20||cr.height<20) return;
      const key='card'+(n++);
      card.classList.add('tb'); card.dataset.blk=key; card.tabIndex=0; card.style.outline='none';
      if(cs.position==='static') card.style.position='relative';
      const b=(d.blk&&d.blk[key])||{};
      if(b.w>=80) card.style.width=b.w+'px';
      if(b.h>=80) card.style.height=b.h+'px';
      card.style.transform='translate('+(b.dx||0)+'px,'+(b.dy||0)+'px)';
      card.insertAdjacentHTML('afterbegin','<span class="tb-box" data-html2canvas-ignore="true"></span><span class="tb-rs" data-html2canvas-ignore="true" title="Glisser le bord pour élargir le bloc"></span><span class="tb-rb" data-html2canvas-ignore="true" title="Glisser le bas pour changer la hauteur"></span><span class="tb-grip" data-html2canvas-ignore="true" title="Glisser le bloc">\u283F</span>');
    });
  });
}
function bindEdits(){
  bindBlocs();
  stage.querySelectorAll('[data-toggle]').forEach(el=>{
    el.addEventListener('click',e=>{
      e.preventDefault();
      const si=+el.closest('.slide').dataset.si, d=SLIDES[si], k=el.dataset.toggle;
      const on=d[k]!=null?!!d[k]:el.dataset.def==='1';
      d[k]=!on; buildSlides(); save();
    });
  });
  stage.querySelectorAll('[contenteditable]').forEach(el=>{
    el.addEventListener('input',()=>{
      const si=+el.closest('.slide').dataset.si;
      setByPath(SLIDES[si], el.dataset.path, rt(el.innerHTML));
      save(); rythmePlusTard();
    });
    el.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();el.blur();}});
  });
}
let selBlk=null;
document.getElementById('secBloc')?.addEventListener('toggle',e=>{e.target.dataset.user='1';});
function syncBlk(){
  paintVoile();
  const r=document.getElementById('blkRow'); if(!r) return;
  if(selBlk){const sb=document.getElementById('secBloc'); if(sb&&!sb.open&&!sb.dataset.user) sb.open=true;}
  const cons=document.getElementById('blkHint');
  const d0=SLIDES[cur];
  const coverTpl=!!(d0&&d0.type==='cover'&&d0.variant&&d0.variant!=='classic');
  if(cons) cons.style.display='';
  if(cons) cons.textContent=(selBlk&&selBlk.si===cur)?'Bloc choisi : règle sa couleur, sa police et sa taille ci-dessous.':'Clique sur un texte pour le régler (couleur, police, taille).';
  const sw=document.getElementById('blkSw');
  if(sw) sw.innerHTML=[CONFIG.acc,CONFIG.claude,CONFIG.texte,CONFIG.fond].concat(CONFIG.palette||[]).filter((c,i,a)=>/^#[0-9a-f]{6}$/i.test(c)&&a.findIndex(x=>x.toUpperCase()===c.toUpperCase())===i).map(c=>`<button type="button" data-sw="${c}" title="${c}" style="width:18px;height:18px;border-radius:50%;border:2px solid #fff;background:${c};padding:0;cursor:pointer;"></button>`).join('');
  const d=SLIDES[cur];
  const ok=!!(selBlk&&selBlk.si===cur&&d);
  const pick=document.getElementById('blkPick');
  if(pick){
    const cur_k=(selBlk&&selBlk.si===cur)?selBlk.k:'';
    try{signalDebord();}catch(e){}
    const items=[...document.querySelectorAll('#sl'+cur+' .tb[data-blk]')].map(x=>x.dataset.blk); Object.keys(d.blk||{}).forEach(k=>{if(d.blk[k]&&d.blk[k].hide&&!items.includes(k)) items.push(k);}); const slEl=document.getElementById('sl'+cur); const slR=slEl?slEl.getBoundingClientRect():null; const zr={}; items.forEach(k=>{const e=slEl&&slEl.querySelector('.tb[data-blk="'+k+'"]'); const bb=d.blk&&d.blk[k]; if(e&&slR){const r=e.getBoundingClientRect(); const cy=(r.top+r.height/2-slR.top)/slR.height; const cx=(r.left+r.width/2-slR.left)/slR.width; zr[k]={y:cy,x:cx}; if(bb) bb.zy=Math.round(cy*1000)/1000;} else { zr[k]={y:(bb&&bb.zy!=null)?bb.zy:0.5,x:0.5}; } }); items.sort((a,b)=>(zr[a].y-zr[b].y)||(zr[a].x-zr[b].x)); const zoneOf=y=>y<1/3?'Haut':(y<2/3?'Milieu':'Bas'); let lastZ=null;
    pick.innerHTML=items.map(k=>{
      const head='';
      const bb=(d.blk&&d.blk[k])||{}; const hid=!!bb.hide, lk=!!bb.lock;
      const t=(hid?((d[k]||'').replace(/<[^>]*>/g,'')):((document.querySelector('#sl'+cur+' .tb[data-blk="'+k+'"]')||{}).textContent||'')).replace(/[⠿\s]+/g,' ').trim().slice(0,32)||('Texte vide · '+k);
      const dbg=!!(document.querySelector('#sl'+cur+' .tb[data-blk="'+k+'"]')||{classList:{contains:()=>false}}).classList.contains('tb-debord');
      return head+'<div style="display:flex;gap:3px;align-items:center;"><button type="button" class="mini" data-bk="'+k+'" style="flex:1;text-align:left;font-size:12px;padding:3px 6px;'+(k===cur_k?'background:#ff3b8d;color:#fff;':(MSEL.includes(k)?'background:#ffe0ee;':''))+(dbg?'color:#d00;':'')+(hid?'opacity:.5;':'')+'">'+(dbg?'⚠ ':'')+t.replace(/</g,'&lt;')+'</button><button type="button" class="mini" data-eye="'+k+'" title="'+(hid?'Montrer':'Cacher')+'" style="flex:0 0 20px;width:20px;height:20px;min-height:0;padding:0;font-size:10px;line-height:1;">'+(hid?'⊘':'👁')+'</button><button type="button" class="mini" data-lock="'+k+'" title="'+(lk?'Déverrouiller':'Verrouiller')+'" style="flex:0 0 20px;width:20px;height:20px;min-height:0;padding:0;font-size:10px;line-height:1;'+(lk?'background:#ff3b8d;color:#fff;border-color:#ff3b8d;':'')+'">'+(lk?'🔒':'🔓')+'</button></div>';}).join('')||'<span style="font-size:12px;color:#888;">Aucun bloc</span>';
  }
  r.style.display=ok?'':'none';
  if(!ok) return;
  const b=(d.blk&&d.blk[selBlk.k])||{};
  document.getElementById('blkColor').value=b.c||'#111111';const bgI=document.getElementById('blkBg'); if(bgI) bgI.value=b.bg||'#c4fa07'; const pO=document.getElementById('blkPillOff'); if(pO) pO.textContent=b.nopill?'Remettre':'Retirer';
  document.getElementById('blkFont').value=b.f||'';
  document.getElementById('blkSize').value=b.s||'';
  document.getElementById('blkLh').value=b.lh||'';
  document.getElementById('blkW').value=b.w||'';document.getElementById('blkH').value=b.h||''; ['blkTaL','blkTaC','blkTaR'].forEach(id=>{const btn=document.getElementById(id); if(btn) btn.style.outline=b.ta===btn.dataset.ta?'2px solid var(--ui)':'none';});const isPh=!!(selBlk&&selBlk.k==='photo'); ['blkColor','blkFont','blkSize','blkLh'].forEach(i=>{const e=document.getElementById(i); const row=e&&e.closest('.row'); if(row) row.style.display=isPh?'none':'';}); const sr=document.getElementById('scrimOpR'); if(sr) sr.value=(SLIDES[cur].scrimOpacity!=null?SLIDES[cur].scrimOpacity:0.72); const pr=document.getElementById('blkPhotoRows'); if(pr){const isP=!!(selBlk&&selBlk.k==='photo'); pr.style.display=isP?'flex':'none'; const dd=SLIDES[cur]; document.getElementById('blkZoom').value=Math.round((dd.bgZ||1)*100); document.getElementById('blkPX').value=Math.round(dd.bgX??50); document.getElementById('blkPY').value=Math.round(dd.bgY??50);}
}
function distBlks(axis){
  const keys=(MSEL&&MSEL.length)?MSEL.slice():[];
  if(keys.length<3){ if(confirmEl) confirmEl.textContent='Sélectionne au moins 3 blocs (Maj+clic) pour les répartir.'; return; }
  const sl=document.getElementById('sl'+cur); if(!sl) return;
  const sr=sl.getBoundingClientRect(); const sc=sr.width/1080;
  const items=keys.map(k=>{ const el=sl.querySelector('.tb[data-blk="'+k+'"]'); if(!el) return null; const lb=((SLIDES[cur].blk||{})[k])||{}; if(lb.lock) return null; const r=el.getBoundingClientRect(); return {k, start:(axis==='v'?(r.top-sr.top):(r.left-sr.left))/sc, size:(axis==='v'?r.height:r.width)/sc}; }).filter(Boolean);
  if(items.length<3){ if(confirmEl) confirmEl.textContent='Il faut au moins 3 blocs non verrouillés.'; return; }
  items.sort((a,b)=>a.start-b.start);
  const first=items[0].start; const last=items[items.length-1].start+items[items.length-1].size;
  const total=items.reduce((t,it)=>t+it.size,0);
  const gap=(last-first-total)/(items.length-1);
  let pos=first;
  items.forEach(it=>{ const b=blkOf(it.k); const delta=Math.round(pos-it.start); if(axis==='v') b.dy=Math.round((b.dy||0)+delta); else b.dx=Math.round((b.dx||0)+delta); pos+=it.size+gap; });
  buildSlides(); save(); syncBlk();
  if(confirmEl) confirmEl.textContent='Blocs répartis avec un espacement égal.';
}
function centerBlk(axis){ if(!selBlk) return; const lb=(SLIDES[selBlk.si].blk||{})[selBlk.k]; if(lb&&lb.lock){confirmEl.textContent='Bloc verrouillé : déverrouille-le pour le centrer.';return;} const sl=document.getElementById('sl'+selBlk.si); const el=sl&&sl.querySelector('.tb[data-blk="'+selBlk.k+'"]'); if(!el) return; const b=blkOf(selBlk.k); const slR=sl.getBoundingClientRect(); const bR=el.getBoundingClientRect(); const sc=slR.width/1080; if(axis==='h'){ b.dx=Math.round((b.dx||0)-(bR.left+bR.width/2-(slR.left+slR.width/2))/sc); } else { b.dy=Math.round((b.dy||0)-(bR.top+bR.height/2-(slR.top+slR.height/2))/sc); } buildSlides(); save(); selBlk={si:selBlk.si,k:selBlk.k}; syncBlk(); }
document.getElementById('blkCenH').addEventListener('click',()=>centerBlk('h'));
document.getElementById('blkCenV').addEventListener('click',()=>centerBlk('v'));
document.getElementById('blkDistH').addEventListener('click',()=>distBlks('h'));
document.getElementById('blkDistV').addEventListener('click',()=>distBlks('v'));
function placeDup(k,nk,ol,ot){ const sl0=document.getElementById('sl'+cur); if(!sl0) return; const sc=sl0.getBoundingClientRect().width/1080; const d=SLIDES[cur]; const want={dx:ol+40*sc, dy:ot+40*sc}; const posOf=(ax)=>{const sl=document.getElementById('sl'+cur); const e=sl&&sl.querySelector('.tb[data-blk="'+nk+'"]'); if(!e) return null; const r=e.getBoundingClientRect(); return ax==='dx'?r.left:r.top;}; ['dx','dy'].forEach(ax=>{ let ratio=1/3; for(let it=0;it<4;it++){ const p0=posOf(ax); if(p0==null) return; const err=want[ax]-p0; if(Math.abs(err)<0.5) break; const delta=err/ratio; const ex=(d.extras||[]).find(x=>x.id===nk.slice(2)); if(!ex) return; const key=ax==='dx'?'ox':'oy'; ex[key]=Math.round((ex[key]||0)+delta); buildSlides(); const p1=posOf(ax); if(p1!=null&&Math.abs(delta)>0.5){ const m=(p1-p0)/delta; if(m>0.05) ratio=m; } } }); }
function dupBlk(){ if(!selBlk||selBlk.si!==cur) return; const k=selBlk.k; if(k==='photo'){confirmEl.textContent='La photo ne se duplique pas.';return;} const d=SLIDES[cur]; const el=document.querySelector('#sl'+cur+' .tb[data-blk="'+k+'"]'); const html=(d[k]!=null)?d[k]:(el&&el.querySelector('[contenteditable]')?el.querySelector('[contenteditable]').innerHTML:(el?el.innerHTML:'')); if(!html) return; const o0=el?el.getBoundingClientRect():null; const nid='d'+Date.now().toString(36); d.extras=d.extras||[]; let pz=1; for(let q=el?el.parentElement:null;q;q=q.parentElement){ const zz=parseFloat(q.style&&q.style.zoom); if(zz) pz*=zz; } const pst=((el&&el.parentElement)?(el.parentElement.getAttribute('style')||''):'')+(pz!==1?';zoom:'+pz:'')+(el?';text-transform:'+getComputedStyle(el).textTransform+';letter-spacing:'+getComputedStyle(el).letterSpacing+';font-weight:'+getComputedStyle(el).fontWeight+';font-family:'+getComputedStyle(el).fontFamily.replace(/"/g,"'")+';line-height:'+getComputedStyle(el).lineHeight:'')+(el&&el.parentElement&&/inline-block/.test(el.parentElement.getAttribute('style')||'')?';width:max-content;':''); d.extras.push({id:nid,t:html,st:pst}); d.blk=d.blk||{}; const src=d.blk[k]||{}; const nb={}; ['c','f','s','lh','w','h'].forEach(p=>{if(src[p]!=null) nb[p]=src[p];}); if(nb.s==null&&el){ const fs=parseFloat(getComputedStyle(el).fontSize); if(fs) nb.s=Math.round(fs); } nb.dx=(src.dx||0); nb.dy=(src.dy||0); d.blk['x_'+nid]=nb; buildSlides(); save(); selBlk={si:cur,k:'x_'+nid}; MSEL=[selBlk.k]; if(o0) placeDup(k,'x_'+nid,o0.left,o0.top); save(); syncBlk(); }
function alignSel(axis){ if(MSEL.length<2){const am=document.getElementById('alignMsg'); if(am) am.textContent='Maj+clic dans les calques sur au moins 2 blocs (le premier sert de référence).'; return;} const pos=(k)=>{const sl=document.getElementById('sl'+cur); const el=sl&&sl.querySelector('.tb[data-blk="'+k+'"]'); if(!el) return null; const r=el.getBoundingClientRect(); return axis==='left'?r.left:r.top;}; const ref=pos(MSEL[0]); if(ref==null) return; const key=axis==='left'?'dx':'dy'; const d=SLIDES[cur]; d.blk=d.blk||{}; MSEL.slice(1).forEach(k=>{ const b=d.blk[k]=d.blk[k]||{}; if(b.lock) return; let ratio=1/3; for(let it=0;it<4;it++){ const p0=pos(k); if(p0==null) break; const err=ref-p0; if(Math.abs(err)<0.5) break; const delta=err/ratio; b[key]=Math.round((b[key]||0)+delta); buildSlides(); const p1=pos(k); if(p1!=null && Math.abs(delta)>0.5){ const m=(p1-p0)/delta; if(m>0.05) ratio=m; } } }); save(); syncBlk(); }
document.getElementById('blkDup').addEventListener('click',dupBlk);
document.getElementById('blkAlignL').addEventListener('click',()=>alignSel('left'));
document.getElementById('blkAlignT').addEventListener('click',()=>alignSel('top'));
function blkOf(k){const d=SLIDES[selBlk.si]; d.blk=d.blk||{}; d.blk[k]=d.blk[k]||{}; return d.blk[k];}
function bindBlocs(){
  stage.querySelectorAll('.tb').forEach(tb=>{
    const si=+tb.closest('.slide').dataset.si, k=tb.dataset.blk;
    if(selBlk&&selBlk.si===si&&selBlk.k===k) tb.classList.add('tb-on');
    /* Satisfy a de hautes métriques : sans correction, chaque ligne s'écarte. On garde l'interligne du texte d'origine. */
    if(/Satisfy/.test(getComputedStyle(tb).fontFamily)&&tb.parentElement&&!(SLIDES[si].blk&&SLIDES[si].blk[k]&&SLIDES[si].blk[k].lh)){ var plh=getComputedStyle(tb.parentElement).lineHeight; if(/px$/.test(plh)) tb.style.lineHeight=plh; }
    tb.addEventListener('focusin',e=>{if(e.target.closest('.tb')!==tb) return; selBlk={si,k};syncBlk();stage.querySelectorAll('.tb.tb-on').forEach(x=>x.classList.remove('tb-on'));tb.classList.add('tb-on');});
    const rs=tb.querySelector(':scope > .tb-rs');
    if(rs){
      let rd=false,rx=0,rw=0,rk=1;
      rs.addEventListener('pointerdown',e=>{
        e.preventDefault(); e.stopPropagation();
        selBlk={si,k}; syncBlk();
        rd=true; rx=e.clientX; rw=tb.offsetWidth; const r=tb.getBoundingClientRect(); rk=r.width?tb.offsetWidth/r.width:1;
        try{rs.setPointerCapture(e.pointerId);}catch(_){}
      });
      rs.addEventListener('pointermove',e=>{
        if(!rd) return;
        const w=Math.max(40,Math.round(rw+(e.clientX-rx)*rk));
        tb.style.width=w+'px'; blkOf(k).w=w; if(tb.firstElementChild) tb.firstElementChild.style.width=w+'px';
      });
      rs.addEventListener('pointerup',()=>{ if(!rd) return; rd=false; save(); buildSlides(); });
    }
    const rb=tb.querySelector(':scope > .tb-rb');
    if(rb){
      let hd=false,hy=0,hh=0,hk=1;
      rb.addEventListener('pointerdown',e=>{e.preventDefault(); e.stopPropagation(); selBlk={si,k}; syncBlk(); hd=true; hy=e.clientY; hh=tb.offsetHeight; const r=tb.getBoundingClientRect(); hk=r.height?tb.offsetHeight/r.height:1; try{rb.setPointerCapture(e.pointerId);}catch(_){}});
      rb.addEventListener('pointermove',e=>{if(!hd) return; const h=Math.max(30,Math.round(hh+(e.clientY-hy)*hk)); tb.style.height=h+'px'; blkOf(k).h=h;});
      rb.addEventListener('pointerup',()=>{if(!hd) return; hd=false; save(); buildSlides();});
    }
    const g=tb.querySelector(':scope > .tb-grip'); if(!g) return;
    let drag=false,sx=0,sy=0,ox=0,oy=0;
    g.addEventListener('pointerdown',e=>{
      e.preventDefault();
      selBlk={si,k}; syncBlk();
      const b=blkOf(k); drag=true; sx=e.clientX; sy=e.clientY; ox=b.dx||0; oy=b.dy||0;
      try{g.setPointerCapture(e.pointerId);}catch(_){}
    });
    g.addEventListener('pointermove',e=>{
      if(!drag) return; const b=blkOf(k);
      b.dx=ox+(e.clientX-sx); b.dy=oy+(e.clientY-sy);
      tb.style.transform='translate('+b.dx+'px,'+b.dy+'px)';
    });
    g.addEventListener('pointerup',()=>{ if(!drag) return; drag=false; save(); });
  });
  syncBlk();
}
function applyPosDrag(el,d,i){
  if(!posSupported(d.type)) return;
  const content=el.querySelector(':scope > div:not(.s-top):not(.s-bot):not(.m-sorc)');
  if(!content) return;
  const pos=d.pos||DEFAULT_POS[d.type]||'ml';
  content.style.justifyContent = pos[0]==='b' ? 'flex-end' : 'center';
  content.style.alignItems = pos[1]==='c' ? 'center' : 'flex-start';
  content.style.textAlign = pos[1]==='c' ? 'center' : 'left';
  if(pos[0]==='b') content.style.paddingBottom='34px';
  const dx=d.dx||0, dy=d.dy||0;
  if(dx||dy) content.style.transform='translate('+dx+'px,'+dy+'px)';
  const grip=document.createElement('div');
  grip.className='drag-grip'; grip.title='Glisser pour déplacer le texte'; grip.textContent='\u283F';
  content.appendChild(grip);
  let sx=0,sy=0,ox=0,oy=0,drag=false;
  grip.addEventListener('pointerdown',e=>{e.preventDefault();drag=true;sx=e.clientX;sy=e.clientY;ox=d.dx||0;oy=d.dy||0;try{grip.setPointerCapture(e.pointerId);}catch(_){}});
  grip.addEventListener('pointermove',e=>{if(!drag)return;d.dx=ox+(e.clientX-sx);d.dy=oy+(e.clientY-sy);content.style.transform='translate('+d.dx+'px,'+d.dy+'px)';});
  grip.addEventListener('pointerup',()=>{if(!drag)return;drag=false;save();});
}

/* ---------- réglages & contrôles de slide ---------- */
const THUMBS={"cover_m12": "assets/ee5296406c29.jpg", "cover_m13": "assets/8faa8b4e77f1.jpg", "cover_m14": "assets/505d95ecf3bb.jpg", "cover_m15": "assets/13265b80b9b5.jpg", "cover_m16": "assets/495a5be552e3.jpg", "cover_m17": "assets/9167a739bcbf.jpg", "cover_m18": "assets/a355bf6d2af1.jpg", "cover_m19": "assets/8e1f3eb1a9e3.jpg", "cover_m20": "assets/6ddf9d8bc617.jpg", "cover_m21": "assets/c779c9288d04.jpg", "anecdote": "assets/12f4613194cf.jpg", "avap": "assets/ec9a12c58e62.jpg", "checklist": "assets/45ca96bf5e84.jpg", "citation": "assets/6c4d9833a9d7.jpg", "comparaison": "assets/ca9e8a590607.jpg", "cover_classic": "assets/7e3a539616b7.jpg", "cover_m01": "assets/1eb0d41ee32b.jpg", "cover_m02": "assets/48f7dd2adc47.jpg", "cover_m03": "assets/effb93c30a51.jpg", "cover_m04": "assets/a9171d125370.jpg", "cover_m05": "assets/ecd868450eb9.jpg", "cover_m06": "assets/98236326e8ad.jpg", "cover_m07": "assets/3c3793db1303.jpg", "cover_m08": "assets/1e77ff7fc5eb.jpg", "cover_m09": "assets/cc5473307cb0.jpg", "cover_m10": "assets/fa59c5cad5de.jpg", "cover_m11": "assets/1105a720430f.jpg", "cta": "assets/b3804a387d9e.jpg", "ctaFollow": "assets/16e9f8db9d2b.jpg", "ctaQuestion": "assets/f054ca02765e.jpg", "faq": "assets/3f0311f014c4.jpg", "faqsplit": "assets/3f2fb798e91b.jpg", "google": "assets/0ac69802bacf.jpg", "igdm": "assets/ded5ef2824b2.jpg", "imsg": "assets/e0d6925e8744.jpg", "liste": "assets/e8b98331977c.jpg", "miniblog": "assets/dfe95c583dd6.jpg", "note": "assets/f293496c9522.jpg", "page_1a": "assets/ad55c17bfe6e.jpg", "page_1b": "assets/b963078a4ff0.jpg", "page_1c": "assets/a58312a4379e.jpg", "page_1d": "assets/4eaedef32408.jpg", "page_1e": "assets/38380ebf3069.jpg", "page_1f": "assets/be2c123ac953.jpg", "page_1g": "assets/ab496780cd6d.jpg", "page_1h": "assets/1306741e79c9.jpg", "page_1i": "assets/61e7cfb6c2ea.jpg", "page_1j": "assets/33e3de4ba7e8.jpg", "page_1k": "assets/ee866b8f0e99.jpg", "page_1l": "assets/f32f9e7c6d6d.jpg", "page_1m": "assets/8d2d624eb304.jpg", "page_1n": "assets/c8189bf3fe90.jpg", "page_1o": "assets/5a0dcb3db54a.jpg", "page_1p": "assets/be87399ecb6f.jpg", "page_1q": "assets/50e27e6411af.jpg", "page_1r": "assets/164aaca52400.jpg", "page_1s": "assets/512eb156acda.jpg", "page_1t": "assets/8cd62683d688.jpg", "page_2a": "assets/e97c54d1c9d1.jpg", "page_2b": "assets/0513d15a81b1.jpg", "page_2c": "assets/8f777a65c9f0.jpg", "page_2d": "assets/cc6b322e57c3.jpg", "page_2e": "assets/238d2db8eb35.jpg", "page_2f": "assets/5717f106aa88.jpg", "page_2g": "assets/b753faa683c4.jpg", "page_3a": "assets/80519a09f43a.jpg", "page_3b": "assets/f71113f01f7d.jpg", "page_3c": "assets/71e76a294b8f.jpg", "page_3d": "assets/9c91d1fde970.jpg", "page_3e": "assets/98f61c5e1b29.jpg", "page_3f": "assets/09c87a1cb512.jpg", "page_3g": "assets/f662263fc170.jpg", "page_3h": "assets/3ee24cf047a3.jpg", "page_ab": "assets/3ccc2e9bdd64.jpg", "page_cm": "assets/6dce3714e7e0.jpg", "page_im": "assets/57df85e7232a.jpg", "page_nt": "assets/d2241eeb244d.jpg", "page_pp": "assets/370313d19901.jpg", "page_tx": "assets/656f98a8b039.jpg", "process": "assets/ae3d1a97b255.jpg", "resultat": "assets/09e2d8283091.jpg", "split": "assets/3571e089ecdf.jpg", "stat": "assets/b11ca2305c13.jpg", "texte": "assets/2bd1de2ddb60.jpg"};
const TH=k=>THUMBS[k.replace(/[|\s]/g,"_")]||"";
function showTab(k){const g=document.getElementById('modelGrid');if(!g)return;g.querySelectorAll('.mg-tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===k));g.querySelectorAll('.mg-panel').forEach(p=>p.hidden=p.dataset.tab!==k);}
function tabOf(label){
  if(label==='Mes couvertures')return 'Stories';
  if(['Post','Carrousel','Simple','Photo plein cadre'].includes(label))return 'Couverture';
  if(label==='Pages simples')return 'Contenu';
  if(label==='Avis et notes'||label.includes('Preuve'))return 'Preuve et avis';
  if(label.includes('Fin'))return 'Fin et CTA';
  return 'Contenu';
}
function initInputs(){
  const KOF={}, GLAB={}; const tn=t=>(CONFIG.tabRen&&CONFIG.tabRen[t])||t;
  document.getElementById('grid-on').checked=CONFIG.grid;
  const special=['note','imsg','google','igdm'], ds=['cover','page'];
  const anciens=Object.keys(NAMES).filter(t=>!special.includes(t)&&!ds.includes(t));
  const og=(lbl,arr)=>`<optgroup label="${lbl}">${arr.map(t=>`<option value="${t}">${NAMES[t]}</option>`).join('')}</optgroup>`;
  document.getElementById('model').innerHTML=COVER_GROUPS.map(([g,opts])=>`<optgroup label="${g}">${opts.map(([val,lbl])=>`<option value="cover|${val}">${lbl}</option>`).join('')}</optgroup>`).join('')+`<optgroup label="Photo plein cadre"><option value="page|2b">Couverture d'une série d'outils</option></optgroup>`+og('Pages simples',anciens)+og('Avis et notes',special)+PAGE_GROUPS.map(([g,opts])=>`<optgroup label="Pages graphiques · ${g}">${opts.filter(([val])=>val!=='2b').map(([val,lbl])=>`<option value="page|${val}">${lbl}</option>`).join('')}</optgroup>`).join('');
  const sel=document.getElementById('model'), grid=document.getElementById('modelGrid');
  if(grid){const T={};[...sel.querySelectorAll('optgroup')].forEach(g=>{const byTab={};[...g.querySelectorAll('option')].forEach(o=>{const tx=o.textContent.trim();const k=(CONFIG.tabOv&&CONFIG.tabOv[o.value])||(o.value==='cta'||/^CTA ·|Question à l'audience/.test(tx)?'Fin et CTA':/^cover\|m(1[2-9]|20)$/.test(o.value)?'Stories':(/^(Accroche d'ouverture|Intro récit perso|Storytelling photo)$/.test(tx)?'Couverture':tabOf(g.label)));KOF[o.value]=k;GLAB[o.value]=(CONFIG.grpOv&&CONFIG.grpOv[o.value])||g.label;(byTab[k]=byTab[k]||[]).push(o);});Object.entries(byTab).forEach(([k,os])=>{T[k]=(T[k]||'')+os.reduce((acc,o)=>{const l=GLAB[o.value];if(!acc.length||acc[acc.length-1][0]!==l)acc.push([l,[]]);acc[acc.length-1][1].push(o);return acc;},[]).map(([l,it])=>`<div class="mg-grp">${l}</div>`+it.map(o=>`<button type="button" data-val="${o.value}" style="${TH(o.value)?`--th:url('${TH(o.value)}')`:''}">${o.textContent}</button><button type="button" class="mg-mv" data-mvopen="${o.value}" title="Déplacer ce modèle" style="font-size:10px;padding:2px 4px;">⇄</button>`).join('')).join('');});});
    const DEF_TABS=['Couverture','Stories','Contenu','Preuve et avis','Fin et CTA'], EXTRA=CONFIG.tabsExtra||[];
    const keys=[...DEF_TABS,...EXTRA].filter((k,i,a)=>a.indexOf(k)===i&&(T[k]||EXTRA.includes(k)));
    const esc=t=>String(t).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
    grid.innerHTML='<input type="search" id="mgSearch" placeholder="Rechercher un modèle…" style="width:100%;margin-bottom:6px;font-size:12px;padding:5px 8px;border:1px solid var(--grey);border-radius:8px;box-sizing:border-box"><div class="mg-tabs">'+keys.map((k,i)=>`<button type="button" class="mg-tab${i?'':' active'}" data-tab="${k}">${tn(k)}</button>`).join('')+'</div>'+keys.map((k,i)=>`<div class="mg-panel" data-tab="${k}"${i?' hidden':''}>${T[k]||''}</div>`).join('');
    const allTabs=keys.concat(DEF_TABS.filter(t=>!keys.includes(t)).concat(EXTRA.filter(t=>!keys.includes(t))).filter((t,i,arr)=>arr.indexOf(t)===i));
    const opts=[...sel.querySelectorAll('option')].filter(o=>o.value);
    const cats=[...new Set(opts.map(o=>GLAB[o.value]))];
    const tabOpts=allTabs.map(t=>`<option value="${esc(t)}">${esc(tn(t))}</option>`).join('');
    const tabRows=allTabs.map(t=>`<div style="display:flex;gap:6px;align-items:center;margin:3px 0;"><input data-ren-tab="${esc(t)}" value="${esc(tn(t))}" style="flex:1;font-size:12px;">${EXTRA.includes(t)?`<button type="button" data-rm-tab="${esc(t)}" class="mini" style="padding:0 6px;">×</button>`:'<span style="width:24px;"></span>'}</div>`).join('');
    const catRows=cats.map(c=>`<div style="display:flex;gap:6px;align-items:center;margin:3px 0;"><input data-ren-cat="${esc(c)}" value="${esc(c)}" style="flex:1;font-size:12px;"><select data-move-cat="${esc(c)}" style="font-size:11px;max-width:150px;"><option value="">Déplacer vers…</option>${tabOpts}</select></div>`).join('');
    const modelRows=opts.map(o=>{const cur=(CONFIG.tabOv&&CONFIG.tabOv[o.value])||KOF[o.value];return `<div style="display:flex;gap:6px;align-items:center;margin:2px 0;"><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(o.textContent.trim())}</span><select data-mv="${esc(o.value)}" style="font-size:11px;max-width:130px;">${allTabs.map(t=>`<option value="${esc(t)}"${cur===t?' selected':''}>${esc(tn(t))}</option>`).join('')}</select><input data-mc="${esc(o.value)}" list="mgCats" value="${esc(GLAB[o.value])}" style="width:120px;font-size:11px;"></div>`;}).join('');
    const extrasNew='<div style="display:flex;gap:6px;margin:6px 0;"><input id="mgNewTab" placeholder="Nouvel onglet" style="flex:1;font-size:12px;"><button type="button" id="mgAddTabBtn" class="mini">Ajouter</button></div>';
    grid.insertAdjacentHTML('beforeend',`<details class="mg-manage" id="mgManage"${window.mgOpen?' open':''} style="margin-top:8px;font-size:12px;"><summary style="cursor:pointer;font-weight:700;">Gérer les onglets et catégories</summary><div style="font-weight:700;margin-top:8px;">Onglets</div>${tabRows}${extrasNew}<div style="font-weight:700;margin-top:8px;">Catégories</div>${catRows||'<em>Aucune</em>'}<div style="color:#666;margin:4px 0;">Pour créer une catégorie, tape un nouveau nom dans la colonne « Catégorie » d'un modèle ci-dessous.</div><div style="font-weight:700;margin-top:8px;">Modèles</div><datalist id="mgCats">${cats.map(c=>`<option value="${esc(c)}">`).join('')}</datalist>${modelRows}</details>`);
    grid.onchange=e=>{const t=e.target,d=t.dataset; CONFIG.tabOv=CONFIG.tabOv||{}; CONFIG.grpOv=CONFIG.grpOv||{}; CONFIG.tabRen=CONFIG.tabRen||{};
      const each=(cat,fn)=>Object.keys(GLAB).forEach(v=>{if(GLAB[v]===cat)fn(v);});
      if(d.mv) CONFIG.tabOv[d.mv]=t.value;
      else if(d.mc){const v=t.value.trim(); if(!v) return; CONFIG.grpOv[d.mc]=v;}
      else if(d.renCat){const nv=t.value.trim(); if(!nv||nv===d.renCat) return; each(d.renCat,v=>{CONFIG.grpOv[v]=nv;});}
      else if(d.moveCat){if(!t.value) return; each(d.moveCat,v=>{CONFIG.tabOv[v]=t.value;});}
      else if(d.renTab){const nv=t.value.trim(); if(nv) CONFIG.tabRen[d.renTab]=nv; else delete CONFIG.tabRen[d.renTab];}
      else return;
      save(); initInputs();};
    grid.onclick=e=>{const t=e.target; if(document.body.classList.contains('tab-gallery')&&t.closest&&t.closest('.mg-panel button[data-val]')){document.querySelector('.ptab[data-ptab="reglages"]').click();return;} if(t.dataset&&t.dataset.mvopen){const mg=document.getElementById('mgManage'); mg.open=true; window.mgOpen=true; const row=mg.querySelector('[data-mv="'+t.dataset.mvopen+'"]'); if(row){row.parentElement.scrollIntoView({block:'center'}); row.focus();} return;} if(t.id==='mgAddTabBtn'){const v=document.getElementById('mgNewTab').value.trim(); if(!v||DEF_TABS.includes(v)||EXTRA.includes(v)) return; CONFIG.tabsExtra=[...EXTRA,v]; save(); initInputs();} else if(t.dataset&&t.dataset.rmTab){const n=t.dataset.rmTab; CONFIG.tabsExtra=EXTRA.filter(x=>x!==n); CONFIG.tabOv=CONFIG.tabOv||{}; Object.keys(CONFIG.tabOv).forEach(k=>{if(CONFIG.tabOv[k]===n) delete CONFIG.tabOv[k];}); save(); initInputs();}};
    if(!grid.dataset.mgT){grid.dataset.mgT=1; grid.addEventListener('toggle',e=>{if(e.target.id==='mgManage') window.mgOpen=e.target.open;},true);}
    grid.querySelectorAll('.mg-tab').forEach(t=>t.addEventListener('click',()=>showTab(t.dataset.tab)));
    document.getElementById('mgSearch').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();
      grid.querySelectorAll('.mg-panel').forEach(p=>{if(q)p.hidden=false;else p.hidden=p.dataset.tab!==(grid.querySelector('.mg-tab.active')||{}).dataset.tab;});
      grid.querySelectorAll('.mg-panel button').forEach(b=>{b.style.display=!q||b.textContent.toLowerCase().includes(q)?'':'none';});
      grid.querySelectorAll('.mg-grp').forEach(h=>{let n=h.nextElementSibling,vis=false;while(n&&n.tagName==='BUTTON'){if(n.style.display!=='none')vis=true;n=n.nextElementSibling;}h.style.display=vis?'':'none';});});
    grid.querySelectorAll('.mg-panel button[data-val]').forEach(b=>b.addEventListener('click',()=>{sel.value=b.dataset.val;sel.dispatchEvent(new Event('change'));}));}
  document.getElementById('pageVariant').innerHTML=PAGE_GROUPS.map(([g,opts])=>`<optgroup label="${g}">${opts.map(([val,lbl])=>`<option value="${val}">${lbl}</option>`).join('')}</optgroup>`).join('');
  document.getElementById('coverVariant').innerHTML=COVER_GROUPS.map(([g,opts])=>`<optgroup label="${g}">${opts.map(([val,lbl])=>`<option value="${val}">${lbl}</option>`).join('')}</optgroup>`).join('');
}
function refreshControls(){
  const d=SLIDES[cur]||{};
  document.getElementById('model').value=d.type==='cover'?`cover|${d.variant||'classic'}`:(d.type==='page'?`page|${PAGES[d.variant]?d.variant:'1a'}`:(d.type||'texte'));
  const ck=document.getElementById('checksRow'); const isChk=d.type==='cover'&&d.variant==='m06';
  if(ck){ck.style.display=isChk?'flex':'none'; if(isChk) document.getElementById('checksTa').value=(d.checks||['Devis signé','Acompte reçu','Brief validé']).join('\n');}
  const gr=document.getElementById('modelGrid'); if(gr){gr.querySelectorAll('.mg-panel button').forEach(b=>b.classList.toggle('active',b.dataset.val===document.getElementById('model').value));const act=gr.querySelector('.mg-panel button.active'); if(act) showTab(act.closest('.mg-panel').dataset.tab);}
  document.getElementById('bgFit').value=d.bgFit||'cover';
  refreshRoleDots();

  document.getElementById('delSlide').disabled=SLIDES.length<=1;
  const isCover=d.type==='cover';
  const cr=document.getElementById('coverRow'); if(cr) cr.style.display='none';
  if(isCover){const cv=document.getElementById('coverVariant'); if(cv) cv.value=d.variant||'classic';}
  const isPage=d.type==='page';
  ['accRow','accHint'].forEach(id=>{const e=document.getElementById(id); if(e) e.style.display=isPage?'':'none';});
  if(isPage){
    const pv=PAGES[d.variant]?d.variant:'1a';
    document.getElementById('pageVariant').value=pv;
    const ac=accSecondaire(d.accent||PAGE_ACC_DEF[pv])?'secondaire':'principale';
    document.querySelectorAll('.accbtn').forEach(b=>b.classList.toggle('active',b.dataset.acc===ac));
  }
  const isTplCover=isCover && d.variant && d.variant!=='classic';
  const sup=posSupported(d.type) && !isTplCover;
  const dp=d.pos||DEFAULT_POS[d.type]||'ml';
  const so=document.getElementById('scrimOp'),st=document.getElementById('scrimTone');
  if(so)so.value=(d.scrimOpacity!=null)?d.scrimOpacity:0.72;
  if(st)st.value=d.scrimTone||'light';
  syncVisuel(d);
  const mu=document.getElementById('moveUp'),md=document.getElementById('moveDown');
  if(mu)mu.disabled=cur===0; if(md)md.disabled=cur===SLIDES.length-1;
}
document.getElementById('grid-on').addEventListener('change',e=>{CONFIG.grid=e.target.checked;buildSlides();save();});
