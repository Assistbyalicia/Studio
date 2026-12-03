/* =========================================================================
   DONNÉES — la tâche planifiée remplit le bloc JSON #carousel-data (plus haut), pas ce code.
   Chaque slide = {type, …champs}. Voir le contrat dans la tâche planifiée.
   ========================================================================= */
/* =========================================================================
   CATALOGUE DES MODELES (pour Claude) : a lire avant de remplir #carousel-data.
   Une slide = {"type":"cover"|"page", "variant":"<modele>", <champs>}.
   - Un champ absent garde le texte de demonstration du modele : remplis-les tous.
   - Un champ mis a "" disparait (et son bloc s'il ne reste rien).
   - Mise en forme dans les champs : <b>gras</b>, <i>mot fort</i>, <mark>surligne</mark>.
   - "accent": "principale" (couleur acc) ou "secondaire" (couleur claude).
   - Photo de fond : "bg" (image en data URL), "bgFit": "cover"|"contain".
   - PAR DEFAUT, utilise les modeles simples ci-dessous ({"type":"texte", …}) : ils suivent la charte
     et restent sobres. Les pages graphiques (type page) ne servent que si je le demande.
   Modeles simples (type = nom du modele, pas de variant) :
   texte : title, titleEm, text | liste : listTitle, items (liste de textes) | checklist : listTitle, items
   process : processTitle, steps (liste de [titre, description]) | citation : quote, author
   stat : num, label, source | avap : avapTitle, before, after | split : topText, bottomText
   comparaison : compTitle, colA, colB, rows | faq : items | faqsplit : question, answer
   miniblog : tag, mbTitle, mbText, mbRead | anecdote : date, anecText, anecEnd | note : date, lead, text
   resultat : initials, name, context, num, unit, label, quote
   cta : ctaTitle, ctaSub, keyword | ctaFollow : ctaTitle, ctaSub | ctaQuestion : etToi, question
   Avis : imsg (msgs, reviewName, time), google (stars, initials, name, date, text), igdm (msgs, initials, username, time)
   Couvertures (type cover) :
   couverture classic Classique : eyebrow, title, titleEm, sub
   Pages (type page) :
   page 1a  Accroche d'ouverture : p1a_t1, p1a_t2, p1a_t3, p1a_hl, p1a_txt, p1a_btn
   page 2f  Intro récit perso : p2f_p1, p2f_p2, p2f_em, p2f_chute
   page 1m  Storytelling photo : p1m_tag, p1m_t1, p1m_t2, p1m_em
   page 1b  Constat / problème : p1b_t1, p1b_big, p1b_txt
   page 1i  Mythe / réalité : p1i_l1, p1i_mythe, p1i_l2, p1i_t1, p1i_hl, p1i_txt
   page 1o  Question à l'audience : p1o_big, p1o_q, p1o_a, p1o_b, p1o_c, p1o_cta
   page 1e  Étape de méthode : p1e_kick, p1e_num, p1e_t, p1e_txt
   page 2d  Stratégie + exemples : p2d_kick, p2d_titre, p2d_txt, p2d_tag, p2d_x1…
   page 2e  Stratégie + exemples (2e couleur) : p2e_kick, p2e_titre, p2e_txt, p2e_tag, p2e_x1…
   page 1j  Prompt à copier : p1j_outil, p1j_prompt, p1j_btn, p1j_t1, p1j_t2, p1j_em
   page 1f  Checklist : p1f_i1…, p1f_c1…, p1f_t1, p1f_t2, p1f_em
   page 1g  Avant / après : p1g_l1, p1g_avant, p1g_l2, p1g_apres, p1g_em, p1g_fin
   page 1h  À éviter / à faire : p1h_l1, p1h_n1…, p1h_l2, p1h_o1…, p1h_t1, p1h_t2, p1h_em
   page 1q  Grille de 4 : p1q_h1…, p1q_s1…, p1q_t1, p1q_t2, p1q_em, p1q_t3
   page 1p  Parcours / timeline : p1p_l1…, p1p_d1…, p1p_t1, p1p_t2, p1p_em
   page 1n  Définition : p1n_mot, p1n_phon, p1n_def, p1n_exl, p1n_ex
   page 1d  Chiffre clé : p1d_t1, p1d_num, p1d_t2, p1d_l, p1d_v
   page 1c  Citation : p1c_q, p1c_hl, p1c_aut
   page 1l  Témoignage : p1l_kick, p1l_q, p1l_hl, p1l_nom, p1l_metier
   page 1k  Capture d'écran : p1k_tag, p1k_t1, p1k_t2, p1k_em
   page 1r  Astuce bonus : p1r_tag, p1r_t1, p1r_em, p1r_txt
   page 1s  Récap : p1s_i1…, p1s_i6, p1s_t, p1s_btn
   page 1t  CTA final (mot-clé) : p1t_t1, p1t_t2, p1t_t3, p1t_mot, p1t_t4, p1t_bio
   page 2g  Final « Enregistrer » : p2g_t1, p2g_big, p2g_txt, p2g_tag
   page 2c  CTA carte sombre sur photo : p2c_t1, p2c_mot, p2c_t2, p2c_t3, p2c_t4, p2c_big, p2c_ps, p2c_ps2
   page 2a  Ressource plein cadre : p2a_nom, p2a_txt, p2a_btn
   page 2b  Couverture d'une série d'outils : p2b_t1, p2b_t2, p2b_big, p2b_t3, p2b_btn
   page tx  Texte (avec ou sans photo) : ptx_t1, ptx_t2, ptx_em, ptx_txt
   page nt  Note iPhone (sur photo ou fond rose) : pnt_date, pnt_lead, pnt_txt
   page ab  Abonne-toi : pab_t1, pab_big, pab_txt
   page 3h  Vrai ou faux ? : p3h_big, p3h_af, p3h_v, p3h_f, p3h_suite
   page 3a  Tableau comparatif : p3a_r1…, p3a_a1…, p3a_b1…, p3a_ca, p3a_cb, p3a_t1, p3a_t2, p3a_em
   page 3b  Planning de la semaine : p3b_l1…, p3b_j1…, p3b_f1…, p3b_t1, p3b_t2, p3b_em
   page 3g  Phrase à trous : p3g_m1, p3g_x1, p3g_m2, p3g_x2, p3g_m3, p3g_x3, p3g_m4, p3g_exl, p3g_ex, p3g_t1, p3g_t2, p3g_em
   page 3d  FAQ (accordéon) : p3d_q1…, p3d_a1…, p3d_t1, p3d_t2, p3d_em
   page 3c  Conversation DM : p3c_t, p3c_tag, p3c_nom, p3c_msgs (liste de {"who":"in"|"out","text":"…"})
   page 3f  Fiche outil : p3f_note, p3f_kick, p3f_tag, p3f_ico, p3f_nom, p3f_type, p3f_pq, p3f_px, p3f_avl
   page 3e  Pause / respiration : p3e_big, p3e_txt, p3e_btn
   page pp  Paragraphe ("nuit": true pour le fond sombre) : pp_t, pp_txt, pp_txt2
   page im  Image pleine largeur (image dans bg) : im_t, im_em
   page cm  CTA avec mockup (image dans bg) : cm_t1, cm_t3, cm_mot, cm_t4
   ========================================================================= */
