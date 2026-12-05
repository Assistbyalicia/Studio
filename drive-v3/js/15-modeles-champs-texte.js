/* Champs texte de chaque modèle hors couvertures : t = champ du titre, x = champ du texte.
   Au changement de modèle, le titre et le texte visibles sont repris dans les champs du nouveau modèle. */
const TEXT_FIELDS={
  texte:{t:['title'],x:['text']}, liste:{t:['listTitle'],x:[]}, checklist:{t:['listTitle'],x:[]},
  process:{t:['processTitle'],x:[]}, citation:{t:['quote'],x:['author']}, stat:{t:['label'],x:['source']},
  avap:{t:['avapTitle'],x:['before']}, split:{t:['topText'],x:['bottomText']}, comparaison:{t:['compTitle'],x:[]},
  faq:{t:[],x:[]}, faqsplit:{t:['question'],x:['answer']}, miniblog:{t:['mbTitle'],x:['mbText']},
  anecdote:{t:['anecText'],x:['anecEnd']}, note:{t:['lead'],x:['text']}, resultat:{t:['label'],x:['quote']},
  cta:{t:['ctaTitle'],x:['ctaSub']}, ctaFollow:{t:['ctaTitle'],x:['ctaSub']}, ctaQuestion:{t:['question'],x:['etToi']},
  imsg:{t:[],x:[]}, google:{t:[],x:[]}, igdm:{t:[],x:[]}
};
const PAGE_TEXT={
  '1a':{t:['p1a_t1'],x:['p1a_txt']}, '2f':{t:['p2f_p1'],x:['p2f_p2']}, '1m':{t:['p1m_t1'],x:['p1m_t2']},
  '1b':{t:['p1b_t1'],x:['p1b_txt']}, '1i':{t:['p1i_t1'],x:['p1i_txt']}, '1o':{t:['p1o_q'],x:['p1o_a']},
  '1e':{t:['p1e_t'],x:['p1e_txt']}, '2d':{t:['p2d_titre'],x:['p2d_txt']}, '2e':{t:['p2e_titre'],x:['p2e_txt']},
  '1j':{t:['p1j_t1'],x:['p1j_prompt']}, '1f':{t:['p1f_t1'],x:['p1f_t2']}, '1g':{t:['p1g_avant'],x:['p1g_apres']},
  '1h':{t:['p1h_t1'],x:['p1h_t2']}, '1q':{t:['p1q_t1'],x:['p1q_t2']}, '1p':{t:['p1p_t1'],x:['p1p_t2']},
  '1n':{t:['p1n_mot'],x:['p1n_def']}, '1d':{t:['p1d_t1'],x:['p1d_t2']}, '1c':{t:['p1c_q'],x:['p1c_aut']},
  '1l':{t:['p1l_q'],x:['p1l_nom']}, '1k':{t:['p1k_t1'],x:['p1k_t2']}, '1r':{t:['p1r_t1'],x:['p1r_txt']},
  '1s':{t:['p1s_t'],x:[]}, '1t':{t:['p1t_t1'],x:['p1t_t2']}, '2g':{t:['p2g_t1'],x:['p2g_txt']},
  '2c':{t:['p2c_t1'],x:['p2c_t2']}, '2a':{t:['p2a_nom'],x:['p2a_txt']}, '2b':{t:['p2b_t1'],x:['p2b_t2']},
  'tx':{t:['ptx_t1'],x:['ptx_txt']}, 'nt':{t:['pnt_lead'],x:['pnt_txt']}, 'ab':{t:['pab_t1'],x:['pab_txt']},
  '3h':{t:['p3h_big'],x:['p3h_suite']}, '3a':{t:['p3a_t1'],x:['p3a_t2']}, '3b':{t:['p3b_t1'],x:['p3b_t2']},
  '3g':{t:['p3g_t1'],x:['p3g_t2']}, '3d':{t:['p3d_t1'],x:['p3d_t2']}, '3c':{t:['p3c_t'],x:['p3c_nom']},
  '3f':{t:['p3f_nom'],x:['p3f_px']}, '3e':{t:['p3e_big'],x:['p3e_txt']}, 'pp':{t:['pp_t'],x:['pp_txt']},
  'im':{t:['im_t'],x:['im_em']}, 'cm':{t:['cm_t1'],x:['cm_t4']}
};
/* Pastille d'un modèle : le champ de la pastille (page : tag ; couverture : eyebrow pre). */
function pillOf(d){ if(!d) return null; if(d.type==='page') return PAGE_TAG[d.variant]||null; if(d.type==='cover'){const m=COVER_MAP[d.variant||'classic']; return (m&&m.pre&&m.pre[0])||null;} return null; }
const PAGE_TAG={'1m':'p1m_tag','1k':'p1k_tag','1r':'p1r_tag','2g':'p2g_tag','3f':'p3f_tag','3c':'p3c_tag'};
function textFieldsOf(d){ if(!d) return null; return d.type==='page' ? (PAGE_TEXT[d.variant]||null) : (TEXT_FIELDS[d.type]||null); }