const _DEF_CONFIG={fond:'#FFFFFF',texte:'#111111',acc:'#475569',claude:'#0EA5E9',grid:false,handle:'@ton.handle',compte:''};
let _D={};
try{_D=JSON.parse(document.getElementById('carousel-data').textContent)||{};}
catch(e){console.error('Donnees carrousel : JSON #carousel-data invalide',e);}
const SLIDES = (Array.isArray(_D.slides)&&_D.slides.length) ? _D.slides : [{type:'texte',title:'Donnees illisibles',titleEm:'',text:'Le bloc #carousel-data contient un JSON invalide a corriger.'}];
const CONFIG = Object.assign({}, _DEF_CONFIG, _D.config||{});
let CAPTION = (typeof _D.caption==='string') ? _D.caption : "";

/* palette de la charte pour les pastilles rapides */
const PALETTE = ['#FFFFFF','#F5F5F4','#E7E5E4','#111111','#44403C','#78716C','#A8A29E','#475569','#0EA5E9'];
if(!CONFIG.palette||!CONFIG.palette.length) CONFIG.palette = PALETTE.slice();
CONFIG.palette = CONFIG.palette.filter(c=>!/^#(FFC93A|F5C518|FFD700|D4AF37)$/i.test(String(c)));

const NAMES = {cover:'Couverture',page:'Page graphique (plus de modèles)',note:'Note iPhone (carte sur photo)',texte:'Texte',liste:'Liste',process:'Process',citation:'Citation',stat:'Statistique',avap:'Avant / après',cta:'CTA · Commente',ctaFollow:'CTA · Abonne-toi',ctaQuestion:'CTA · Et toi ?',split:'Haut / bas',checklist:'Checklist',comparaison:'Comparaison',faqsplit:'FAQ Split',faq:'FAQ',miniblog:'Mini-blog',anecdote:'Moment / anecdote',resultat:'Résultat client',imsg:'Avis iMessage',google:'Avis Google',igdm:'Avis DM Instagram'};
const DEFAULT_POS={cover:'ml',texte:'mc',liste:'mc',process:'mc',citation:'mc',stat:'mc',avap:'ml',cta:'mc',ctaFollow:'mc',ctaQuestion:'mc',checklist:'mc',comparaison:'ml',faq:'ml',miniblog:'ml',anecdote:'ml',resultat:'ml'};
function posSupported(t){return Object.prototype.hasOwnProperty.call(DEFAULT_POS,t);}

/* ---- persistance : clé liée au contenu généré (un nouveau carrousel = pas d'anciennes corrections) ---- */
function hash(s){let h=0;for(let i=0;i<s.length;i++){h=(h*31+s.charCodeAt(i))|0;}return 'iac_'+(h>>>0).toString(36);}
const SEED = JSON.stringify(SLIDES)+'|'+JSON.stringify(CONFIG);
const STORE_KEY = hash(SEED);
(function hydrate(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    if(raw){const s=JSON.parse(raw); if(s.SLIDES) SLIDES.splice(0,SLIDES.length,...s.SLIDES); if(s.CONFIG) Object.assign(CONFIG,s.CONFIG); if(typeof s.CAPTION==='string') CAPTION=s.CAPTION;}
  }catch(e){}
})();
/* Doublons : quand une 2e partie de titre (…_t2) reprend exactement la 1re (…_t1), on la vide pour ne pas afficher le texte deux fois. */
SLIDES.forEach(function(d){Object.keys(d).forEach(function(k){if(/_t2$/.test(k)){const k1=k.replace(/_t2$/,'_t1'); if(d[k1]&&d[k]===d[k1]) d[k]='';}});});
var HIST=[]; var undoing=false; var MSEL=[];
function histSnap(){ if(undoing) return; try{const j=JSON.stringify({SLIDES,CONFIG,CAPTION}); if(HIST.length&&HIST[HIST.length-1]===j) return; HIST.push(j); if(HIST.length>20) HIST.shift();}catch(e){} }
function undoEdit(){ if(HIST.length<2) return; HIST.pop(); const o=JSON.parse(HIST[HIST.length-1]); undoing=true; try{ SLIDES.splice(0,SLIDES.length,...o.SLIDES); Object.assign(CONFIG,o.CONFIG||{}); if(typeof o.CAPTION==='string') CAPTION=o.CAPTION; buildSlides(); save(); syncBlk(); } finally{ undoing=false; } }
document.addEventListener('keydown',e=>{ if(!(e.ctrlKey||e.metaKey)||e.shiftKey||e.key.toLowerCase()!=='z') return; const a=document.activeElement; if(a&&(a.isContentEditable||a.tagName==='INPUT'||a.tagName==='TEXTAREA')) return; e.preventDefault(); undoEdit(); });
histSnap();
let saveTimer=null;