document.getElementById('model').addEventListener('change',e=>{
  const d=SLIDES[cur], v=e.target.value, old=Object.assign({},d);
  if(v.startsWith('cover|')){const nv=v.slice(6);
    if(d.type==='cover'){const canon=coverExtract(d); d.variant=nv; coverApply(d,canon);}
    else{d.type='cover'; d.variant=nv; if(nv!=='classic' && !COVERS[nv]) migreCouverture(d);}
  } else if(v.startsWith('page|')){const nv=v.slice(5); d.type='page'; d.variant=PAGES[nv]?nv:'1a';}
  else{d.type=v;
    if(d.type==='page' && !PAGES[d.variant]) d.variant='1a';
    if(d.type==='cover' && d.variant && d.variant!=='classic' && !COVERS[d.variant]) migreCouverture(d);}
  const _m08t=[old.m08_pre,old.m08_acc,old.m08_fin].filter(Boolean).join(' ');
  let _pt,_px; if(old.type==='page'){const op='p'+old.variant; _pt=old[op+'_t2']??old[op+'_t1']??(old.variant==='pp'?old.pp_t:undefined); _px=old[op+'_txt']??(old.variant==='pp'?old.pp_txt:undefined);}
  const t0=old.title??old.ctaTitle??old.listTitle??(_m08t||undefined)??_pt, x0=old.text??old.sub??old.ctaSub??old.m08_sub??_px??undefined;
  const FNEW=textFieldsOf(d), FOLD=textFieldsOf(old);
  const mv=(o,keys)=>(keys||[]).map(k=>o[k]).find(x=>x!=null&&String(x).trim()!=='');
  const T0=FOLD?mv(old,FOLD.t):undefined, X0=FOLD?mv(old,FOLD.x):undefined;
  const t1=T0!=null?T0:t0, x1=X0!=null?X0:x0;
  /* Pastille (tag) des pages : reprise d'un modèle à l'autre comme le titre. */
  if(FNEW){
    if(t1!=null) (FNEW.t||[]).slice(0,1).forEach(k=>{d[k]=t1;});
    if(x1!=null) (FNEW.x||[]).slice(0,1).forEach(k=>{d[k]=x1;});
  }
  else if(d.type==='cover'){ if(old.type!=='cover' && (t1!=null||x1!=null)) coverApply(d,{pre:'',before:t1||'',accent:'',after:'',sub:x1||''}); }
  else {d.title??=t0; d.text??=x0;}
  { const pO=pillOf(old), pN=pillOf(d);
    if(pN){ const tv=pO?mv(old,[pO]):undefined; if(tv!=null) d[pN]=tv; } }
  Object.keys(old).forEach(k=>{if(d[k]===undefined&&typeof old[k]==='string'&&!/^(type|variant|bg|pos|accent|scrim|id$)/.test(k))d[k]=old[k];});
  buildSlides();save();});