function snapOffsets(d){const o={};Object.keys(d.blk||{}).forEach(k=>{const b=d.blk[k];if(b&&typeof b==='object'&&(b.dx!=null||b.dy!=null||b.w!=null||b.h!=null)){o[k]={dx:b.dx,dy:b.dy,w:b.w,h:b.h};}});return o;}
function restoreOffsets(d,o){d.blk=d.blk||{};Object.keys(d.blk).forEach(k=>{const b=d.blk[k];if(b&&typeof b==='object'){delete b.dx;delete b.dy;delete b.w;delete b.h;}});if(o){Object.keys(o).forEach(k=>{d.blk[k]=d.blk[k]||{};['dx','dy','w','h'].forEach(pr=>{if(o[k][pr]!=null) d.blk[k][pr]=o[k][pr];});});}}
function modelKey(d){return (d.type||'')+'|'+(d.variant||'');}
function syncModelPositions(){SLIDES.forEach(d=>{if(d.lastMk===undefined) return; d.posByModel=d.posByModel||{}; d.posByModel[d.lastMk]=snapOffsets(d);});}
function switchModelPositions(){SLIDES.forEach(d=>{const mk=modelKey(d); if(d.lastMk===mk) return; if(d.lastMk!==undefined){ d.posByModel=d.posByModel||{}; d.posByModel[d.lastMk]=snapOffsets(d); restoreOffsets(d,(d.posByModel||{})[mk]); } d.lastMk=mk;});}
function save(){
  syncModelPositions();
  histSnap();
  try{localStorage.setItem(STORE_KEY, JSON.stringify({SLIDES,CONFIG,CAPTION}));}
  catch(e){ /* Photos des retours (04/11/2026) : en repli, garder le repère de la photo */ try{const lite=SLIDES.map(s=>{const c={...s};if(window.IAC_REPERES&&IAC_REPERES[c.bg])c.bg=IAC_REPERES[c.bg];else delete c.bg;return c;});localStorage.setItem(STORE_KEY, JSON.stringify({SLIDES:lite,CONFIG,CAPTION}));}catch(_){}}
  const d=document.getElementById('saveDot'); d.classList.add('show');
  clearTimeout(saveTimer); saveTimer=setTimeout(()=>d.classList.remove('show'),1100);
}

/* Fleche de fin de slide, dessinee. Quatre allures, la couleur suit la charte. */
function flecheSvg(genre, col, pale){
  if(!genre) return '';
  const c=encodeURIComponent(col||'#475569'), p=encodeURIComponent(pale||'#F5F5F4');
  const corps="M2,22 L46,22 L46,8 L76,30 L46,52 L46,38 L2,38 Z";
  const fin="M4,30 L70,30 M52,14 L72,30 L52,46";
  let inner;
  if(genre==='fine'){
    inner="%3Cpath d='"+fin+"' fill='none' stroke='"+c+"' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/%3E";
  }else if(genre==='double'){
    inner="%3Cg transform='translate(-16,0)'%3E%3Cpath d='"+corps+"' fill='"+p+"'/%3E%3C/g%3E%3Cpath d='"+corps+"' fill='"+c+"'/%3E";
  }else{
    inner="%3Cpath d='"+corps+"' fill='"+c+"'/%3E";
  }
  return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-20 0 100 60'%3E"+inner+"%3C/svg%3E";
}

/* Couleur + transparence, en acceptant le #RRGGBB de la charte. */
function hexA(c,a){
  const vv=/^var\(--(c-[\w-]+)\)$/.exec(String(c||'').trim());
  if(vv) return 'rgba(var(--'+vv[1]+'-rgb),'+Math.max(0,Math.min(1,a)).toFixed(3)+')';
  const m=/^#?([0-9a-f]{6})$/i.exec(String(c||'').trim());
  if(!m) return c;
  const n=parseInt(m[1],16);
  return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+Math.max(0,Math.min(1,a)).toFixed(3)+')';
}

/* Suite reproductible : le filigrane ne saute pas d'un rendu a l'autre. */
function suite(graine){
  let x=(graine*2654435761)>>>0;
  return function(){ x^=x<<13; x>>>=0; x^=x>>17; x^=x<<5; x>>>=0; return x/4294967296; };
}

/* Le filigrane est dessine UNE FOIS sur une toile large de tout le carrousel,
   puis chaque slide n'en montre que sa fenetre. Une marque coupee au bord droit
   d'une slide reprend exactement au bord gauche de la suivante : quand on glisse,
   le carrousel se lit comme une seule image (le « seamless »).
   Tailles tres differentes, rotations, positions dispersees, comme a la main. */