document.getElementById('pageVariant').addEventListener('change',e=>{const d=SLIDES[cur];d.variant=e.target.value;delete d.accent;buildSlides();save();});
document.querySelectorAll('.accbtn').forEach(b=>b.addEventListener('click',()=>{const d=SLIDES[cur];if(d.type!=='page')return;d.accent=b.dataset.acc;buildSlides();save();}));
function syncFmt(){document.querySelectorAll('.fmtbtn').forEach(b=>b.classList.toggle('active',b.dataset.fmt===(CONFIG.format||'4:5')));}
document.querySelectorAll('.fmtbtn').forEach(b=>b.addEventListener('click',()=>{CONFIG.format=b.dataset.fmt;buildSlides();save();syncFmt();}));
syncFmt();
document.getElementById('blkSw').addEventListener('click',e=>{const b=e.target.closest('[data-sw]'); if(!b||!selBlk) return; blkOf(selBlk.k).c=b.dataset.sw; buildSlides(); save();});
document.getElementById('blkColor').addEventListener('input',e=>{if(!selBlk)return; blkOf(selBlk.k).c=e.target.value; buildSlides(); save();});document.getElementById('blkBg').addEventListener('input',e=>{if(!selBlk)return; const b=blkOf(selBlk.k); b.bg=e.target.value; delete b.nopill; buildSlides(); save(); syncBlk();});document.querySelectorAll('[data-psw]').forEach(btn=>btn.addEventListener('click',()=>{if(!selBlk)return; const b=blkOf(selBlk.k); b.bg=btn.dataset.psw; delete b.nopill; buildSlides(); save(); syncBlk();}));document.getElementById('blkPillOff').addEventListener('click',()=>{if(!selBlk)return; const b=blkOf(selBlk.k); if(b.nopill) delete b.nopill; else b.nopill=true; buildSlides(); save(); syncBlk();}); ['blkTaL','blkTaC','blkTaR'].forEach(btn=>{const el=document.getElementById(btn); if(el) el.addEventListener('click',()=>{if(!selBlk)return; const val=el.dataset.ta; const b=blkOf(selBlk.k); if(b.ta===val) delete b.ta; else b.ta=val; buildSlides(); save(); syncBlk();});});
document.getElementById('blkFont').addEventListener('change',e=>{if(!selBlk)return; blkOf(selBlk.k).f=e.target.value||undefined; buildSlides(); save();});
document.getElementById('blkSize').addEventListener('focus',e=>setTimeout(()=>e.target.select(),0));
document.getElementById('blkSize').addEventListener('change',e=>{if(!selBlk)return; const v=parseFloat(e.target.value); if(v) blkOf(selBlk.k).s=v; else delete blkOf(selBlk.k).s; buildSlides(); save();});
document.getElementById('blkLh').addEventListener('focus',e=>setTimeout(()=>e.target.select(),0));
document.getElementById('blkLh').addEventListener('change',e=>{if(!selBlk)return; const v=parseFloat(String(e.target.value).replace(',','.')); if(v>0) blkOf(selBlk.k).lh=v; else delete blkOf(selBlk.k).lh; buildSlides(); save();});
function pasBloc(cle,delta){
  if(!selBlk) return; { const lb=(SLIDES[selBlk.si].blk||{})[selBlk.k]; if(lb&&lb.lock) return; }
  const b=blkOf(selBlk.k);
  const el=document.querySelector('#sl'+selBlk.si+' .tb[data-blk="'+selBlk.k+'"]');
  const cs=el?getComputedStyle(el):null;
  const fs=cs?parseFloat(cs.fontSize):40;
  if(cle==='s') b.s=Math.max(8,Math.round((b.s||fs)+delta));
  if(cle==='w') b.w=Math.max(40,Math.round((b.w||(el?el.offsetWidth:300))+delta*10));
  if(cle==='h') b.h=Math.max(20,Math.round((b.h||(el?el.offsetHeight:100))+delta*10));
  if(cle==='lh') b.lh=Math.max(0.6,Math.round(((b.lh||(cs?parseFloat(cs.lineHeight)/fs:1.14))+delta*0.05)*100)/100);
  buildSlides(); save();
}
document.querySelectorAll('[data-pas]').forEach(btn=>btn.addEventListener('click',()=>{const [c,d]=btn.dataset.pas.split(':'); pasBloc(c,+d);}));
(function(){
const pk=document.getElementById('blkPick');
const el=k=>document.querySelector('#sl'+cur+' .tb[data-blk="'+k+'"]');
pk.addEventListener('mouseover',e=>{const b=e.target.closest('[data-bk]'); if(!b) return; const x=el(b.dataset.bk); if(x) x.classList.add('tb-hl');});
pk.addEventListener('mouseout',e=>{const b=e.target.closest('[data-bk]'); if(!b) return; const x=el(b.dataset.bk); if(x) x.classList.remove('tb-hl');});
pk.addEventListener('click',e=>{const ey=e.target.closest('[data-eye],[data-lock]'); if(ey){const d=SLIDES[cur]; d.blk=d.blk||{}; const kk=ey.dataset.eye||ey.dataset.lock; d.blk[kk]=d.blk[kk]||{}; if(ey.dataset.eye) d.blk[kk].hide=!d.blk[kk].hide; else d.blk[kk].lock=!d.blk[kk].lock; buildSlides(); save(); syncBlk(); return;}
 const b=e.target.closest('[data-bk]'); if(!b) return; const k=b.dataset.bk; if(e.shiftKey){MSEL=MSEL.includes(k)?MSEL.filter(x=>x!==k):[...MSEL,k]; syncBlk(); return;} MSEL=[k]; const x=el(k); selBlk={si:cur,k}; syncBlk(); document.querySelectorAll('.tb.tb-on').forEach(y=>y.classList.remove('tb-on')); if(x){x.classList.add('tb-on');}});
})();
['blkZoom','blkPX','blkPY'].forEach(function(id){document.getElementById(id).addEventListener('change',function(){const dd=SLIDES[cur]; const v=parseFloat(document.getElementById(id).value)||0;if(id==='blkZoom') dd.bgZ=Math.max(1,Math.min(4,v/100)); if(id==='blkPX') dd.bgX=Math.max(0,Math.min(100,v)); if(id==='blkPY') dd.bgY=Math.max(0,Math.min(100,v));buildSlides(); save();});});
document.getElementById('blkH').addEventListener('focus',e=>setTimeout(()=>e.target.select(),0));
document.getElementById('blkH').addEventListener('change',e=>{if(!selBlk)return; const v=parseFloat(e.target.value); if(v) blkOf(selBlk.k).h=v; else delete blkOf(selBlk.k).h; buildSlides(); save();});
document.getElementById('blkW').addEventListener('focus',e=>setTimeout(()=>e.target.select(),0));
document.getElementById('blkW').addEventListener('change',e=>{if(!selBlk)return; const v=parseFloat(e.target.value); if(v) blkOf(selBlk.k).w=v; else delete blkOf(selBlk.k).w; buildSlides(); save();});
document.getElementById('blkReset').addEventListener('click',()=>{if(!selBlk)return; const d=SLIDES[selBlk.si]; if(d.blk) delete d.blk[selBlk.k]; { const bs=d.baseSize&&d.baseSize[selBlk.k]; if(bs){ d.blk=d.blk||{}; d.blk[selBlk.k]=Object.assign({},bs); } } buildSlides(); save(); syncBlk();});
document.getElementById('coverVariant').addEventListener('change',e=>{const d=SLIDES[cur];const canon=coverExtract(d);d.variant=e.target.value;coverApply(d,canon);buildSlides();save();});
document.getElementById('checksTa').addEventListener('input',e=>{const d=SLIDES[cur]; d.checks=e.target.value.split('\n').map(x=>x.trim()).filter(Boolean); buildSlides(); save();});
document.getElementById('planche').onclick=()=>{document.body.classList.toggle('planche');document.getElementById('planche').textContent=document.body.classList.contains('planche')?'◧ Revenir à l\'éditeur':'▦ Vue planche (toutes les slides)';};
document.getElementById('addSlide').onclick=()=>{SLIDES.splice(cur+1,0,{type:'page',variant:'tx'});cur++;buildSlides();save();};
document.getElementById('importClear').onclick=()=>{const ta=document.getElementById('importText');ta.value='';document.getElementById('importConfirm').textContent='';ta.focus();};
document.getElementById('importBtn').onclick=()=>{
  const ta=document.getElementById('importText'), conf=document.getElementById('importConfirm');
  const raw=(ta.value||'').replace(/\r/g,'');
  const blocks=raw.split(/\n\s*\n/).map(b=>b.trim()).filter(Boolean);
  if(!blocks.length){conf.textContent='Colle d’abord du texte.';setTimeout(()=>{conf.textContent='';},2600);return;}
  const news=blocks.map(b=>{
    const lines=b.split('\n').map(l=>l.trim()).filter(Boolean);
    const title=lines.shift()||'';
    return {type:'page',variant:'tx',ptx_t1:title,ptx_t2:'',ptx_em:'',ptx_txt:lines.join('\n')};
  });
  SLIDES.splice(cur+1,0,...news);
  cur+=1;
  buildSlides();save();
  ta.value='';
  conf.textContent=news.length+' slide'+(news.length>1?'s':'')+' ajoutée'+(news.length>1?'s':'')+' ✓';
  setTimeout(()=>{conf.textContent='';},2800);
};
document.getElementById('dupSlide').onclick=()=>{SLIDES.splice(cur+1,0,JSON.parse(JSON.stringify(SLIDES[cur])));cur++;buildSlides();save();};
document.getElementById('delSlide').onclick=()=>{if(SLIDES.length>1){SLIDES.splice(cur,1);if(cur>SLIDES.length-1)cur=SLIDES.length-1;buildSlides();save();}};
document.getElementById('bgFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const d=SLIDES[cur];if((f.type||'').indexOf('video')===0){if(d.video){try{URL.revokeObjectURL(d.video);}catch(_){}}d.video=URL.createObjectURL(f);delete d.bg;buildSlides();save();}else{const r=new FileReader();r.onload=()=>{if(d.video){try{URL.revokeObjectURL(d.video);}catch(_){}}delete d.video;d.bg=r.result;buildSlides();save();};r.readAsDataURL(f);}e.target.value='';};
document.getElementById('bgFit').addEventListener('change',e=>{SLIDES[cur].bgFit=e.target.value;buildSlides();save();});
document.getElementById('bgRemove').onclick=()=>{const d=SLIDES[cur];if(d.video){try{URL.revokeObjectURL(d.video);}catch(_){}}delete d.bg;delete d.video;buildSlides();save();};
document.getElementById('reset').onclick=()=>{if(confirm('Effacer tes corrections et revenir au contenu généré ?')){localStorage.removeItem(STORE_KEY);location.reload();}};
function moveSlide(dir){const j=cur+dir;if(j<0||j>=SLIDES.length)return;const t=SLIDES[cur];SLIDES[cur]=SLIDES[j];SLIDES[j]=t;cur=j;buildSlides();save();}
document.getElementById('moveUp').onclick=()=>moveSlide(-1);
document.getElementById('moveDown').onclick=()=>moveSlide(1);
document.getElementById('scrimOp').addEventListener('input',e=>{SLIDES[cur].scrimOpacity=+e.target.value;buildSlides();save();});
document.getElementById('scrimOpR').addEventListener('input',e=>{SLIDES[cur].scrimOpacity=+e.target.value; const so=document.getElementById('scrimOp'); if(so) so.value=e.target.value; buildSlides(); save();});
function syncVisuel(d){
  const g=id=>document.getElementById(id);
  if(!g('scrimColor'))return;
  g('scrimColor').value=d.scrimColor||'#000000';
  const sb=(d.blk&&d.blk.slot)||{}, pb=(d.blk&&d.blk.photo)||{};
  g('vsSlotW').value=sb.w||''; g('vsSlotH').value=sb.h||'';
  g('vsPhotoW').value=pb.w||''; g('vsPhotoH').value=pb.h||'';
  g('vsZoom').value=d.bgZ||1; g('vsPX').value=d.bgX??50; g('vsPY').value=d.bgY??50;
}
function setBlkVal(k,prop,val){const d=SLIDES[cur]; d.blk=d.blk||{}; d.blk[k]=d.blk[k]||{}; if(val===''||isNaN(+val)) delete d.blk[k][prop]; else d.blk[k][prop]=+val; buildSlides(); save(); syncVisuel(SLIDES[cur]);}
[['vsSlotW','slot','w'],['vsSlotH','slot','h'],['vsPhotoW','photo','w'],['vsPhotoH','photo','h']].forEach(([id,k,p])=>document.getElementById(id).addEventListener('change',e=>setBlkVal(k,p,e.target.value)));
document.getElementById('vsZoom').addEventListener('input',e=>{SLIDES[cur].bgZ=+e.target.value; buildSlides(); save();});
document.getElementById('vsPX').addEventListener('input',e=>{SLIDES[cur].bgX=+e.target.value; buildSlides(); save();});
document.getElementById('vsPY').addEventListener('input',e=>{SLIDES[cur].bgY=+e.target.value; buildSlides(); save();});
document.getElementById('scrimColor').addEventListener('input',e=>{SLIDES[cur].scrimColor=e.target.value; buildSlides(); save();});
function paintVoile(){['voilePal','voilePalR'].forEach(id=>{const w=document.getElementById(id);if(!w)return;w.innerHTML='';(CONFIG.palette&&CONFIG.palette.length?CONFIG.palette:PALETTE).forEach(c=>{const b=document.createElement('button');b.className='mini';b.title=c;b.style.cssText='width:26px;height:26px;padding:0;border-radius:6px;border:1px solid #0002;background:'+c+';';b.onclick=()=>{SLIDES[cur].scrimColor=c;const sc=document.getElementById('scrimColor'); if(sc) sc.value=c;buildSlides();save();};w.appendChild(b);});});}
paintVoile();
let clipBlk=null;
document.getElementById('blkCopy').addEventListener('click',()=>{if(!selBlk){confirmEl.textContent='Clique d’abord sur un bloc à copier.';return;}const b=blkOf(selBlk.k)||{};clipBlk={};['c','f','s','lh','w','h','bg'].forEach(k=>{if(b[k]!=null)clipBlk[k]=b[k];});});
document.getElementById('blkPaste').addEventListener('click',()=>{if(!clipBlk){confirmEl.textContent='Copie d’abord les réglages d’un bloc.';return;} if(!selBlk){confirmEl.textContent='Clique sur le bloc où coller les réglages.';return;}const b=blkOf(selBlk.k);Object.assign(b,clipBlk);buildSlides();save();syncBlk();});
document.getElementById('blkFullReset').addEventListener('click',()=>{if(!selBlk){confirmEl.textContent='Clique d’abord sur un bloc, ou choisis-le dans « Bloc ».';return;} const d=SLIDES[selBlk.si]; if(d.blk) delete d.blk[selBlk.k]; delete d[selBlk.k]; { const bs=d.baseSize&&d.baseSize[selBlk.k]; if(bs){ d.blk=d.blk||{}; d.blk[selBlk.k]=Object.assign({},bs); } } if(selBlk.k==='photo'){delete d.bgX;delete d.bgY;delete d.bgZ;} buildSlides(); save(); syncBlk();});
document.getElementById('blkSlideReset').addEventListener('click',()=>{if(!confirm('Remettre toute la slide à la taille de base ? Les tailles personnalisées des blocs seront perdues.'))return; const d=SLIDES[cur]; Object.entries(d.blk||{}).forEach(([k,b])=>{if(b&&typeof b==='object'){const bs=(d.baseSize&&d.baseSize[k]); if(bs){b.w=bs.w;b.h=bs.h;}else{delete b.w;delete b.h;}}}); buildSlides(); save(); syncBlk();});
function signalDebord(){const sl=document.querySelectorAll('.slide')[cur];if(!sl)return;const s=sl.getBoundingClientRect();let n=0;sl.querySelectorAll('.tb').forEach(b=>{const q=b.getBoundingClientRect();const out=q.right>s.right+2||q.bottom>s.bottom+2||q.left<s.left-2||q.top<s.top-2;b.classList.toggle('tb-debord',out);if(out)n++;});const el=document.getElementById('debordInfo');if(el)el.textContent=n?n+' bloc(s) dépassent la diapo':'';}
setInterval(()=>{const ph=!!(selBlk&&selBlk.k==='photo');['blkCopy','blkPaste'].forEach(id=>{const b=document.getElementById(id);if(b)b.style.display=ph?'none':'';});},300);
(function(){const r=document.getElementById('rythme');if(r&&!document.getElementById('debordInfo')){const sp=document.createElement('div');sp.id='debordInfo';sp.style.cssText='font-size:12px;color:#ff4757;min-height:14px;';r.after(sp);}setInterval(signalDebord,800);})();
document.getElementById('vsSizeReset').addEventListener('click',()=>{if(!selBlk)return;const d=SLIDES[selBlk.si];const b=blkOf(selBlk.k); if(!b)return; const bs=(d.baseSize&&d.baseSize[selBlk.k]); if(bs){b.w=bs.w;b.h=bs.h;}else{delete b.w; delete b.h;} buildSlides(); save(); syncVisuel(SLIDES[cur]);});
document.getElementById('scrimTone').addEventListener('change',e=>{SLIDES[cur].scrimTone=e.target.value;buildSlides();save();});

/* ---------- navigation ---------- */
/* Titres équilibrés (07/11/2026) : tout texte de 56 px ou plus, pages sur mesure comprises, se répartit en lignes
   de longueur voisine. Plus de mot seul qui prend toute la dernière ligne. text-wrap-style seulement : le raccourci
   text-wrap:balance annulerait le white-space:nowrap des titres prévus sur une seule ligne. */
function equilibrerTitres(){document.querySelectorAll('.slide *').forEach(e=>{const s=getComputedStyle(e);if(s.display!=='inline'&&parseFloat(s.fontSize)>=56&&e.textContent.trim()&&!(e.parentElement&&e.parentElement.style.textWrapStyle==='balance'))e.style.textWrapStyle='balance';});}
document.addEventListener('keydown',e=>{const t=e.target; if(t.isContentEditable||(t.closest&&t.closest('input,textarea,select,[contenteditable="true"]')))return; if(e.key==='ArrowRight'&&cur<SLIDES.length-1){e.preventDefault();go(cur+1);} else if(e.key==='ArrowLeft'&&cur>0){e.preventDefault();go(cur-1);}});
function go(n){equilibrerTitres();stage.querySelectorAll('.slide').forEach((s,i)=>s.classList.toggle('on',i===n));cur=n;cntEl.textContent=(n+1)+' / '+SLIDES.length;nameEl.textContent=nomSlide(SLIDES[n]);prevB.disabled=n===0;nextB.disabled=n===SLIDES.length-1;confirmEl.textContent='';refreshControls();}
prevB.onclick=()=>go(cur-1);
nextB.onclick=()=>go(cur+1);

/* ---------- export PNG ---------- */
document.getElementById('dlPng').onclick=async()=>{
  const slide=document.getElementById('sl'+cur), btn=document.getElementById('dlPng');
  btn.disabled=true;btn.textContent='Génération...';confirmEl.textContent='';
  try{
    await document.fonts.ready;
    const canvas=await html2canvas(slide,{scale:3,width:FORMATS[CONFIG.format].dw,height:FORMATS[CONFIG.format].dh,useCORS:true,allowTaint:true,backgroundColor:null,logging:false});
    var dlNom=(()=>{try{var v=document.getElementById('gdNom');return(v&&v.value.trim())||localStorage.getItem('studio-gdrive-nom')||'slide';}catch(e){return'slide';}})().replace(/[\\\/:*?"<>|]/g,'-');
    const a=document.createElement('a');a.download=dlNom+(cur>0?' & '+(cur+1):'')+'.png';a.href=canvas.toDataURL('image/png');a.click();
    confirmEl.textContent='✓ '+canvas.width+' × '+canvas.height+' px';
  }catch(e){confirmEl.textContent='Erreur : '+e.message;}
  btn.disabled=false;btn.textContent='⬇ Seulement cette slide (PNG)';
};
document.getElementById('dlCover').onclick=async()=>{
  const btn=document.getElementById('dlCover'), saveCur=cur;
  btn.disabled=true; btn.textContent='Génération...'; confirmEl.textContent='';
  try{
    go(0);
    const slide=document.getElementById('sl0'); slide.classList.add('no-pagination');
    await document.fonts.ready; await new Promise(r=>setTimeout(r,140));
    const canvas=await html2canvas(slide,{scale:3,width:FORMATS[CONFIG.format].dw,height:FORMATS[CONFIG.format].dh,backgroundColor:null,useCORS:true,allowTaint:true,logging:false});
    slide.classList.remove('no-pagination');
    const a=document.createElement('a');a.download='cover-linkedin.png';a.href=canvas.toDataURL('image/png');a.click();
    confirmEl.textContent='✓ Cover LinkedIn '+canvas.width+' × '+canvas.height+' px';
  }catch(e){confirmEl.textContent='Erreur : '+e.message;}
  go(saveCur); btn.disabled=false; btn.textContent='⬇ Cover LinkedIn (PNG, sans pagination)';
};

/* ---------- export PNG : toutes les slides ---------- */
document.getElementById('dlAll').onclick=async()=>{
  const btn=document.getElementById('dlAll'); const saveCur=cur;
  btn.disabled=true; confirmEl.textContent='';
  try{
    await document.fonts.ready;
    for(let i=0;i<SLIDES.length;i++){
      go(i); await new Promise(r=>setTimeout(r,140));
      const canvas=await html2canvas(document.getElementById('sl'+i),{scale:3,width:FORMATS[CONFIG.format].dw,height:FORMATS[CONFIG.format].dh,backgroundColor:null,useCORS:true,allowTaint:true,logging:false});
      var dlNomAll=(()=>{try{var v=document.getElementById('gdNom');return(v&&v.value.trim())||localStorage.getItem('studio-gdrive-nom')||'slide';}catch(e){return'slide';}})().replace(/[\\\/:*?"<>|]/g,'-');
      const a=document.createElement('a');a.download=dlNomAll+(i>0?' & '+(i+1):'')+'.png';a.href=canvas.toDataURL('image/png');a.click();
      btn.textContent='Génération '+(i+1)+'/'+SLIDES.length+'...';
      await new Promise(r=>setTimeout(r,300));
    }
    confirmEl.textContent='✓ '+SLIDES.length+' PNG téléchargés';
  }catch(e){confirmEl.textContent='Erreur : '+e.message;}
  go(saveCur); btn.disabled=false; btn.textContent='⬇ Toutes les slides en PNG';
};
document.getElementById('dlPdf').onclick=async()=>{
  if(!window.jspdf||!window.jspdf.jsPDF){confirmEl.textContent='Bibliothèque PDF non chargée.';return;}
  const {jsPDF}=window.jspdf; const btn=document.getElementById('dlPdf'), saveCur=cur;
  btn.disabled=true; confirmEl.textContent='';
  try{
    await document.fonts.ready;
    const pdf=new jsPDF({orientation:'portrait',unit:'px',format:[FORMATS[CONFIG.format].w,FORMATS[CONFIG.format].h]});
    for(let i=0;i<SLIDES.length;i++){
      go(i); await new Promise(r=>setTimeout(r,140));
      const canvas=await html2canvas(document.getElementById('sl'+i),{scale:3,width:FORMATS[CONFIG.format].dw,height:FORMATS[CONFIG.format].dh,useCORS:true,allowTaint:true,logging:false});
      if(i>0) pdf.addPage([FORMATS[CONFIG.format].w,FORMATS[CONFIG.format].h],'portrait');
      pdf.addImage(canvas.toDataURL('image/png'),'PNG',0,0,FORMATS[CONFIG.format].w,FORMATS[CONFIG.format].h);
      btn.textContent='PDF '+(i+1)+'/'+SLIDES.length+'...';
    }
    pdf.save('carrousel.pdf');
    confirmEl.textContent='✓ PDF '+SLIDES.length+' pages';
  }catch(e){confirmEl.textContent='Erreur : '+e.message;}
  go(saveCur); btn.disabled=false; btn.textContent='⬇ Tout le carrousel en PDF';
};

/* ---------- export HTML complet (faithful : on réinjecte SLIDES + CONFIG à jour) ---------- */
document.getElementById('dlHtml').onclick=()=>{
  const dataJson=JSON.stringify({config:CONFIG,caption:CAPTION,slides:SLIDES}).replace(/<\/script>/gi,'<\\/script>');
  // Immunisé : on met à jour le bloc de données directement dans le DOM (aucune regex, aucun motif "à remplir" que Claude pourrait dupliquer)
  const dataEl=document.getElementById('carousel-data'), _prevData=dataEl.textContent;
  dataEl.textContent='\n'+dataJson+'\n';
  const html='<!DOCTYPE html>\n'+document.documentElement.outerHTML;
  dataEl.textContent=_prevData;
  const blob=new Blob([html],{type:'text/html;charset=utf-8'});
  const a=document.createElement('a');a.download='carrousel.html';a.href=URL.createObjectURL(blob);a.click();
};

document.getElementById('dlBase').onclick=()=>{
  const dataJson=JSON.stringify({config:CONFIG,caption:CAPTION,slides:SLIDES}).replace(/<\/script>/gi,'<\\/script>');
  const dataEl=document.getElementById('carousel-data'), _prevData=dataEl.textContent;
  dataEl.textContent='\n'+dataJson+'\n';
  const html='<!DOCTYPE html>\n'+document.documentElement.outerHTML;
  dataEl.textContent=_prevData;
  const blob=new Blob([html],{type:'text/html;charset=utf-8'});
  const a=document.createElement('a');a.download='editeur-carrousel-perso-v2.html';a.href=URL.createObjectURL(blob);a.click();
  if(typeof confirmEl!=='undefined') confirmEl.textContent='\u2713 T\u00e9l\u00e9charg\u00e9. Remplace l\'ancien fichier par celui-ci dans tes outils.';
};

document.getElementById('dlVideo').onclick=async()=>{
  const d=SLIDES[cur];
  if(!d.video){confirmEl.textContent='Ajoute d\'abord une vidéo de fond à cette slide.';return;}
  if(!window.MediaRecorder){confirmEl.textContent='Ton navigateur ne gère pas l\'enregistrement vidéo.';return;}
  const btn=document.getElementById('dlVideo'); btn.disabled=true; btn.textContent='Préparation...'; confirmEl.textContent='';
  const slide=document.getElementById('sl'+cur); const vid=slide.querySelector('video');
  try{
    await document.fonts.ready;
    const parent=vid.parentNode, nextSib=vid.nextSibling, prevBg=slide.style.background;
    parent.removeChild(vid); slide.style.background='transparent';
    const overlay=await html2canvas(slide,{scale:3,width:FORMATS[CONFIG.format].dw,height:FORMATS[CONFIG.format].dh,backgroundColor:null,useCORS:true,allowTaint:true,logging:false});
    slide.style.background=prevBg; parent.insertBefore(vid, nextSib);
    try{vid.currentTime=0;await vid.play();}catch(_){}
    const W=FORMATS[CONFIG.format].w,H=FORMATS[CONFIG.format].h,cv=document.createElement('canvas');cv.width=W;cv.height=H;const ctx=cv.getContext('2d');
    const fit=(d.bgFit==='contain')?'contain':'cover';
    function drawFrame(){
      ctx.clearRect(0,0,W,H);
      const vw=vid.videoWidth||W,vh=vid.videoHeight||H;
      const sc=(fit==='contain')?Math.min(W/vw,H/vh):Math.max(W/vw,H/vh);
      const dw=vw*sc,dh=vh*sc,dx=(W-dw)/2,dy=(H-dh)/2;
      if(fit==='contain'){ctx.fillStyle=CONFIG.fond;ctx.fillRect(0,0,W,H);}
      try{ctx.drawImage(vid,dx,dy,dw,dh);}catch(_){}
      ctx.drawImage(overlay,0,0,W,H);
    }
    const types=['video/mp4;codecs=avc1.640028','video/mp4','video/webm;codecs=vp9','video/webm'];
    let mime='';for(let i=0;i<types.length;i++){if(MediaRecorder.isTypeSupported(types[i])){mime=types[i];break;}}
    const ext=(mime.indexOf('mp4')>=0)?'mp4':'webm';
    const stream=cv.captureStream(30);
    const rec=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);
    const chunks=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
    const stopped=new Promise(res=>{rec.onstop=res;});
    try{vid.currentTime=0;}catch(_){}
    try{await vid.play();}catch(_){}
    let raf;(function loop(){drawFrame();raf=requestAnimationFrame(loop);})();
    btn.textContent='Enregistrement...';
    rec.start();
    const dur=Math.min((isFinite(vid.duration)&&vid.duration>0)?vid.duration:6,15);
    await new Promise(r=>setTimeout(r,dur*1000));
    rec.stop();cancelAnimationFrame(raf);await stopped;
    const blob=new Blob(chunks,{type:mime||'video/webm'});
    const a=document.createElement('a');a.download='carrousel-video-'+String(cur+1).padStart(2,'0')+'.'+ext;a.href=URL.createObjectURL(blob);a.click();
    confirmEl.textContent='✓ Vidéo '+ext.toUpperCase()+' ('+Math.round(dur)+'s)';
  }catch(e){confirmEl.textContent='Erreur : '+e.message;}
  btn.disabled=false;btn.textContent='⬇ Vidéo MP4 (slide en cours)';
};


/* ---- Vignettes vivantes de la galerie Modèles : chaque modèle est rendu avec le texte de la slide en cours. ---- */
(function(){
  const st=document.createElement('style');
  st.textContent='.mg-panel button.mg-lv::before{display:none !important}.mg-live{display:block;position:relative;width:100%;aspect-ratio:4/5;overflow:hidden;border-radius:6px;margin-bottom:5px;background:#eee}.mg-live>.mg-lvs{position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none}';
  document.head.appendChild(st);
})();
function galleryDraft(val){
  const src=SLIDES[cur]; const d=Object.assign({},src);
  delete d.blk; delete d.posByModel; delete d.lastMk;
  if(val.startsWith('cover|')){d.type='cover'; d.variant=val.slice(6);}
  else if(val.startsWith('page|')){d.type='page'; d.variant=val.slice(5);}
  else {d.type=val; delete d.variant;}
  const mvv=(o,keys)=>(keys||[]).map(k=>o[k]).find(x=>x!=null&&String(x).trim()!=='');
  let T,X;
  if(src.type==='cover'){const c=coverExtract(src)||{}; T=[c.before,c.accent,c.after].filter(Boolean).join(' ')||undefined; X=c.sub||undefined;}
  else {const F0=textFieldsOf(src); T=F0?mvv(src,F0.t):undefined; X=F0?mvv(src,F0.x):undefined; if(T==null) T=src.title??src.ctaTitle??src.listTitle; if(X==null) X=src.text??src.sub??src.ctaSub;}
  const FN=textFieldsOf(d);
  if(FN){ if(T!=null&&FN.t[0]) d[FN.t[0]]=T; if(X!=null&&FN.x[0]) d[FN.x[0]]=X; }
  else if(d.type==='cover'){ if(T||X) coverApply(d,{pre:'',before:T||'',accent:'',after:'',sub:X||''}); }
  { const pO=pillOf(src), pN=pillOf(d); if(pN&&pO&&src[pO]!=null) d[pN]=src[pO]; }
  return d;
}
function refreshLive(){
  const g=document.getElementById('modelGrid'); if(!g) return;
  const F=FORMATS[CONFIG.format||'4:5'];
  g.querySelectorAll('.mg-panel button[data-val]').forEach(b=>{
    let box=b.querySelector(':scope>.mg-live');
    if(!box){ box=document.createElement('span'); box.className='mg-live'; b.insertBefore(box,b.firstChild); b.classList.add('mg-lv'); }
    try{
      const d=galleryDraft(b.dataset.val);
      const s=(box.clientWidth||180)/F.dw;
      box.innerHTML='<div class="mg-lvs" style="width:'+F.dw+'px;height:'+F.dh+'px;transform:scale('+s+');background:'+(darkBg(d.type)||CONFIG.fond)+';color:'+CONFIG.texte+'">'+buildHTML(d,CONFIG,0,1)+'</div>';
    }catch(e){ box.innerHTML=''; }
  });
}
let _lvT=null;
function scheduleLive(){ clearTimeout(_lvT); _lvT=setTimeout(refreshLive,150); }
const _buildSlidesBase=buildSlides;
buildSlides=function(){ const r=_buildSlidesBase.apply(this,arguments); scheduleLive(); return r; };
window.addEventListener('load',()=>setTimeout(scheduleLive,300));
window.addEventListener('resize',scheduleLive);
document.addEventListener('click',e=>{ if(e.target.closest&&e.target.closest('[data-ptab]')) setTimeout(scheduleLive,60); });

/* Option « Numéroter les visuels (1/1) » : décochée, le compteur disparaît (visuels hors carrousel). */
(function(){
  const cb=document.getElementById('numOn'); if(!cb) return;
  cb.checked=!CONFIG.sansNum;
  cb.addEventListener('change',e=>{CONFIG.sansNum=!e.target.checked; buildSlides(); save();});
})();