function marquesFiligrane(v, nb, largeurSlide){
  const r=suite(11); for(let w=0;w<8;w++) r();   // on chauffe la suite, sinon elle demarre groupee
  const out=[];
  const base=(v.filigraneTaille||200)/3;
  const taille=()=>base*(0.45+r()*1.30);
  /* Une marque a cheval sur CHAQUE jointure : c'est ce qui fait le seamless.
     Elle est coupee au bord droit d'une slide et reprend au bord gauche de la
     suivante, au pixel pres. */
  for(let j=1;j<nb;j++){
    const t=taille(), l=t/largeurSlide;
    out.push({ gx: j - l*(0.25+r()*0.50), gy: -0.20+r()*1.08, t:t, rot: Math.round(-42+r()*84) });
  }
  /* Puis quelques marques libres, pour que ce ne soit pas qu'une file au bord. */
  const libres=Math.max(1, Math.round(nb*0.7));
  for(let k=0;k<libres;k++){
    out.push({ gx: r()*nb, gy: -0.20+r()*1.08, t: taille(), rot: Math.round(-42+r()*84) });
  }
  return out;
}
function poseFiligrane(el, v, i, nb, largeurSlide, d){
  if(!v.filigrane) return;
  /* Sur une slide a photo, le filigrane vient se poser sur le visage ou sur un
     fond charge : on ne le met que sur les slides a fond uni. */
  if(d && (d.bg || d.video)) return;
  const marques = marquesFiligrane(v, nb, largeurSlide);
  const op = (v.filigraneOpacite!=null)?v.filigraneOpacite:0.07;
  marques.forEach(m=>{
    const x = m.gx - i;                        // position relative a CETTE slide
    const l = m.t / largeurSlide;              // largeur de la marque, en largeurs de slide
    if(x + l <= -0.02 || x >= 1.02) return;    // elle ne touche pas cette slide
    const img=document.createElement('img');
    img.src=v.filigrane;
    img.style.cssText='position:absolute;left:'+(x*100).toFixed(2)+'%;top:'+(m.gy*100).toFixed(2)+'%;'
      +'width:'+Math.round(m.t)+'px;height:auto;z-index:0;pointer-events:none;'
      +'opacity:'+op+';transform:rotate('+m.rot+'deg);transform-origin:50% 50%;';
    img.dataset.scrim='1';
    el.insertBefore(img, el.firstChild);
  });
}

/* Les deux traces "a la main" : un coup de marqueur arrondi et un souligne
   irregulier. Dessines en SVG et etires derriere le mot, donc ils s'adaptent
   a la longueur du texte sans jamais pixeliser. */
function traitMarqueur(c){
  const col=encodeURIComponent(c||'#475569');
  const d="M3,38 C5,24 11,17 26,13 C44,8 70,7 98,8 C124,9 152,11 174,15 C190,18 198,24 197,33 C196,44 188,51 170,54 C146,58 112,58 82,56 C56,54 30,51 15,47 C5,44 2,42 3,38 Z";
  return "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 66' preserveAspectRatio='none'%3E%3Cpath d='"+d+"' fill='"+col+"'/%3E%3C/svg%3E\")";
}
function traitSouligne(c){
  const col=encodeURIComponent(c||'#475569');
  const d="M2,13 C38,5 92,3 142,6 C172,8 190,11 198,15 C189,19 148,17 108,16 C68,15 26,17 2,13 Z";
  return "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 22' preserveAspectRatio='none'%3E%3Cpath d='"+d+"' fill='"+col+"'/%3E%3C/svg%3E\")";
}

/* ---- helpers ---- */
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
/* Rich text : autorise un petit set de balises inline (gras, italique, souligné, barré, surligné),
   échappe tout le reste. Sert au rendu ET à l'assainissement au moment de la sauvegarde.
   Idempotent : rt(rt(x)) === rt(x). */
const RT_OK={B:'b',STRONG:'b',I:'i',EM:'i',U:'u',S:'s',STRIKE:'s',DEL:'s',MARK:'mark'};
function _rtWalk(node){
  let out='';
  for(let i=0;i<node.childNodes.length;i++){
    const n=node.childNodes[i];
    if(n.nodeType===3){ out+=esc(n.nodeValue); }
    else if(n.nodeType===1){
      const tag=n.tagName;
      if(tag==='BR'){ out+=' '; }
      /* Logos dans le texte (01/10 : « plutôt que le nom des outils, mets leurs logos ») : image intégrée en data:, à la hauteur du texte. */
      else if(tag==='IMG' && /^data:image\//.test(n.getAttribute('src')||'')){ out+='<img src="'+n.getAttribute('src')+'" alt="'+esc(n.getAttribute('alt')||'')+'" style="height:1.15em;width:auto;vertical-align:-.22em;margin:0 .12em;">'; }
      else if(RT_OK[tag]){ const t=RT_OK[tag]; out+='<'+t+'>'+_rtWalk(n)+'</'+t+'>'; }
      else if(tag==='SPAN' && n.style && n.style.backgroundColor && n.style.backgroundColor!=='transparent'){
        out+='<mark>'+_rtWalk(n)+'</mark>';
      }
      /* Couleur et police d'une partie de texte (sélection) : valeurs de la charte seulement, jamais d'autre style. */
      else if(tag==='SPAN' && n.style && (/^(rgb\(\s*\d+,\s*\d+,\s*\d+\s*\)|#[0-9a-f]{3,8})$/i.test(n.style.color||'') || /Montserrat|League Spartan|Satisfy/.test(n.style.fontFamily||'') || /^\d+(\.\d+)?px$/.test(n.style.fontSize||'') || /^\d+(\.\d+)?px$/.test(n.style.lineHeight||''))){
        var st=/^(rgb\(\s*\d+,\s*\d+,\s*\d+\s*\)|#[0-9a-f]{3,8})$/i.test(n.style.color||'') ? 'color:'+n.style.color+';' : '';
        var fm=(n.style.fontFamily||'').match(/Montserrat|League Spartan|Satisfy/);
        if(fm) st+="font-family:'"+fm[0]+"',"+(fm[0]==='Satisfy'?'cursive':'sans-serif')+';';
        if(/^\d+(\.\d+)?px$/.test(n.style.fontSize||'')) st+='font-size:'+n.style.fontSize+';';
        if(/^\d+(\.\d+)?px$/.test(n.style.lineHeight||'')) st+='line-height:'+n.style.lineHeight+';';
        out+='<span style="'+st+'">'+_rtWalk(n)+'</span>';
      }
      else { out+=_rtWalk(n); }
    }
  }
  return out;
}
function rt(raw){
  if(raw==null) return '';
  const s=String(raw);
  if(s.indexOf('<')===-1 && s.indexOf('&')===-1) return s.replace(/</g,'&lt;').replace(/>/g,'&gt;'); // texte simple sans entités
  const d=document.createElement('div'); d.innerHTML=s;
  return _rtWalk(d);
}
function setByPath(obj,path,val){
  const p=path.split('.'); let o=obj;
  for(let i=0;i<p.length-1;i++){const k=/^\d+$/.test(p[i])?+p[i]:p[i]; o=o[k];}
  const last=p[p.length-1]; o[/^\d+$/.test(last)?+last:last]=val;
}
let SI=0; // index de la slide en cours de rendu
function E(path){return `contenteditable="true" data-path="${path}"`;}
function val(d,key,fallback){return d[key]!=null?d[key]:fallback;}
function _hx(h){h=String(h||'').replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return [parseInt(h.slice(0,2),16)||0,parseInt(h.slice(2,4),16)||0,parseInt(h.slice(4,6),16)||0];}
function mix(a,b,t){const A=_hx(a),B=_hx(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).map(v=>Math.max(0,Math.min(255,v)).toString(16).padStart(2,'0')).join('');}

function makeHeader(v,i,total,col,surPhoto){
  const c=col||v.acc;
  const lisible = surPhoto?';text-shadow:0 1px 6px rgba(6,24,36,.75), 0 0 2px rgba(6,24,36,.6)':'';
  if(CONFIG.sansNum) return '';
  return `<div class="s-top"><span class="s-num" style="color:${c}${lisible}">${String(i+1).padStart(2,'0')} / ${String(total).padStart(2,'0')}</span></div>`;
}
function makeFooter(v,i,total,light,type){
  const dotOn = light?'#fff':v.acc, dotOff = light?'rgba(255,255,255,.35)':'rgba(6,24,36,.18)';
  const txt = light?'#fff':v.texte;
  const dots = SLIDES.map((_,j)=>`<div class="dot" style="background:${j===i?dotOn:dotOff}"></div>`).join('');
  const cat = type==='cover'?'cover':(type&&type.slice(0,3)==='cta'?'cta':'inner');
  const showAv = v.avatar && ((cat==='cover'&&v.avCover)||(cat==='inner'&&v.avInner)||(cat==='cta'&&v.avCta));
  const av = showAv?`<img src="${v.avatar}" style="width:22px;height:22px;border-radius:50%;object-fit:cover;margin-right:7px;flex-shrink:0">`:'';
  return `<div class="s-bot" style="border-top:1px solid ${light?'rgba(255,255,255,.15)':'rgba(6,24,36,.08)'}"><span style="display:inline-flex;align-items:center;min-width:0">${av}${B(SLIDES[i],'sig',null,'<span class="s-handle" tabindex="0" style="outline:none;color:'+((((SLIDES[i]||{}).blk||{}).sig||{}).c||txt)+'">'+esc(v.handle)+'</span>')}</span><div class="s-dots">${dots}</div></div>`;
}
/* Avatar pour les pieds de page « maison » (split, faqsplit, avis) : gaté sur « Afficher sur → Pages ». */
function footAv(v,size){
  if(v.avatar && v.avInner) return `<img src="${v.avatar}" style="width:${size||18}px;height:${size||18}px;border-radius:50%;object-fit:cover;margin-right:6px;flex-shrink:0;">`;
  return '';
}

