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

/* =========================================================================
   COUVERTURES — 22 modèles éditoriaux (design « Couvertures Carousel »).
   Chaque modèle est dessiné en natif 1080×1350 puis mis à l'échelle 1/3
   pour tenir dans le cadre 360×450. Texte éditable au clic (data-path),
   photo via le panneau « Photo de fond » (d.bg). L'ancienne couverture
   simple reste dispo sous la variante « classic ».
   ========================================================================= */
/* ---- Formats : 4:5 (défaut), 1:1, 9:16. Tout est dessiné en 1080 de large,
   seule la HAUTEUR du canvas change ; l'aperçu = 1/3. CH = hauteur du canvas
   cover en cours (lue par les templates de couverture au rendu). ---- */
const FORMATS={'4:5':{w:1080,h:1350,dw:360,dh:450},'1:1':{w:1080,h:1080,dw:360,dh:360},'9:16':{w:1080,h:1920,dw:360,dh:640}};
if(!FORMATS[CONFIG.format]) CONFIG.format='4:5';
let CH=FORMATS[CONFIG.format].h;
const COVER_SCALE = 1/3;
function T(d,k,def){return `<span contenteditable="true" data-path="${k}">${rt(val(d,k,def))}</span>`;}
/* Bloc de texte d'une couverture : déplaçable, avec sa couleur et sa police (d.blk[clé]). */
function B(d,k,def,inner,base){
  const b=(d.blk&&d.blk[k])||{};
  if(b.hide) return '';
  const st=base?[base]:['display:inline-block','position:relative'];
  st.push('transform:translate('+(b.dx||0)+'px,'+(b.dy||0)+'px)');
  if(b.c) st.push('color:'+b.c);
  if(b.f) st.push('font-family:'+b.f);
  if(b.s) st.push('font-size:'+b.s+'px');
  if(b.lh) st.push('line-height:'+b.lh);
  if(b.w) st.push('width:'+b.w+'px');
  if(b.h) st.push('height:'+b.h+'px');
  if(b.ta) st.push('text-align:'+b.ta);
  if(b.bg){st.forEach((x,i)=>{st[i]=x.replace(/background:[^;]*;?/g,'background:'+b.bg+';');}); st.push('--pill-bg:'+b.bg);}
  if(b.nopill){st.forEach((x,i)=>{st[i]=x.replace(/background:[^;]*;?/g,'background:none;');}); st.push('--pill-bg:transparent');}
  return `<span class="tb${b.lock?' tb-locked':''}" data-blk="${k}" style="${st.join(';')}">${inner!=null?inner:T(d,k,def)}<span class="tb-box" data-html2canvas-ignore="true"></span><span class="tb-rs" data-html2canvas-ignore="true" title="Glisser le bord pour élargir le bloc"></span><span class="tb-rb" data-html2canvas-ignore="true" title="Glisser le bas pour changer la hauteur"></span><span class="tb-grip" data-html2canvas-ignore="true" title="Glisser le bloc">\u283F</span></span>`;
}
/* Photo de la couverture « Photo haute » : bloc déplaçable et redimensionnable comme les textes.
   Cadrage : glisser dans la photo (d.bgX / d.bgY en %), molette pour zoomer (d.bgZ). */
/* Emplacement de la photo (bloc « slot ») contenant la photo elle-même (bloc « photo »).
   Deux réglages séparés : l'emplacement (taille, position) et le cadrage de la photo. */
function slotBlk(d,base,img){
  return B(d,'slot',null,B(d,'photo',null,img,'position:absolute;inset:0;width:100%;height:100%;'),base);
}
function hexRgb(h){const n=parseInt(String(h).slice(1),16);return [(n>>16)&255,(n>>8)&255,n&255].join(',');}
function photoInner(d,veilDef,tone){
  const x=d.bgX??50, y=d.bgY??50, z=d.bgZ||1;
  const vo=d.scrimOpacity!=null?d.scrimOpacity:(veilDef||0);
  const veil=vo>0?`<div style="position:absolute;inset:0;background:rgba(${(d.scrimColor?hexRgb(d.scrimColor):tone)||'var(--c-fond-rgb)'},${vo});pointer-events:none;"></div>`:'';
  if(d.bg) return `<div style="position:absolute;inset:0;overflow:hidden;"><img data-pan="1" src="${d.bg}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:${d.bgFit==='contain'?'contain':'cover'};object-position:${x}% ${y}% !important;transform:scale(${z});transform-origin:${x}% ${y}%;display:block;cursor:move;"></div>${veil}`;
  return `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--c-ink);color:var(--c-doux);font:600 46px/1.3 var(--f-txt);text-align:center;padding:0 80px;">Dépose ta photo<span style="font-size:28px;opacity:.7;margin-top:12px;">panneau « Photo de fond » à gauche</span></div>`;
}
/* Photo d'un modèle : bloc déplaçable et redimensionnable, cadrage (glisser / molette) et voile réglables. */
function coverPhoto(d){
  return slotBlk(d,'position:absolute;left:0;top:0;width:100%;height:100%;',photoInner(d,0));
}
function photoBlk(d){ return slotBlk(d,'position:absolute;left:0;top:0;width:100%;height:100%;',photoInner(d,0.22)); }
/* Pseudo affiché en bas des couvertures « modèle ». Ajoute l'avatar (photo de profil)
   quand « Afficher sur → Couverture » est coché. Taille en em → suit la typo du modèle. */
/* Signature des couvertures : UNE seule présentation, centrée en bas, pour toutes. */
function COVH(v,dark){
  return `<div style="position:absolute;left:0;right:0;bottom:${VY(40)}px;z-index:5;display:flex;justify-content:center;font:600 28px/1 var(--f-txt);color:${dark?'rgba(var(--c-fond-rgb),.88)':'var(--c-doux)'};${dark?'text-shadow:0 1px 6px rgba(var(--c-ink-rgb),.6);':''}">${covHandle(v)}</div>`;
}
function covHandle(v){
  if(v.avatar && v.avCover){
    return `<span style="display:inline-flex;align-items:center;gap:.5em;vertical-align:middle;"><img src="${v.avatar}" style="width:1.7em;height:1.7em;border-radius:50%;object-fit:cover;flex-shrink:0;">${esc(v.handle)}</span>`;
  }
  return esc(v.handle);
}
function STAR(){return '<svg viewBox="0 0 60 60" style="width:1em;height:1em;vertical-align:-0.12em;"><path d="M30,3 C33,23 37,27 57,30 C37,33 33,37 30,57 C27,37 23,33 3,30 C23,27 27,23 30,3 Z" fill="'+(CONFIG.claude||CONFIG.acc)+'"></path></svg>';}

/* ---- Série 6 « feed v2 » : outillage commun ----------------------------
   VY   : les modèles v2 ont été dessinés sur un cadre 1080x1350. VY reporte
          une position verticale sur la hauteur du format en cours.
   RING : couronne de contour autour des lettres. html2canvas 1.4.1 ignore
          -webkit-text-stroke, donc je pose EN PLUS une couronne de
          text-shadow de même rayon : à l'écran les deux se superposent,
          à l'export PNG c'est la couronne qui tient le contour.
   SEL  : la marque « sélection de texte » — barre verticale + poignée ronde
          avant et après le mot surligné. side vaut 'debut', 'fin', ou rien
          pour les deux côtés.                                            */
function VY(px){return Math.round(px*CH/1350);}
function RING(col,r){
  const p=[];
  for(let i=0;i<16;i++){const a=i*Math.PI/8;p.push(`${(Math.cos(a)*r).toFixed(1)}px ${(Math.sin(a)*r).toFixed(1)}px 0 ${col}`);}
  return p.join(',');
}
function SEL(col,s,side){
  const k=s||1, bw=Math.round(8*k), r=Math.round(4*k), hd=Math.round(26*k), off=Math.round(13*k), up=Math.round(22*k);
  const debut=`<span style="position:absolute;left:-${r}px;top:0;bottom:0;width:${bw}px;border-radius:${r}px;background:${col};"></span><span style="position:absolute;left:-${off}px;top:-${up}px;width:${hd}px;height:${hd}px;border-radius:50%;background:${col};"></span>`;
  const fin=`<span style="position:absolute;right:-${r}px;top:0;bottom:0;width:${bw}px;border-radius:${r}px;background:${col};"></span><span style="position:absolute;right:-${off}px;bottom:-${up}px;width:${hd}px;height:${hd}px;border-radius:50%;background:${col};"></span>`;
  return (side==='fin'?'':debut)+(side==='debut'?'':fin);
}
/* Grille estompée vers les bords : voile radial de la couleur du fond posé par-dessus. */
function GRIDFOND(fond,op,ell,at){
  return ''; /* 13/10/2026 : aucun quadrillage dans l'éditeur des élèves */
  return `<div style="position:absolute;inset:0;background-image:linear-gradient(rgba(var(--c-ink-rgb),${op}) 2px, transparent 2px),linear-gradient(90deg, rgba(var(--c-ink-rgb),${op}) 2px, transparent 2px);background-size:72px 72px;"></div><div style="position:absolute;inset:0;background:radial-gradient(ellipse ${ell} at ${at}, ${hexA(fond,0)} 45%, ${fond} 100%);"></div>`;
}
/* Grille de la bande ivoire (photo descendue) : pleine jusqu'à « plein », puis
   s'efface en 6 paliers jusqu'à « fin ». Chaque palier recale sa grille pour que
   les lignes restent continues. */
function GRIDBANDE(plein,fin){
  return ''; /* 13/10/2026 : aucun quadrillage dans l'éditeur des élèves */
  const g=(top,h,op)=>`<div style="position:absolute;left:0;right:0;top:${top}px;height:${h}px;background-image:linear-gradient(rgba(var(--c-ink-rgb),.12) 2px, transparent 2px),linear-gradient(90deg, rgba(var(--c-ink-rgb),.12) 2px, transparent 2px);background-size:72px 72px;background-position:0 ${-top}px;opacity:${op};"></div>`;
  let out=g(0,plein,1); const n=6, pas=(fin-plein)/n;
  for(let k=0;k<n;k++) out+=g(Math.round(plein+k*pas),Math.ceil(pas),(1-(k+1)/(n+1)).toFixed(2));
  return out;
}
/* Photo posée dans une boîte précise (et non plein cadre) : c'est ce qui
   permet aux modèles v2 d'accueillir un PNG détouré posé au sol. */
function coverPhotoBox(d,box,fit,pos){
  if(d.bg) return `<div style="position:absolute;${box};"><img src="${d.bg}" style="width:100%;height:100%;object-fit:${fit};object-position:${pos||'center'};display:block;"></div>`;
  return `<div style="position:absolute;${box};box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 40px;border:3px dashed rgba(var(--c-doux-rgb),.45);border-radius:20px;color:var(--c-doux);font:600 34px/1.35 var(--f-txt);">Dépose ta photo<br><span style="font-size:22px;opacity:.75;">panneau « Photo de fond »</span></div>`;
}

/* ---- Outils de mes couvertures ---- */
/* 30/11/2026 : fond de mes couvertures, du noir (en haut) à mon bleu de fond (en bas). */
const mNUIT='linear-gradient(180deg,#121212 0%,var(--c-fond) 100%)';
const mLEG='font-weight:700;font-size:26px;line-height:1.3;letter-spacing:.14em;text-transform:uppercase;';
const mTIT="font-family:var(--f-titre);font-weight:800;text-transform:uppercase;overflow-wrap:break-word;";
const mPILULE='display:inline-block;background:var(--c-acc);color:var(--c-fond);border-radius:999px;font-weight:800;line-height:1.25;letter-spacing:.06em;text-transform:uppercase;';
function mSIG(v,d){return `<div style="font-weight:800;font-size:24px;line-height:1.2;letter-spacing:.04em;">${d?B(d,'sig',null,covHandle(v)):covHandle(v)}</div>`;}
/* Pas d'espace avant une ponctuation simple (virgule, point). */
function mColle(t){return /^\s*[,.…]/.test(String(t))?'':' ';}
/* Un titre venu d'un autre modèle peut être plus long que la démo : sa taille baisse pour qu'il tienne. */
function mFit(d,base,ref,keys,defs){
  const n=keys.map((k,i)=>String(val(d,k,defs[i])).replace(/<[^>]*>/g,' ').trim()).filter(Boolean).join(' ').length;
  const seuil=Math.max(ref,defs.filter(Boolean).join(' ').length);
  return n<=seuil?base:Math.max(Math.round(base*.45),Math.round(base*Math.pow(seuil/n,.55)));
}
function mPage(fond,style,html){return `<div class="m-cov" style="width:1080px;height:${CH}px;position:relative;overflow:hidden;display:flex;flex-direction:column;background:${fond};color:var(--c-ink);font-family:var(--f-txt);${style}">${html}</div>`;}
function mCadre(fond,dessin){return (d,v)=>{
  if(CH>=1350) return dessin(d,v);
  const garde=CH; CH=1350; let html=dessin(d,v); CH=garde; const k=garde/1350; const W=Math.round(1080/k); html=html.replace(/width:1080px/g,'width:'+W+'px');
  return `<div style="width:1080px;height:${garde}px;position:relative;overflow:hidden;background:${fond};"><div style="position:absolute;top:0;left:0;width:${W}px;height:1350px;transform:scale(${k});transform-origin:top left;">${html}</div></div>`;
};}
/* Repère de l'emplacement sorcière : visible à l'écran, jamais exporté, et il disparaît dès qu'un élément est posé. */
function mSorciere(d){
  if(d.els&&d.els.length) return '';
  return `<div data-html2canvas-ignore="true" class="m-sorc">Emplacement sorcière<br><span>panneau « Éléments »</span></div>`;
}
/* Bas des modèles à sorcière : texte et @ à gauche, emplacement en bas à droite. */
function mBas(gauche,v,d){return `<div style="flex:1;min-height:0;display:flex;gap:40px;margin-top:36px;">
  <div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;justify-content:space-between;padding:30px 0 60px;">${gauche}${mSIG(v,d)}</div>
  <div style="flex:0 0 520px;margin-right:-50px;display:flex;">${mSorciere(d)}</div></div>`;}

/* ---- Mes stories (30/11/2026) : outils des modèles m12 à m21 ----
   Dessinées en 1080 x 1920, centrées, sans @ ni sorcière. */
/* Mes fonds. Peints dans une image : les halos sortent identiques à l'écran, en PNG, en PDF et en vidéo
   (l'export ne sait pas dessiner un dégradé en ellipse). Navy et corail suivent les couleurs réglées. */
const M_FONDS={
  nuit:  {lin:[180,[['#121212',0],['@fond',1]]]},
  marine:{lin:[180,[['@fond',0],['#121212',1]]],halos:[['#2c3d6b',1,.90,.55,.50,.46]]},
  bleu:  {lin:[200,[['@fond',0],['@fond',.45],['#121212',1]]],halos:[['#38528f',1,1.20,.55,1,0]]},
  braise:{lin:[180,[['#121212',0],['@fond',1]]],halos:[['@acc2',.70,1.30,.55,.50,1.05]]},
  corail:{lin:[165,[['@acc2',0],['@acc2',.38],['@fond',1]]]},
  duo:   {lin:[160,[['#121212',0],['@fond',1]]],halos:[['@acc2',.50,1.10,.45,0,0]]},
};
const _mFonds={};
function mFondURL(nom){
  const def=M_FONDS[nom]||M_FONDS.nuit, fond=CONFIG.fond||'#1e2a4a', acc2=CONFIG.claude||'#ff4757';
  const cle=nom+'|'+fond+'|'+acc2; if(_mFonds[cle]) return _mFonds[cle];
  const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const coul=k=>k==='@fond'?fond:(k==='@acc2'?acc2:k);
  const ang=def.lin[0]*Math.PI/180, dx=Math.sin(ang), dy=-Math.cos(ang), L=(Math.abs(W*dx)+Math.abs(H*dy))/2;
  const g=x.createLinearGradient(W/2-dx*L,H/2-dy*L,W/2+dx*L,H/2+dy*L);
  def.lin[1].forEach(([k,p])=>g.addColorStop(p,coul(k)));
  x.fillStyle=g;x.fillRect(0,0,W,H);
  (def.halos||[]).forEach(([k,a,rx,ry,px,py])=>{
    const col=coul(k), Rx=rx*W, Ry=ry*H, cx=px*W, cy=py*H;
    x.save();x.translate(cx,cy);x.scale(Rx,Ry);
    const r=x.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,hexA(col,a));r.addColorStop(1,hexA(col,0));
    x.fillStyle=r;x.fillRect(-cx/Rx,-cy/Ry,W/Rx,H/Ry);x.restore();
  });
  return (_mFonds[cle]=c.toDataURL('image/jpeg',.94));
}
/* Cadre d'une story. En 4:5 et 1:1, la story est réduite et centrée sur le même fond. */
function mStory(fond,dessin){return (d,v)=>{
  const k=Math.min(1,CH/1920);
  return `<div class="m-cov m-story" style="width:1080px;height:${CH}px;position:relative;overflow:hidden;color:var(--c-ink);font-family:var(--f-txt);"><img src="${mFondURL(fond)}" style="position:absolute;left:0;top:0;width:1080px;height:${CH}px;display:block;" alt=""><div style="position:absolute;left:${Math.round(540*(1-k))}px;top:0;width:1080px;height:1920px;transform:scale(${k});transform-origin:top left;padding:250px 90px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;">${dessin(d,v)}</div></div>`;
};}
/* Texte modifiable posé dans une pastille ou un surlignage. */
function mMot(d,k,def,classe){return `<span contenteditable="true" data-path="${k}"${classe?` class="${classe}"`:''}>${rt(val(d,k,def))}</span>`;}
/* Liaison avant la suite du titre : collée à une virgule ou un point, insécable avant ? ! : */
function mLie(t){t=String(t).trim();return /^[,.…]/.test(t)?'':(/^[?!:]/.test(t)?' ':' ');}
/* Bloc pleine largeur, déplaçable (taille, couleur et police dans le panneau « Bloc »). */
function mBloc(d,k,html,style){return `<div style="width:100%;${style||''}">${B(d,k,null,html,'display:block;position:relative')}</div>`;}
/* Titre d'une story : avant + mot mis en avant + suite. « pile » met chaque partie sur sa ligne. */
function mTitreStory(d,n,defs,o){
  const [a,m,f]=defs, ka=n+'_t', km=n+'_acc', kf=n+'_fin';
  const taille=mFit(d,o.base,o.ref,[ka,km,kf],defs);
  const fin=String(val(d,kf,f));
  const avantT=mMot(d,ka,a), mot=mMot(d,km,m,o.classe), apres=mMot(d,kf,f);
  const corps = o.pile==='tout' ? `<span class="m-st-ligne">${avantT}</span><span class="m-st-ligne">${mot}</span><span class="m-st-ligne">${apres}</span>`
    : o.pile==='mot' ? `<span class="m-st-ligne">${avantT}</span><span class="m-st-ligne">${mot}${fin.trim()?mLie(fin):''}${apres}</span>`
    : `${avantT} ${mot}${fin.trim()?mLie(fin):''}${apres}`;
  return mBloc(d,n+'_titre',`<span class="m-st-titre" style="font-size:${taille}px;line-height:${o.lh};">${corps}</span>`,o.style);
}
function mPastille(d,k,def){return `<div>${B(d,k,null,`<span class="m-st-etiq">${T(d,k,def)}</span>`)}</div>`;}
function mSurtitre(d,k,def){return `<div style="font-weight:700;font-size:30px;letter-spacing:.14em;text-transform:uppercase;color:var(--c-acc);">${B(d,k,def)}</div>`;}
function mSous(d,k,def,style){return mBloc(d,k+'_bloc',`<span class="m-st-sous">${T(d,k,def)}</span>`,style);}
/* Emplacement réservé (post, reel, sticker) : le pointillé se voit à l'écran et n'est jamais exporté. */
function mZone(html,style){return `<div style="flex:none;${style}"><div data-html2canvas-ignore="true" class="m-zone">${html}</div></div>`;}

const COVERS = {
/* ---- Mes stories (30/11/2026) : m12 à m21, reprises de mes maquettes. ---- */
'm12':mStory('nuit',(d,v)=>mPastille(d,'m12_pre','Nouveau carrousel')
  +mTitreStory(d,'m12',['Le jour où tu t’arrêtes','une semaine',''],{base:76,ref:40,lh:1.16,classe:'m-st-hl',style:'margin-top:30px;'})
  +mZone('Emplacement<br>du post repartagé','align-self:stretch;height:880px;margin-top:52px;')),

'm13':mStory('duo',(d,v)=>mPastille(d,'m13_pre','Nouveau reel')
  +mTitreStory(d,'m13',['Ma semaine de','suivi client',''],{base:76,ref:44,lh:1.16,classe:'m-st-hl',style:'margin-top:30px;'})
  +mZone('Emplacement<br>du reel<br>repartagé','width:600px;height:960px;margin-top:52px;')),

'm14':mStory('bleu',(d,v)=>mSurtitre(d,'m14_pre','Sondage')
  +mTitreStory(d,'m14',['Tu notes où','tes process','?'],{base:108,ref:30,lh:1.18,pile:'mot',classe:'m-st-pill',style:'margin-top:36px;'})
  +mZone(`<div>Emplacement sticker sondage<div class="m-zone-options">${[['m14_opt1','Dans ma tête'],['m14_opt2','Dans Notion'],['m14_opt3','Dans plusieurs endroits']].map(([k,t])=>mMot(d,k,t)).join('<br>')}</div></div>`,'align-self:stretch;height:480px;margin-top:80px;')),

'm15':mStory('braise',(d,v)=>mSurtitre(d,'m15_pre','À toi')
  +mTitreStory(d,'m15',['Qu’est-ce que tu gardes encore','de tête',', et que tu voudrais poser quelque part ?'],{base:82,ref:90,lh:1.22,classe:'m-st-hl',style:'margin-top:36px;'})
  +mZone('Emplacement<br>sticker questions','align-self:stretch;height:340px;margin-top:76px;')),

'm16':mStory('corail',(d,v)=>`<div style="align-self:stretch;background:#fff;color:var(--c-fond);border-radius:28px;overflow:hidden;"><div style="background:var(--c-acc);padding:28px 40px;font-weight:800;font-size:30px;letter-spacing:.14em;text-transform:uppercase;">${B(d,'m16_pre','Boîte à questions')}</div><div style="padding:70px 50px 76px;">${mTitreStory(d,'m16',['Tu as combien de bases qui','ne se parlent pas',', toi ?'],{base:84,ref:55,lh:1.08,classe:'m-st-corail'})}</div></div>`
  +mZone('Emplacement<br>sticker questions','align-self:stretch;height:360px;margin-top:70px;')),

'm17':mStory('marine',(d,v)=>mTitreStory(d,'m17',['Franchement, on le','devine','souvent.'],{base:108,ref:42,lh:1.22,classe:'m-st-hl'})
  +mSous(d,'m17_sub','Un audit sur sept jours montre ce qui se passe vraiment.','max-width:820px;margin-top:60px;font-size:50px;')),

'm18':mStory('corail',(d,v)=>mTitreStory(d,'m18',['Ton système, tu le crées selon','ta façon de bosser',','],{base:80,ref:55,lh:1.24,pile:'mot',classe:'m-st-blanc'})
  +mSous(d,'m18_sub','pas celle d’une autre.','margin-top:60px;font-size:54px;')),

'm19':mStory('bleu',(d,v)=>mTitreStory(d,'m19',['Commente','AUDIT','sous le post,'],{base:112,ref:28,lh:1.22,pile:'tout',classe:'m-st-pill'})
  +mSous(d,'m19_sub','je te l’envoie.','margin-top:50px;font-size:56px;')),

'm20':mStory('braise',(d,v)=>mTitreStory(d,'m20',['Tu en es','où',', toi ?'],{base:100,ref:24,lh:1.22,classe:'m-st-pill'})
  +mSous(d,'m20_sub','Réponds-moi ici.','margin-top:46px;font-size:54px;')
  +mZone('Emplacement<br>sticker questions','align-self:stretch;height:360px;margin-top:76px;')),

'm21':mStory('duo',(d,v)=>mBloc(d,'m21_prix_bloc',`<span class="m-st-prix">${T(d,'m21_prix','290 €')}</span>`)
  +mBloc(d,'m21_ttc_bloc',`<span class="m-st-titre" style="font-size:90px;line-height:1;">${T(d,'m21_ttc','TTC.')}</span>`,'margin-top:10px;')
  +`<div style="width:160px;height:8px;border-radius:99px;background:var(--c-acc2);margin-top:64px;"></div>`
  +mBloc(d,'m21_phrase',`<span class="m-st-sous" style="line-height:1.6;">${mMot(d,'m21_t','Envoie-moi')} ${mMot(d,'m21_acc','EXPRESS','m-st-motcle')}${mLie(val(d,'m21_fin','en message privé, je te dis si ça colle à ta situation.'))}${mMot(d,'m21_fin','en message privé, je te dis si ça colle à ta situation.')}</span>`,'max-width:840px;margin-top:64px;font-size:52px;')),

/* ---- Mes couvertures (27/11/2026) : modèles m01 à m11, repris de mes maquettes.
   Dessinées en 1080 x 1350. En 9:16 les zones souples s'étirent ; en 1:1 la page
   4:5 est réduite et centrée, pour que rien ne se tasse. ---- */
'm01':mCadre(mNUIT,(d,v)=>mPage(mNUIT,`padding:100px 90px 0;`,`
  <div style="${mLEG}color:var(--c-acc2);">${B(d,'m01_pre','Checklist freelance')}</div>
  <div style="${mTIT}font-size:${mFit(d,120,40,['m01_t','m01_acc','m01_fin'],['Sans','dossier client',', rien ne démarre.'])}px;line-height:1.14;margin-top:40px;">${B(d,'m01_titre',null,`${T(d,'m01_t','Sans')} ${mMot(d,'m01_acc','dossier client','m-surligne m-ligne')}${mColle(val(d,'m01_fin',', rien ne démarre.'))}${T(d,'m01_fin',', rien ne démarre.')}`,'display:block;position:relative')}</div>
  ${mBas(`<div style="font-size:34px;line-height:1.4;font-weight:700;">${B(d,'m01_sub','Trois infos à récupérer avant le premier échange.')}</div>`,v,d)}`)),

'm02':mCadre(mNUIT,(d,v)=>mPage(mNUIT,'',`
  <div class="m-photo-haut" style="flex:1 1 0;min-height:0;position:relative;overflow:hidden;">${photoBlk(d)}</div>
  <div style="flex:0 0 590px;padding:64px 90px 60px;display:flex;flex-direction:column;">
    <div>${B(d,'m02_pre','Délègue',null,mPILULE+'font-size:30px;padding:12px 32px;')}</div>
    <div style="${mTIT}font-size:${mFit(d,96,28,['m02_t','m02_acc','m02_fin'],['Arrête de tout faire seul.','',''])}px;line-height:.92;margin-top:30px;">${B(d,'m02_t','Arrête de tout faire seul.')} <span style="color:var(--c-acc);">${B(d,'m02_acc','')}</span> ${B(d,'m02_fin','')}</div>
    <div style="margin-top:auto;">${mSIG(v,d)}</div>
  </div>`)),

'm03':mCadre(mNUIT,(d,v)=>mPage(mNUIT,'padding:110px 90px 60px;',`
  <div style="${mLEG}">${B(d,'m03_pre','Ta marque')}</div>
  <div style="${mTIT}font-size:${mFit(d,170,30,['m03_t','m03_acc','m03_fin'],['Ton offre se vend','toute seule.',''])}px;line-height:.92;margin-top:70px;"><div>${B(d,'m03_t','Ton offre<br>se vend')}</div><div style="color:var(--c-acc2);">${B(d,'m03_acc','toute seule.')}</div>${String(val(d,'m03_fin','')).trim()?`<div>${B(d,'m03_fin','')}</div>`:''}</div>
  <div style="font-size:36px;line-height:1.3;margin-top:60px;max-width:820px;">${B(d,'m03_sub','Non. Elle se vend quand elle est claire, prouvée et régulière.')}</div>
  <div style="margin-top:auto;padding-top:48px;display:flex;gap:18px;flex-wrap:wrap;">${[['m03_tag1','Clarté'],['m03_tag2','Preuve'],['m03_tag3','Rythme']].map(([k,t])=>`${B(d,k,t,null,'display:inline-block;border:3px solid var(--c-acc);color:var(--c-acc);border-radius:999px;padding:14px 34px;font-weight:800;font-size:28px;line-height:1.2;text-transform:uppercase;')}`).join('')}</div>
  <div style="margin-top:60px;">${mSIG(v,d)}</div>`)),

'm04':mCadre(mNUIT,(d,v)=>`<div class="m-cov" style="width:1080px;height:${CH}px;display:flex;overflow:hidden;background:${mNUIT};color:var(--c-ink);font-family:var(--f-txt);">
  <div style="flex:1 1 0;min-width:0;padding:70px 40px 60px 70px;display:flex;flex-direction:column;">
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;">
      <div style="${mLEG}color:var(--c-acc2);">${B(d,'m04_pre','Pour les freelances')}</div>
      <div style="${mTIT}font-size:${mFit(d,68,26,['m04_t','m04_acc','m04_fin'],['Quand tu dis','oui','trop vite.'])}px;line-height:1.2;margin-top:40px;"><div>${B(d,'m04_t','Quand tu dis')}</div><div>${B(d,'m04_acc','oui',null,'display:inline-block;background:var(--c-acc);color:var(--c-fond);border-radius:999px;padding:0 34px;')}</div><div>${B(d,'m04_fin','trop vite.')}</div></div>
      <div style="margin-top:48px;position:relative;display:inline-block;">${B(d,'m04_box',null,`<span tabindex="0" style="outline:none;display:block;box-sizing:border-box;position:relative;width:${(((d.blk||{}).m04_box||{}).w||490)}px;height:${(((d.blk||{}).m04_box||{}).h||200)}px;background:var(--c-ink);border-radius:16px;"><div style="position:absolute;left:34px;top:32px;width:${(((d.blk||{}).m04_box||{}).w||490)-68}px;color:var(--c-fond);font-size:32px;line-height:1.35;font-weight:700;">${B(d,'m04_sub','Un client sans cadre devient un client qui décide pour toi.')}</div></span>`)}</div>
    </div>
    ${mSIG(v,d)}
  </div>
  <div style="flex:0 0 430px;position:relative;overflow:hidden;">${coverPhoto(d)}</div>
</div>`),

'm05':mCadre(mNUIT,(d,v)=>mPage(mNUIT,'padding:100px 90px 0;',`
  <div style="${mLEG}color:var(--c-acc);">${B(d,'m05_pre','Organisation')}</div>
  <div style="${mTIT}font-size:${mFit(d,124,30,['m05_t','m05_acc','m05_fin'],["L'inbox n'est pas un",'planning','.'])}px;line-height:1.08;margin-top:40px;">${B(d,'m05_t',"L'inbox n'est pas un")} ${B(d,'m05_acc','planning',null,'display:inline-block;background:var(--c-acc);color:var(--c-fond);border-radius:999px;padding:0 36px;')}${mColle(val(d,'m05_fin','.'))}${B(d,'m05_fin','.')}</div>
  ${mBas(`<div style="font-size:34px;line-height:1.4;">${B(d,'m05_sub','Bloque deux créneaux par semaine pour répondre aux messages.')}</div>`,v,d)}`)),

'm06':mCadre(mNUIT,(d,v)=>mPage(mNUIT,'padding:110px 90px 60px;',`
  <div style="${mLEG}">${B(d,'m06_pre','Signature du devis')}</div>
  <div style="${mTIT}font-size:${mFit(d,190,18,['m06_t','m06_acc','m06_fin'],['Ne démarre','pas.',''])}px;line-height:.9;margin-top:50px;">${B(d,'m06_t','Ne démarre')} <span style="color:var(--c-acc2);">${B(d,'m06_acc','pas.')}</span> ${B(d,'m06_fin','')}</div>
  <div style="font-size:38px;line-height:1.3;font-weight:700;margin-top:40px;">${B(d,'m06_sub','Tant que ces trois points ne sont pas cochés :')}</div>
  <div style="margin-top:20px;display:flex;flex-direction:column;gap:14px;">${(d.checks?d.checks.map((x,n)=>['m06_i'+(n+1),x]):[['m06_i1','Devis signé'],['m06_i2','Acompte reçu'],['m06_i3','Brief validé']]).map(([k,t],n)=>`<div style="border:3px solid var(--c-acc);border-radius:16px;padding:22px 32px;display:flex;gap:28px;align-items:center;font-size:36px;line-height:1.3;font-weight:700;"><span style="font-family:var(--f-titre);font-weight:800;color:var(--c-acc);">0${n+1}</span>${B(d,k,t)}</div>`).join('')}</div>
  <div style="margin-top:auto;">${mSIG(v,d)}</div>`)),

'm07':mCadre(mNUIT,(d,v)=>mPage(mNUIT,'',`
  <div style="flex:1 1 0;min-height:0;padding:70px 90px 40px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">
    <div style="${mLEG}">${B(d,'m07_pre','Avant de signer')}</div>
    <div style="font-family:var(--f-titre);font-weight:800;font-size:480px;line-height:.9;color:var(--c-acc);margin-top:20px;">${B(d,'m07_num','3')}</div>
    <div style="${mTIT}font-size:${mFit(d,104,30,['m07_t','m07_acc','m07_fin'],['Questions avant de dire oui.','',''])}px;line-height:.96;margin-top:30px;">${B(d,'m07_t','Questions avant de dire oui.')} <span style="color:var(--c-acc);">${B(d,'m07_acc','')}</span> ${B(d,'m07_fin','')}</div>
  </div>
  <div style="flex:0 0 360px;background:var(--c-acc);color:var(--c-fond);padding:40px 90px 60px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
    <div style="font-size:38px;line-height:1.35;font-weight:700;">${B(d,'m07_sub',"Le budget, la date, le décideur. Si l'une manque, attends.")}</div>
    <div style="font-family:var(--f-titre);font-weight:800;font-size:40px;line-height:1.15;text-transform:uppercase;">${B(d,'m07_cta','Réponds-y en commentaire.')}</div>
    <div style="align-self:flex-start;">${mSIG(v,d)}</div>
  </div>`)),

'm08':mCadre(mNUIT,(d,v)=>mPage(mNUIT,'padding:110px 90px 60px;',`
  <div style="flex:1;display:flex;flex-direction:column;justify-content:center;">
    <div style="background:var(--c-ink);color:var(--c-fond);border-radius:16px;overflow:hidden;">
      <div style="background:var(--c-acc);padding:24px 70px;font-weight:800;font-size:28px;line-height:1.3;letter-spacing:.14em;text-transform:uppercase;">${B(d,'m08_pre','Question du jour')}</div>
      <div style="padding:70px 70px 80px;">
        <div style="${mTIT}font-size:${mFit(d,120,28,['m08_t','m08_acc','m08_fin'],['','Pourquoi','ton projet traîne ?'])}px;line-height:.98;"><div>${B(d,'m08_t','')}</div><span style="color:var(--c-acc2);">${B(d,'m08_acc','Pourquoi')}</span> ${B(d,'m08_fin','ton projet traîne ?')}</div>
        <div style="margin-top:50px;font-size:36px;line-height:1.35;font-weight:700;">${B(d,'m08_sub',"Souvent, personne n'a fixé la date de validation.")}</div>
      </div>
    </div>
  </div>
  <div>${mSIG(v,d)}</div>`)),

'm09':mCadre(mNUIT,(d,v)=>mPage(mNUIT,'padding:100px 90px 0;',`
  <div>${B(d,'m09_pre','Méthode',null,mPILULE+'font-size:28px;padding:12px 32px;')}</div>
  <div style="${mTIT}font-size:${mFit(d,112,40,['m09_t','m09_acc','m09_fin'],['3 étapes pour un devis qui','se signe','.'])}px;line-height:1.02;margin-top:40px;">${B(d,'m09_t','3 étapes pour un devis qui')} <span style="color:var(--c-acc2);">${B(d,'m09_acc','se signe')}</span>${mColle(val(d,'m09_fin','.'))}${B(d,'m09_fin','.')}</div>
  ${mBas(`<div style="font-size:32px;font-weight:700;">${B(d,'m09_sub','Glisse →')}</div>`,v,d)}`)),

'm10':mCadre('var(--c-acc2)',(d,v)=>mPage('var(--c-acc2)','padding:110px 90px 60px;align-items:center;text-align:center;',`
  <div style="${mLEG}color:var(--c-fond);font-weight:800;">${B(d,'m10_pre','Mythes du freelance')}</div>
  <div style="flex:1;align-self:stretch;display:flex;flex-direction:column;align-items:center;justify-content:center;">
    <div style="${mTIT}font-size:${mFit(d,136,32,['m10_t','m10_acc','m10_fin'],['Non, tu ne dois pas tout faire','seul','.'])}px;line-height:1.02;">${B(d,'m10_t','Non, tu ne dois pas tout faire')} ${B(d,'m10_acc','seul',null,'display:inline-block;background:var(--c-fond);color:var(--c-ink);border-radius:999px;padding:0 40px;')}${mColle(val(d,'m10_fin','.'))}${B(d,'m10_fin','.')}</div>
    <div style="margin-top:60px;font-weight:800;font-size:28px;color:var(--c-fond);">${B(d,'m10_sub','Glisse →')}</div>
  </div>
  <div style="align-self:flex-start;">${mSIG(v,d)}</div>`)),

'm11':mCadre(mNUIT,(d,v)=>mPage(mNUIT,'',`
  <div class="m-photo-20" style="flex:1 1 0;min-height:0;position:relative;overflow:hidden;">${coverPhoto(d)}</div>
  <div style="flex:0 0 630px;padding:30px 90px 60px;display:flex;flex-direction:column;align-items:center;text-align:center;">
    <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;">
      ${B(d,'m11_pre','Checklist',null,mPILULE+'font-size:28px;padding:10px 30px;')}
      <div style="${mTIT}font-size:${mFit(d,84,44,['m11_t','m11_acc','m11_fin'],['2 questions avant de','dire oui','à un client.'])}px;line-height:.98;margin-top:26px;">${B(d,'m11_t','2 questions avant de')} <span style="color:var(--c-acc2);">${B(d,'m11_acc','dire oui')}</span> ${B(d,'m11_fin','à un client.')}</div>
    </div>
    <div style="align-self:stretch;display:flex;justify-content:space-between;align-items:flex-end;">${mSIG(v,d)}<div style="font-weight:700;font-size:26px;">${B(d,'m11_sub','Glisse →')}</div></div>
  </div>`)),
/* La couverture « classic » est dessinée à part. */
};

/* =========================================================================
   PAGES DESIGN SYSTEM — 27 modèles de pages intérieures (type:'page').
   Transcrits du projet Claude Design « Pages Carousel » et du PDF
   « Carousel design system » (29/09/2026). Même mécanique que les
   couvertures : dessin natif 1080 de large, mis à l'échelle 1/3 dans
   l'aperçu, texte éditable au clic (clés préfixées p<variante>_),
   photo par le panneau « Photo de fond » (d.bg).
   Les règles tenues ici :
   - titre en contraste de graisse : Poppins 300 + Poppins 800 ;
   - police du mot fort sur 1 ou 2 mots forts, jamais une phrase entière ;
   - une seule mise en avant par page (sélection, mot contouré OU couleur) ;
   - fuchsia par défaut, orange Claude quand la page parle d'IA (d.accent) ;
   - aucun texte sous 34 px à l'échelle 1080 (sauf en-tête 26-30 px) ;
   - html2canvas ignore -webkit-text-stroke et mask-image : couronne RING()
     sous le contour, voile radial posé par-dessus la grille.
   ========================================================================= */
const DS={ink:'var(--c-ink)',mid:'var(--c-mid)',blue:'var(--c-doux)',fu:'var(--c-acc)',rose:'var(--c-rose)',or:'var(--c-acc2)',orT:'var(--c-acc2-txt)',warm:'var(--c-fond)',ivory:'var(--c-ivoire)',pale:'var(--c-pale)',line:'var(--c-ligne)',
  nuit:'linear-gradient(170deg,var(--c-nuit1) 0%,var(--c-nuit-ink) 55%,var(--c-nuit3) 100%)'};
/* Accent de la page : fuchsia par défaut, orange Claude quand ça parle d'IA. */
/* Accent de la page : couleur principale (acc) par defaut, 2e couleur (claude) sur demande.
   Valeurs acceptees dans "accent" : principale | secondaire (et les anciennes fuchsia | orange). */
function accSecondaire(x){return ['orange','secondaire','claude','2e'].indexOf(String(x||''))>=0;}
function ACC(d,def){
  const o=accSecondaire(d.accent||def||'principale');
  return o?{c:'var(--c-acc2)',t:'var(--c-acc2-txt)',rgb:'var(--c-acc2-rgb)',o:true}:{c:'var(--c-acc)',t:'var(--c-acc)',rgb:'var(--c-acc-rgb)',o:false};
}
function PNUM(i,t){return String(i+1).padStart(2,'0')+' / '+String(t).padStart(2,'0');}
/* Fond quadrillé : maille 72 px, lignes 2 px, estompé vers les bords par un
   voile radial de la couleur du fond (le mask-image ne passe pas à l'export). */
function PGRID(fond,dark,op){
  return ''; /* 13/10/2026 : aucun quadrillage dans l'éditeur des élèves */
  const l=dark?`rgba(var(--c-fond-rgb),${op||.13})`:`rgba(var(--c-ink-rgb),${op||.09})`;
  const edge=dark?'var(--c-ink)':fond;
  return `<div style="position:absolute;inset:0;background-image:linear-gradient(${l} 2px,transparent 2px),linear-gradient(90deg,${l} 2px,transparent 2px);background-size:72px 72px;"></div>`
    +`<div style="position:absolute;inset:0;background:radial-gradient(ellipse ${dark?'85% 75%':'85% 78%'} at 50% 50%,${hexA(edge,0)} 40%,${edge} 100%);"></div>`;
}
function PHALO(pos,rgba,size,fade){
  const s=size||860;
  return `<div style="position:absolute;${pos};width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle,${rgba} 0%,transparent ${fade||68}%);"></div>`;
}
/* Les deux halos opposés des pages nuit : fuchsia en haut à droite, orange en bas à gauche. */
function PNUITHALOS(fu,orr){
  return `<div style="position:absolute;top:-260px;right:-300px;width:820px;height:820px;border-radius:50%;background:radial-gradient(circle,rgba(var(--c-acc-rgb),${fu||.25}) 0%,rgba(var(--c-acc-rgb),.07) 40%,transparent 70%);"></div>`
    +`<div style="position:absolute;bottom:-320px;left:-340px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(var(--c-acc2-rgb),${orr||.22}) 0%,rgba(var(--c-acc-fonce-rgb),.09) 42%,transparent 70%);"></div>`;
}
/* Enveloppe d'une page. .pgx-dark passe le gras en blanc. */
function PW(bg,inner,dark){
  return `<div class="pgx${dark?' pgx-dark':''}" style="width:1080px;height:${CH}px;position:relative;overflow:hidden;font-family:var(--f-txt);background:${bg};">${inner}</div>`;
}
/* En-tête de page : photo de profil ronde (contour fuchsia + halo) + handle en gras
   + titre du compte, compteur à droite, à 70 px du haut. Sans photo de profil
   (ou « Afficher sur → Pages » décoché) : handle simple en bleu gris. */
function PH(v,i,t,dark,photo){
  /* En-tête du design system, le même sur TOUTES les pages : photo de profil ronde
     (contour fuchsia + halo), handle en gras, titre du compte, compteur à droite.
     Sur photo : voile léger en haut + ombre portée pour rester lisible. */
  const c=dark?'rgba(255,255,255,.75)':DS.blue, fort=dark?'#fff':DS.ink;
  const ombre=photo?'text-shadow:0 1px 8px rgba(var(--c-ink-rgb),.7);':'';
  const avatar=v.avatar&&v.avInner;
  const left=`<span style="display:flex;align-items:center;gap:20px;">${avatar?`<img src="${v.avatar}" style="width:84px;height:84px;border-radius:50%;object-fit:cover;object-position:30% 15%;border:4px solid var(--c-acc);box-shadow:0 0 20px rgba(var(--c-acc-rgb),.45);flex-shrink:0;">`:''}<span style="display:flex;flex-direction:column;gap:8px;"><span style="font:700 32px/1 var(--f-txt);color:${fort};">${B(SLIDES[i]||{},'sig',null,esc(v.handle))}</span><span style="font:500 24px/1 var(--f-txt);color:${c};">${esc(v.compte||'')}</span></span></span>`;
  const voile=photo?`<div style="position:absolute;left:0;right:0;top:0;height:260px;background:linear-gradient(180deg,rgba(var(--c-ink-rgb),.5) 0%,rgba(var(--c-ink-rgb),0) 100%);z-index:2;"></div>`:'';
  return `${voile}<div style="position:absolute;top:64px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center;z-index:3;${ombre}">${left}<span class="pg-num" style="font:600 30px/1 var(--f-txt);color:${c};">${PNUM(i,t)}</span></div>`;
}
/* Signature de bas de page des modèles « stratégie » : @HANDLE | TITRE DU COMPTE. */
function PSIG(v,dark){
  return `<div style="position:absolute;left:0;right:0;bottom:60px;text-align:center;font:600 26px/1 var(--f-txt);letter-spacing:.08em;text-transform:uppercase;color:${dark?'rgba(255,255,255,.6)':DS.blue};">${esc(v.handle)} <span style="color:${dark?'rgba(255,255,255,.35)':DS.line};">|</span> ${esc(v.compte||'')}</div>`;
}
/* Photo plein cadre d'une page. Sans photo, l'invite se pose en haut, là où
   ira le visage, pour ne pas se mêler au titre du bas. */
function PFULL(d){
  if(d.bg) return coverPhoto(d);
  return `<div style="position:absolute;inset:0;background:var(--c-nuit1);"></div><div style="position:absolute;left:0;right:0;top:${VY(230)}px;display:flex;flex-direction:column;align-items:center;gap:12px;color:var(--c-doux);font:600 44px/1.3 var(--f-txt);text-align:center;">Dépose ta photo<span style="font-size:28px;opacity:.75;">panneau « Photo de fond » à gauche</span></div>`;
}
/* Mot contouré rose : remplissage var(--c-rose), contour fuchsia, halo léger. */
function PCONT(d,k,def,size,stroke,extra){
  const s=stroke||10;
  return `<div style="font:700 ${size}px/1.05 var(--f-accent);color:var(--c-rose);-webkit-text-stroke:${s}px var(--c-acc);paint-order:stroke fill;text-shadow:${RING('var(--c-acc)',s/2)},0 0 60px rgba(var(--c-acc-rgb),.4);${extra||''}">${B(d,k,def)}</div>`;
}
/* Sélection de texte : fond translucide + barre et poignée avant/après.
   22 % sur clair (30 % en orange), 42 % sur sombre ou photo. */
function PSEL(d,k,def,a,dark,font,extra){
  const f=dark?.42:(a.o?.3:.22);
  return `<span style="position:relative;display:inline-block;font:${font};color:${dark?'#fff':DS.ink};background:rgba(${a.rgb},${f});padding:0 18px 6px;white-space:nowrap;${extra||''}">${B(d,k,def)}${SEL(a.c)}</span>`;
}
/* Titre bi-graisse : ligne fine (300) puis ligne grasse (800) terminée par un mot police du mot fort. */
function PTITRE(d,p,t1,t2,em,a,top){
  return `<div data-titre="1" style="position:absolute;left:90px;right:90px;top:${VY(top||180)}px;">
    <div style="font:300 76px/1.05 var(--f-titre);letter-spacing:-.03em;color:${DS.ink};">${B(d,p+'_t1',t1)}</div>
    <div style="font:800 96px/1.05 var(--f-titre);letter-spacing:-.04em;color:${DS.ink};">${B(d,p+'_t2',t2)} <span style="font:700 92px/1 var(--f-accent);letter-spacing:0;color:${a.c};">${B(d,p+'_em',em)}</span></div>
  </div>`;
}
/* Une ligne de liste vidée à la main (texte effacé) disparaît au rendu suivant. */
function PKEEP(d,k){return d[k]!=='';}
/* Emplacement photo dans une boîte, avec invite si rien n'est posé. */
function PPHOTO(d,box,fit,pos,label){
  if(d.bg){
    const ox=d.bgX!=null?d.bgX:null, oy=d.bgY!=null?(d.bgY):50, op=ox!=null?ox+'% '+oy+'%':(pos||'center');
    const img=`<div style="position:absolute;inset:0;overflow:hidden;"><img data-pan="1" src="${d.bg}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:${fit||'cover'};object-position:${op} !important;transform:scale(${d.bgZ||1});transform-origin:${op};display:block;cursor:move;"></div>`;
    return slotBlk(d,`position:absolute;${box};`,img);
  }
  return `<div style="position:absolute;${box};box-sizing:border-box;display:flex;align-items:center;flex-direction:column;justify-content:center;text-align:center;gap:10px;padding:0 40px;background:var(--c-ivoire);color:${DS.blue};font:600 40px/1.35 var(--f-txt);">${label||'Dépose ta photo'}<span style="font-size:28px;opacity:.75;">panneau « Photo de fond »</span></div>`;
}
const PCHK=(on)=>on
  ?`<span data-noedit="1" style="flex:none;width:58px;height:58px;border-radius:50%;background:var(--c-acc);color:#fff;display:flex;align-items:center;justify-content:center;font:700 34px/1 var(--f-txt);box-shadow:0 0 16px rgba(var(--c-acc-rgb),.45);">✓</span>`
  :`<span data-noedit="1" style="flex:none;width:58px;height:58px;border-radius:50%;border:4px solid var(--c-ligne);box-sizing:border-box;"></span>`;

/* Stratégie + exemples (2d fuchsia sur blanc chaud, 2e orange sur ivoire). */
function pageStrategie(d,v,i,t,p,defAcc,fond,halo,defs,grille){
  const a=ACC(d,defAcc);
  const ex=[1,2,3].filter(n=>PKEEP(d,p+'_x'+n)).map(n=>`<div>${B(d,p+'_x'+n,defs.x[n-1])}</div>`).join('');
  return PW(fond,`${grille?PGRID(fond,false):''}${halo}${PH(v,i,t,false)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(170)}px;display:flex;flex-direction:column;align-items:center;text-align:center;">
    <div style="font:500 64px/1 var(--f-titre);letter-spacing:-.02em;color:${DS.ink};">${B(d,p+'_kick',defs.kick)}</div>
    <div data-titre="1" style="font:700 82px/1.12 var(--f-accent);color:${a.o?a.t:a.c};margin-top:22px;">${B(d,p+'_titre',defs.titre)}</div>
    <div style="font:400 40px/1.45 var(--f-txt);color:${DS.mid};margin-top:36px;max-width:820px;">${B(d,p+'_txt',defs.txt)}</div>
  </div>
  <div style="position:absolute;left:110px;right:110px;top:${VY(720)}px;background:#fff;border:2px solid var(--c-ligne);border-radius:30px;padding:76px 60px 56px;box-shadow:0 20px 44px rgba(var(--c-ink-rgb),.1);">
    <span style="position:absolute;top:-34px;left:-24px;transform:rotate(-6deg);background:${a.c};color:#fff;font:600 36px/1 var(--f-txt);padding:16px 30px;border-radius:14px;box-shadow:0 0 24px rgba(${a.rgb},.42);">${B(d,p+'_tag','Exemples :')}</span>
    <div style="display:flex;flex-direction:column;gap:26px;font:400 38px/1.4 var(--f-txt);color:${DS.ink};">${ex}</div>
  </div>
  `);
}

const PAGES = {
/* ---------- Ouverture ---------- */
'1a':(d,v,i,t)=>{const a=ACC(d,'fuchsia');return PW(DS.warm,`${PGRID(DS.warm,false)}
  ${PHALO('bottom:-320px;right:-320px',`rgba(${a.rgb},.26)`)}
  ${PH(v,i,t,false)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(260)}px;display:flex;flex-direction:column;align-items:flex-start;gap:8px;">
    <div style="font:300 96px/1.05 var(--f-titre);letter-spacing:-.03em;color:${DS.ink};">${B(d,'p1a_t1','Tu passes')}</div>
    <div style="font:800 118px/1.02 var(--f-titre);letter-spacing:-.045em;color:${DS.ink};white-space:nowrap;">${B(d,'p1a_t2','3h sur un post')}</div>
    <div style="display:flex;align-items:center;gap:26px;margin-top:22px;white-space:nowrap;">
      <span style="font:300 96px/1 var(--f-titre);letter-spacing:-.03em;color:${DS.ink};">${B(d,'p1a_t3','qui fait')}</span>
      ${PSEL(d,'p1a_hl','12 likes ?',a,false,"700 104px/1.12 var(--f-accent)")}
    </div>
    <div style="font:400 44px/1.5 var(--f-txt);color:${DS.mid};margin-top:70px;max-width:820px;">${B(d,'p1a_txt',"On va régler ça. Je te montre ma méthode pour écrire plus vite avec l'IA, <b>sans perdre ta voix</b>.")}</div>
  </div>
  <div style="position:absolute;right:90px;bottom:${VY(90)}px;background:var(--c-ink);color:#fff;font:600 36px/1 var(--f-txt);padding:22px 38px;border-radius:100px;white-space:nowrap;box-shadow:0 0 0 3px rgba(var(--c-acc-rgb),.35),0 0 30px rgba(var(--c-acc-rgb),.3);">${B(d,'p1a_btn','Swipe →')}</div>`);},

'2f':(d,v,i,t)=>{const a=ACC(d,'fuchsia');return PW(DS.pale,`
  ${PHALO('top:-300px;right:-300px',`rgba(${a.rgb},.24)`)}
  <div style="position:absolute;left:110px;right:110px;top:${VY(260)}px;display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:50px;">
    <div style="font:400 48px/1.45 var(--f-txt);color:${DS.ink};">${B(d,'p2f_p1',"Quand j'ai commencé les <b>stories face caméra</b>, ce qui me bloquait le plus, c'était de <b>dire bonjour</b>.")}</div>
    <div style="font:400 48px/1.45 var(--f-txt);color:${DS.ink};">${B(d,'p2f_p2',"Je me sentais ridicule, avec l'impression de jouer")} <span style="font:700 48px/1 var(--f-accent);color:${a.c};">${B(d,'p2f_em',"l'influenceuse.")}</span></div>
    <div style="position:relative;background:rgba(${a.rgb},${a.o?.3:.2});padding:34px 44px;margin-top:20px;font:600 46px/1.4 var(--f-txt);color:${DS.ink};">${B(d,'p2f_chute',"Alors j'ai testé d'autres façons d'ouvrir. Je t'en partage 19.")}${SEL(a.c)}</div>
  </div>
  ${PH(v,i,t,false)}`);},

'1m':(d,v,i,t)=>{const a=ACC(d,'fuchsia');return PW(DS.warm,`
  ${PPHOTO(d,'left:0;right:0;top:0;height:'+VY(1000)+'px','cover','center top','Ta photo souvenir')}
  <div style="position:absolute;left:0;right:0;top:${VY(560)}px;bottom:0;background:linear-gradient(180deg,rgba(var(--c-fond-rgb),0) 0%,var(--c-fond) 220px,var(--c-fond) 100%);"></div>
  ${PH(v,i,t,true,true)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(740)}px;display:flex;flex-direction:column;align-items:flex-start;gap:14px;">
    <span style="font:700 30px/1 var(--f-txt);letter-spacing:.12em;text-transform:uppercase;color:#fff;background:var(--c-acc2);padding:14px 26px;border-radius:100px;">${B(d,'p1m_tag','Il y a 3 ans')}</span>
    <div style="font:800 82px/1.08 var(--f-titre);letter-spacing:-.04em;color:${DS.ink};margin-top:18px;">${B(d,'p1m_t1','Je faisais tout toute seule')}</div>
    <div style="font:300 60px/1.2 var(--f-titre);letter-spacing:-.02em;color:${DS.ink};">${B(d,'p1m_t2','et je publiais tard le soir,')} <span style="font:700 58px/1 var(--f-accent);letter-spacing:0;color:${a.c};">${B(d,'p1m_em','épuisée.')}</span></div>
  </div>`);},

/* ---------- Paragraphe (02/10) : une phrase = un bloc, une seule taille, mise en avant INTÉGRÉE
   au texte (<b> gras, <i> police du mot fort, <mark> surligné). Remplace la 1b quand le grand mot n'est pas un vrai titre. ---------- */
'pp':(d,v,i,t)=>{const a=ACC(d,'fuchsia');const n=!!d.nuit;
  return PW(n?DS.nuit:DS.warm,`${n?PGRID('var(--c-ink)',true)+PNUITHALOS():PHALO('top:-300px;right:-300px',`rgba(${a.rgb},.24)`)}
  ${PH(v,i,t,n)}
  <div class="pp-bloc" style="--acc:${a.c};--accrgb:${a.rgb};position:absolute;left:90px;right:90px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:40px;padding-top:${VY(120)}px;box-sizing:border-box;">
    ${d.pp_t?`<div style="font:800 76px/1.08 var(--f-titre);letter-spacing:-.035em;color:${n?'#fff':DS.ink};">${B(d,'pp_t','Le titre')}</div>`:''}
    <div class="pp-txt" style="font:400 54px/1.45 var(--f-txt);color:${n?'rgba(255,255,255,.92)':DS.ink};">${B(d,'pp_txt',"Un paragraphe <b>complet</b>, avec le mot <mark>mis en avant</mark> dans la phrase, à la <i>même taille</i>.")}</div>
    ${d.pp_txt2?`<div class="pp-txt" style="font:400 54px/1.45 var(--f-txt);color:${n?'rgba(255,255,255,.92)':DS.ink};">${B(d,'pp_txt2','')}</div>`:''}
  </div>`,n);},

/* ---------- Image pleine largeur (02/10, 3e tour) : un visuel qui se lit sans cadre (avant/après, capture),
   titre optionnel au-dessus. « Dommage que ce soit dans un cadre, ça réduit la taille et la lisibilité. » ---------- */
'im':(d,v,i,t)=>{const a=ACC(d,'fuchsia');
  const shot=d.bg?slotBlk(d,'position:absolute;inset:0;width:100%;height:100%;',photoInner(d,0)):'';
  return PW(DS.warm,`${PHALO('top:-300px;right:-300px',`rgba(${a.rgb},.22)`)}
  ${PH(v,i,t,false)}
  ${d.im_t?`<div style="position:absolute;left:90px;right:90px;top:${VY(170)}px;font:800 66px/1.08 var(--f-titre);letter-spacing:-.035em;color:${DS.ink};">${B(d,'im_t','Le titre')} <span style="font:700 66px/1 var(--f-accent);color:${a.c};">${B(d,'im_em','')}</span></div>`:''}
  <div style="position:absolute;left:40px;right:40px;top:${VY(d.im_t?360:170)}px;bottom:${VY(40)}px;">${shot}</div>`);},

/* ---------- Appel à l'action avec mockup (02/10) : le mockup de l'offre ou du freebie en haut,
   l'appel à commenter dessous. Mockup = image (bg), réutilisable d'un carrousel à l'autre. ---------- */
'cm':(d,v,i,t)=>{const a=ACC(d,'fuchsia');
  const shot=d.bg?slotBlk(d,'position:absolute;inset:0;width:100%;height:100%;',photoInner(d,0)):`<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:${DS.blue};font:600 36px var(--f-txt);">Mockup (panneau « Photo de fond »)</div>`;
  return PW(DS.warm,`${PHALO('top:-300px;right:-300px',`rgba(${a.rgb},.24)`)}${PHALO('bottom:-300px;left:-300px','rgba(var(--c-acc2-rgb),.22)')}
  ${PH(v,i,t,false)}
  <div style="position:absolute;left:70px;right:70px;top:${VY(150)}px;height:${VY(700)}px;">${shot}</div>
  <div style="position:absolute;left:90px;right:90px;top:${VY(880)}px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:18px;">
    <div style="font:800 64px/1.08 var(--f-titre);letter-spacing:-.035em;color:${DS.ink};text-wrap:balance;">${B(d,'cm_t1','Le bénéfice concret')}</div>
    <div style="display:flex;align-items:center;gap:26px;margin-top:26px;white-space:nowrap;">
      <span style="font:300 56px/1 var(--f-titre);color:${DS.ink};">${B(d,'cm_t3','Commente')}</span>
      <span style="position:relative;display:inline-block;font:700 104px/1.1 var(--f-accent);color:${DS.ink};background:rgba(${a.rgb},.22);padding:0 22px 8px;">${B(d,'cm_mot','MOT')}${SEL(a.c)}</span>
    </div>
    <div style="font:500 40px/1.3 var(--f-txt);color:${DS.mid};">${B(d,'cm_t4',"et je t'envoie le lien 💌")}</div>
  </div>`);},

/* ---------- Moments forts (nuit) ---------- */
'1b':(d,v,i,t)=>PW(DS.nuit,`${PGRID('var(--c-ink)',true)}${PNUITHALOS()}
  ${PH(v,i,t,true)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(360)}px;display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:10px;">
    <div style="font:300 74px/1.08 var(--f-titre);letter-spacing:-.03em;color:#fff;">${B(d,'p1b_t1','Ton contenu manque')}</div>
    ${PCONT(d,'p1b_big','de toi.',230,10)}
    <div style="font:400 44px/1.5 var(--f-txt);color:rgba(255,255,255,.86);margin-top:60px;max-width:820px;">${B(d,'p1b_txt','Tes posts ressemblent à ceux de tout le monde parce que tu écris avec les mots de tout le monde.')}</div>
  </div>`,true),

'1i':(d,v,i,t)=>{const a=ACC(d,'fuchsia');return PW(DS.nuit,`
  ${PHALO('bottom:-300px;right:-300px',`rgba(${a.rgb},.45)`,860,70)}
  ${PH(v,i,t,true)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(220)}px;display:flex;flex-direction:column;align-items:flex-start;gap:30px;">
    <span style="font:700 30px/1 var(--f-txt);letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.7);border:2px solid rgba(255,255,255,.35);padding:14px 26px;border-radius:100px;">${B(d,'p1i_l1','Mythe')}</span>
    <div style="font:500 68px/1.25 var(--f-titre);letter-spacing:-.02em;color:rgba(255,255,255,.55);text-decoration:line-through;text-decoration-color:var(--c-acc);text-decoration-thickness:6px;">${B(d,'p1i_mythe',"L'IA va écrire à ta place.")}</div>
    <div style="width:100%;height:2px;background:rgba(255,255,255,.18);margin:40px 0 20px;"></div>
    <span style="font:700 30px/1 var(--f-txt);letter-spacing:.14em;text-transform:uppercase;color:#fff;background:${a.c};padding:14px 26px;border-radius:100px;box-shadow:0 0 24px rgba(${a.rgb},.5);">${B(d,'p1i_l2','Réalité')}</span>
    <div style="font:800 86px/1.12 var(--f-titre);letter-spacing:-.04em;color:#fff;">${B(d,'p1i_t1',"L'IA écrit")}</div>
    ${PSEL(d,'p1i_hl','avec toi',a,true,"700 92px/1.12 var(--f-accent)",'margin-top:-10px;')}
    <div style="font:400 42px/1.45 var(--f-txt);color:rgba(255,255,255,.85);margin-top:10px;">${B(d,'p1i_txt','à partir de ce que tu sais déjà.')}</div>
  </div>`,true);},

'1o':(d,v,i,t)=>{
  /* Aucune réponse pré-sélectionnée ni colorée (retour du 01/10 : sinon on croit que c'est la bonne ou ma préférée). */
  const opt=(L,k,def,on)=>PKEEP(d,k)?`<div style="display:flex;align-items:center;gap:26px;background:${on?'rgba(var(--c-acc-rgb),.2)':'rgba(var(--c-fond-rgb),.07)'};border:2px solid ${on?'var(--c-acc)':'rgba(var(--c-fond-rgb),.22)'};border-radius:100px;padding:24px 34px;font:500 42px/1 var(--f-txt);color:#fff;text-align:left;"><span style="font:700 42px/1 var(--f-accent);color:var(--c-acc);">${L}</span>${B(d,k,def)}</div>`:'';
  return PW(DS.nuit,`
  ${PHALO('top:-260px;left:-300px','rgba(var(--c-acc2-rgb),.45)',820,70)}${PHALO('bottom:-300px;right:-300px','rgba(var(--c-acc-rgb),.45)',860,70)}
  ${PH(v,i,t,true)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(200)}px;display:flex;flex-direction:column;align-items:center;text-align:center;">
    ${PCONT(d,'p1o_big','Et toi ?',220,10)}
    <div style="font:800 70px/1.15 var(--f-titre);letter-spacing:-.035em;color:#fff;margin-top:30px;">${B(d,'p1o_q','Tu passes combien de temps sur un seul post ?')}</div>
    <div style="display:flex;flex-direction:column;gap:22px;width:100%;margin-top:60px;">
      ${opt('A','p1o_a',"moins d'1h",false)}${opt('B','p1o_b','entre 1h et 3h',false)}${opt('C','p1o_c',"j'ose même pas compter",false)}
    </div>
    <div style="font:600 38px/1 var(--f-txt);color:rgba(255,255,255,.85);margin-top:50px;">${B(d,'p1o_cta','Réponds en commentaire ↓')}</div>
  </div>`,true);},

/* ---------- Méthode ---------- */
'1e':(d,v,i,t)=>{const a=ACC(d,'fuchsia');
  /* La barre suit le texte « Étape 2 sur 5 » : pas de réglage à part à tenir à jour. */
  const mm=/(\d+)\D+(\d+)/.exec(String(val(d,'p1e_kick','Étape 1 sur 5')).replace(/<[^>]*>/g,''));
  const tot=mm?Math.max(1,Math.min(8,+mm[2])):5, on=mm?Math.max(1,Math.min(tot,+mm[1])):1;
  const bar=Array.from({length:tot},(_,k)=>`<div style="flex:1;height:14px;border-radius:100px;background:${k<on?a.c:'var(--c-ligne)'};${k<on?`box-shadow:0 0 16px rgba(${a.rgb},.5);`:''}"></div>`).join('');
  return PW(DS.warm,`
  ${PHALO('top:-300px;right:-300px',`rgba(${a.rgb},.24)`)}
  ${PH(v,i,t,false)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(200)}px;display:flex;flex-direction:column;align-items:flex-start;">
    ${PCONT(d,'p1e_num','01',300,10)}
    <div style="font:700 32px/1 var(--f-txt);letter-spacing:.14em;text-transform:uppercase;color:${a.c};margin-top:30px;">${B(d,'p1e_kick','Étape 1 sur 5')}</div>
    <div data-titre="1" style="font:800 110px/1.05 var(--f-titre);letter-spacing:-.045em;color:${DS.ink};margin-top:24px;">${B(d,'p1e_t','Vide ta tête')}</div>
    <div style="font:400 44px/1.5 var(--f-txt);color:${DS.mid};margin-top:36px;max-width:840px;">${B(d,'p1e_txt',"Note en vrac tout ce que tu veux dire, sans filtre. Fautes comprises. L'IA fera le tri, toi tu gardes le fond.")}</div>
  </div>
  <div style="position:absolute;left:90px;right:90px;bottom:${VY(110)}px;display:flex;gap:14px;">${bar}</div>`);},

'2d':(d,v,i,t)=>pageStrategie(d,v,i,t,'p2d','fuchsia',DS.warm,PHALO('bottom:-300px;right:-300px','rgba(var(--c-acc-rgb),.22)'),
  {kick:'Stratégie 1',titre:"Commence au milieu de l'histoire",txt:"Ta lectrice doit avoir l'impression d'arriver <b>en pleine conversation</b>, dans le vif du sujet.",
   x:["1. Bref, je <b>sors d'un appel</b> client et il faut que je te raconte.","2. Donc là, j'ai <b>jeté mon planning</b> à la poubelle.","3. Je t'explique <b>pourquoi j'ai supprimé</b> ce post."]},true),
'2e':(d,v,i,t)=>pageStrategie(d,v,i,t,'p2e','orange',DS.ivory,PHALO('top:-300px;left:-300px','rgba(var(--c-acc2-rgb),.28)'),
  {kick:'Stratégie 2',titre:"Va à contre-courant d'une idée reçue",txt:"Inutile d'être provoc'. Dis simplement <b>l'inverse</b> de ce que ta cible s'attend à entendre.",
   x:["4. J'ai <b>arrêté de poster</b> tous les jours. Mes ventes ont suivi.","5. On te dit de tout automatiser. Moi, je garde <b>3 choses à la main</b>.","6. Ta niche est trop large ? Et si c'était <b>ton message</b> le souci ?"]}),

'1j':(d,v,i,t)=>{const a=ACC(d,'orange');return PW(DS.warm,`
  ${PHALO('top:-300px;left:-300px',`rgba(${a.rgb},.3)`)}
  ${PH(v,i,t,false)}
  ${PTITRE(d,'p1j','Le prompt','à','copier',a,180)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(450)}px;background:#fff;border:2px solid var(--c-ligne);border-radius:30px;box-shadow:0 24px 50px rgba(var(--c-ink-rgb),.12);overflow:hidden;">
    <div style="display:flex;align-items:center;gap:14px;padding:26px 34px;border-bottom:2px solid var(--c-ivoire);">
      <span style="width:20px;height:20px;border-radius:50%;background:var(--c-ligne);"></span><span style="width:20px;height:20px;border-radius:50%;background:var(--c-ligne);"></span><span style="width:20px;height:20px;border-radius:50%;background:var(--c-ligne);"></span>
      <span style="margin-left:auto;font:700 28px/1 var(--f-txt);color:var(--c-acc2-txt);background:rgba(var(--c-acc2-rgb),.14);padding:10px 20px;border-radius:100px;">${B(d,'p1j_outil','Claude')}</span>
    </div>
    <div style="padding:36px 40px 44px;">
      <div class="pg-prompt" style="background:var(--c-ivoire);border-radius:24px;padding:32px 36px;font:500 36px/1.5 var(--f-txt);color:${DS.ink};">${B(d,'p1j_prompt',"Tu es ma copywriter. Voici 3 de mes posts qui ont bien marché : <b>[colle-les]</b>. Analyse mon ton, puis réécris ce brouillon avec la même voix : <b>[ton brouillon]</b>")}</div>
    </div>
  </div>
  <div style="position:absolute;left:90px;bottom:${VY(100)}px;background:var(--c-acc2);color:#fff;font:600 36px/1 var(--f-txt);padding:24px 40px;border-radius:100px;white-space:nowrap;box-shadow:0 0 30px rgba(var(--c-acc2-rgb),.45);">${B(d,'p1j_btn','Enregistre ce post ✨')}</div>`);},

'1f':(d,v,i,t)=>{const a=ACC(d,'fuchsia');
  const defs=['Ta 1re ligne donne envie de lire la suite','Tu parles à une seule personne','Il y a un exemple concret',"Tu l'as relu à voix haute","Ton appel à l'action est clair"];
  const rows=[1,2,3,4,5].filter(n=>PKEEP(d,'p1f_i'+n)).map(n=>{const on=d['p1f_c'+n]!=null?!!d['p1f_c'+n]:n<=3;
    return `<div style="display:flex;align-items:flex-start;gap:28px;"><span data-toggle="p1f_c${n}" data-def="${n<=3?1:0}" title="Clique pour cocher / décocher" style="cursor:pointer;display:flex;">${PCHK(on)}</span><span style="font:500 40px/1.35 var(--f-txt);color:${DS.ink};">${B(d,'p1f_i'+n,defs[n-1])}</span></div>`;}).join('');
  return PW(DS.ivory,`${PHALO('bottom:-300px;left:-300px',`rgba(${a.rgb},.22)`)}
  ${PH(v,i,t,false)}
  ${PTITRE(d,'p1f','Avant de publier,','vérifie','ça',a,180)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(460)}px;background:#fff;border:2px solid var(--c-ligne);border-radius:36px;padding:40px 50px;box-shadow:0 18px 40px rgba(var(--c-ink-rgb),.08);display:flex;flex-direction:column;gap:34px;">${rows}</div>`);},

'1g':(d,v,i,t)=>{const a=ACC(d,'fuchsia');return PW(DS.warm,`${PGRID(DS.warm,false)}
  ${PH(v,i,t,false)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(180)}px;bottom:70px;display:flex;flex-direction:column;justify-content:center;">
    <div style="background:var(--c-ivoire);border:2px solid var(--c-ligne);border-radius:36px;padding:44px 50px 60px;display:flex;flex-direction:column;gap:26px;">
      <span style="align-self:flex-start;font:700 30px/1 var(--f-txt);letter-spacing:.12em;text-transform:uppercase;color:${DS.blue};background:#fff;padding:14px 26px;border-radius:100px;">${B(d,'p1g_l1','Avant')}</span>
      <div style="font:400 44px/1.45 var(--f-txt);color:${DS.blue};">${B(d,'p1g_avant','« Découvrez notre accompagnement sur-mesure pour booster votre visibilité en ligne. »')}</div>
    </div>
    <div style="align-self:center;position:relative;width:110px;height:110px;margin:-40px 0;z-index:2;border-radius:50%;background:${a.c};color:#fff;display:flex;align-items:center;justify-content:center;font:700 56px/1 var(--f-titre);box-shadow:0 0 30px rgba(${a.rgb},.5);">↓</div>
    <div style="background:#fff;border:3px solid ${a.c};border-radius:36px;padding:64px 50px 50px;display:flex;flex-direction:column;gap:26px;box-shadow:0 18px 44px rgba(${a.rgb},.16);">
      <span style="align-self:flex-start;font:700 30px/1 var(--f-txt);letter-spacing:.12em;text-transform:uppercase;color:#fff;background:${a.c};padding:14px 26px;border-radius:100px;">${B(d,'p1g_l2','Après')}</span>
      <div style="font:600 46px/1.45 var(--f-txt);color:${DS.ink};">${B(d,'p1g_apres','« Tu postes et personne ne réagit ? On va trouver les mots qui font dire :')} <span style="color:${a.c};">${B(d,'p1g_em',"c'est moi, ça.")}</span>${B(d,'p1g_fin',' »')}</div>
    </div>
  </div>`);},

'1h':(d,v,i,t)=>{const a=ACC(d,'orange');
  const col=(p,defs,bad)=>[1,2,3].filter(n=>PKEEP(d,p+n)).map(n=>`<div style="font:${bad?500:600} 36px/1.4 'Poppins',sans-serif;color:${bad?DS.mid:DS.ink};">${B(d,p+n,defs[n-1])}</div>`).join('');
  return PW(DS.ivory,`${PHALO('top:-300px;right:-300px','rgba(var(--c-acc-rgb),.22)')}
  ${PH(v,i,t,false)}
  ${PTITRE(d,'p1h','Comment tu parles','à','Claude',a,180)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(460)}px;display:grid;grid-template-columns:1fr 1fr;gap:28px;">
    <div style="background:#fff;border:2px solid var(--c-ligne);border-radius:32px;padding:40px 34px;display:flex;flex-direction:column;gap:30px;">
      <div style="font:700 40px/1 var(--f-txt);color:${DS.blue};">${B(d,'p1h_l1','❌ À éviter')}</div>
      ${col('p1h_n',['« Écris-moi un post sur le marketing »','Garder la 1re réponse','Copier-coller tel quel'],true)}
    </div>
    <div style="background:#fff;border:3px solid var(--c-acc);border-radius:32px;padding:40px 34px;display:flex;flex-direction:column;gap:30px;box-shadow:0 18px 40px rgba(var(--c-acc-rgb),.16);">
      <div style="font:700 40px/1 var(--f-txt);color:var(--c-acc);">${B(d,'p1h_l2','✅ À faire')}</div>
      ${col('p1h_o',['Donner ton contexte et ta cible','Faire 3 allers-retours','Repasser le texte en ta voix'],false)}
    </div>
  </div>`);},

'1q':(d,v,i,t)=>{const a=ACC(d,'orange');
  const defs=[['Idées de posts','10 angles en 2 min'],['Réécriture','mes brouillons, en ma voix'],['Emails','la newsletter du jeudi'],['Réponses DM','les questions récurrentes']];
  const cards=[1,2,3,4].filter(n=>PKEEP(d,'p1q_h'+n)).map((n,k)=>`<div style="background:#fff;border:2px solid var(--c-ligne);border-radius:32px;padding:44px 38px;display:flex;flex-direction:column;gap:18px;box-sizing:border-box;"><div style="display:flex;align-items:center;gap:20px;"><span style="font:700 64px/1 var(--f-accent);color:var(--c-acc);">${k+1}</span><span style="font:700 42px/1.15 var(--f-txt);color:${DS.ink};">${B(d,'p1q_h'+n,defs[n-1][0])}</span></div><span style="font:400 34px/1.35 var(--f-txt);color:${DS.mid};">${B(d,'p1q_s'+n,defs[n-1][1])}</span></div>`).join('');
  return PW(DS.ivory,`${PHALO('bottom:-300px;left:-300px',`rgba(${a.rgb},.26)`)}
  ${PH(v,i,t,false)}
  <div data-titre="1" style="position:absolute;left:90px;right:90px;top:${VY(180)}px;">
    <div style="font:300 76px/1.05 var(--f-titre);letter-spacing:-.03em;color:${DS.ink};">${B(d,'p1q_t1','Ce que je confie')}</div>
    <div style="font:800 96px/1.05 var(--f-titre);letter-spacing:-.04em;color:${DS.ink};">${B(d,'p1q_t2','à')} <span style="font:700 92px/1 var(--f-accent);letter-spacing:0;color:${a.c};">${B(d,'p1q_em',"l'IA")}</span> ${B(d,'p1q_t3','chaque semaine')}</div>
  </div>
  <div style="position:absolute;left:90px;right:90px;top:${VY(520)}px;display:grid;grid-template-columns:1fr 1fr;gap:28px;">${cards}</div>`);},

'1p':(d,v,i,t)=>{const a=ACC(d,'fuchsia');
  const st=[['Avant','Je faisais tout à la main, le soir','var(--c-ligne)','var(--c-doux)',false],['Le déclic','Un premier prompt qui me fait gagner 2h','var(--c-acc-clair)','var(--c-acc-clair)',false],["Aujourd'hui",'Un mois de contenus prêt en 2 matinées','var(--c-acc)','var(--c-acc)',true]];
  const rows=[1,2,3].filter(n=>PKEEP(d,'p1p_l'+n)).map(n=>{const s=st[n-1];
    const dot=s[4]?`<span style="flex:none;width:62px;height:62px;border-radius:50%;background:var(--c-acc);box-shadow:0 0 20px rgba(var(--c-acc-rgb),.55);position:relative;z-index:1;"></span>`
      :`<span style="flex:none;width:62px;height:62px;border-radius:50%;background:#fff;border:6px solid ${s[2]};box-sizing:border-box;position:relative;z-index:1;"></span>`;
    return `<div style="display:flex;gap:44px;align-items:flex-start;">${dot}<div style="display:flex;flex-direction:column;gap:10px;"><span style="font:700 44px/1 var(--f-accent);color:${s[3]};">${B(d,'p1p_l'+n,s[0])}</span><span style="font:${s[4]?600:400} 38px/1.35 'Poppins',sans-serif;color:${s[4]?DS.ink:DS.mid};">${B(d,'p1p_d'+n,s[1])}</span></div></div>`;}).join('');
  return PW(DS.warm,`
  ${PHALO('top:-300px;right:-300px',`rgba(${a.rgb},.24)`)}
  ${PH(v,i,t,false)}
  ${PTITRE(d,'p1p',"Comment j'en",'suis','arrivée là',a,180)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(470)}px;">
    <div style="position:absolute;left:28px;top:30px;bottom:30px;width:6px;border-radius:100px;background:linear-gradient(180deg,var(--c-ligne) 0%,var(--c-acc) 100%);"></div>
    <div style="display:flex;flex-direction:column;gap:56px;">${rows}</div>
  </div>`);},

'1n':(d,v,i,t)=>{const a=ACC(d,'fuchsia');return PW(DS.warm,`${PGRID(DS.warm,false)}
  ${PHALO('bottom:-300px;left:-300px','rgba(var(--c-acc2-rgb),.28)')}
  ${PH(v,i,t,false)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(280)}px;display:flex;flex-direction:column;align-items:flex-start;">
    ${PCONT(d,'p1n_mot','Batching',190,10,'white-space:nowrap;')}
    <div style="font:400 38px/1 var(--f-txt);color:${DS.blue};margin-top:30px;">${B(d,'p1n_phon','[ba·tchinng] · nom masculin')}</div>
    <div style="width:140px;height:8px;border-radius:100px;background:${a.c};margin:60px 0;box-shadow:0 0 16px rgba(${a.rgb},.45);"></div>
    <div style="font:500 50px/1.45 var(--f-txt);color:${DS.ink};">${B(d,'p1n_def',"Créer tous tes contenus d'un coup, sur un créneau dédié, au lieu d'improviser chaque matin.")}</div>
    <div style="font:400 40px/1.5 var(--f-txt);color:${DS.mid};margin-top:44px;"><span style="color:${a.c};font-weight:700;">${B(d,'p1n_exl','Ex :')}</span> ${B(d,'p1n_ex','le lundi matin, tu écris les 3 posts de ta semaine.')}</div>
  </div>`);},

'1d':(d,v,i,t)=>{const a=ACC(d,'fuchsia');return PW(DS.warm,`
  <div style="position:absolute;left:50%;top:44%;width:900px;height:700px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(ellipse,rgba(var(--c-acc-rgb),.2) 0%,transparent 68%);"></div>
  ${PH(v,i,t,false)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(250)}px;display:flex;flex-direction:column;align-items:center;text-align:center;">
    <div style="font:300 64px/1.1 var(--f-titre);letter-spacing:-.02em;color:${DS.ink};">${B(d,'p1d_t1',"Avant l'IA, je passais")}</div>
    ${PCONT(d,'p1d_num','3h',440,12,'line-height:1;white-space:nowrap;')}
    <div style="font:800 76px/1.1 var(--f-titre);letter-spacing:-.035em;color:${DS.ink};">${B(d,'p1d_t2','sur un seul carrousel.')}</div>
    <div style="display:flex;align-items:center;gap:20px;margin-top:70px;background:#fff;border:2px solid var(--c-ligne);border-radius:100px;padding:22px 40px;box-shadow:0 10px 26px rgba(var(--c-ink-rgb),.08);">
      <span style="font:400 40px/1 var(--f-txt);color:${DS.mid};">${B(d,'p1d_l',"Aujourd'hui :")}</span>
      <span style="font:700 44px/1 var(--f-accent);color:${a.c};">${B(d,'p1d_v','40 min')}</span>
    </div>
  </div>`);},

/* ---------- Preuve ---------- */
'1c':(d,v,i,t)=>{const a=ACC(d,'fuchsia');return PW(DS.ivory,`${PHALO('top:-300px;left:-300px','rgba(var(--c-acc2-rgb),.28)')}
  ${PH(v,i,t,false)}
  <div style="position:absolute;left:90px;top:${VY(170)}px;font:700 400px/1 var(--f-accent);color:var(--c-rose);-webkit-text-stroke:10px var(--c-acc);paint-order:stroke fill;text-shadow:${RING('var(--c-acc)',5)};">«</div>
  <div style="position:absolute;left:90px;right:90px;top:${VY(560)}px;display:flex;flex-direction:column;align-items:flex-start;gap:14px;">
    <div style="font:800 86px/1.12 var(--f-titre);letter-spacing:-.035em;color:${DS.ink};">${B(d,'p1c_q','Un business qui prospère ne doit pas te priver de')}</div>
    ${PSEL(d,'p1c_hl','ce qui compte.',a,false,"700 90px/1.12 var(--f-accent)",'margin-top:14px;')}
    <div style="font:600 38px/1 var(--f-txt);color:${DS.mid};margin-top:70px;">${B(d,'p1c_aut','Prénom, son activité')}</div>
  </div>`);},

'1l':(d,v,i,t)=>{const a=ACC(d,'fuchsia');
  const ph=d.bg?slotBlk(d,'position:absolute;inset:0;width:100%;height:100%;',photoInner(d,0)):`<span style="display:flex;width:100%;height:100%;align-items:center;justify-content:center;font:600 22px/1.2 var(--f-txt);color:${DS.blue};text-align:center;">photo</span>`;
  return PW(DS.pale,`
  ${PHALO('top:-300px;right:-300px',`rgba(${a.rgb},.26)`)}
  ${PH(v,i,t,false)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(220)}px;font:700 32px/1 var(--f-txt);letter-spacing:.14em;text-transform:uppercase;color:${a.c};">${B(d,'p1l_kick',"Elle l'a testé")}</div>
  <div style="position:absolute;left:90px;right:90px;top:${VY(300)}px;background:#fff;border:2px solid var(--c-ligne);border-radius:40px;padding:70px 64px 60px;box-shadow:0 24px 50px rgba(var(--c-ink-rgb),.1);">
    <div style="position:absolute;top:-70px;right:60px;font:700 220px/1 var(--f-accent);color:var(--c-rose);-webkit-text-stroke:8px var(--c-acc);paint-order:stroke fill;text-shadow:${RING('var(--c-acc)',4)};">”</div>
    <div style="font:600 54px/1.4 var(--f-txt);letter-spacing:-.015em;color:${DS.ink};">${B(d,'p1l_q',"J'ai écrit toute ma semaine de posts en une matinée.")} <span style="background:rgba(${a.rgb},.2);padding:0 6px;">${B(d,'p1l_hl','Et ils me ressemblent vraiment.')}</span></div>
    <div style="display:flex;align-items:center;gap:28px;margin-top:60px;">
      <div style="flex:none;position:relative;width:130px;height:130px;border-radius:50%;overflow:hidden;background:var(--c-ivoire);">${ph}</div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div style="font:700 42px/1 var(--f-txt);color:${DS.ink};">${B(d,'p1l_nom','Prénom N.')}</div>
        <div style="font:400 34px/1 var(--f-txt);color:${DS.blue};">${B(d,'p1l_metier','coach en nutrition')}</div>
      </div>
    </div>
  </div>`);},

'1k':(d,v,i,t)=>{const a=ACC(d,'fuchsia');
  const shot=d.bg?slotBlk(d,'position:absolute;inset:0;width:100%;height:100%;',photoInner(d,0))
    :`<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;color:${DS.blue};font:600 36px/1.35 var(--f-txt);text-align:center;padding:0 60px;box-sizing:border-box;">Ta capture d'écran<span style="font-size:26px;opacity:.75;margin-top:10px;">Notion, Canva, Claude… panneau « Photo de fond »</span></div>`;
  return PW(DS.ivory,`${PHALO('bottom:-300px;right:-300px',`rgba(${a.rgb},.22)`)}
  ${PH(v,i,t,false)}
  ${PTITRE(d,'p1k','Mon tableau','de','contenus',a,180)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(450)}px;height:${VY(760)}px;border-radius:30px;overflow:hidden;border:2px solid var(--c-ligne);background:#fff;box-shadow:0 24px 50px rgba(var(--c-ink-rgb),.14);">${shot}</div>
  ${PKEEP(d,'p1k_tag')?`<div style="position:absolute;right:60px;top:${VY(400)}px;transform:rotate(6deg);background:${a.c};color:#fff;font:600 34px/1.2 var(--f-txt);padding:20px 32px;border-radius:24px;box-shadow:0 0 30px rgba(${a.rgb},.45);white-space:nowrap;">${B(d,'p1k_tag',"prêt 1 mois à l'avance")}</div>`:''}`);},

/* ---------- Fin ---------- */
'1r':(d,v,i,t)=>{const a=ACC(d,'fuchsia');return PW(DS.warm,`
  <div style="position:absolute;left:50%;top:52%;width:1000px;height:900px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(ellipse,rgba(${a.rgb},.22) 0%,transparent 66%);"></div>
  ${PH(v,i,t,false)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(280)}px;background:#fff;border:3px solid ${a.c};border-radius:44px;padding:90px 64px 70px;box-shadow:0 0 60px rgba(${a.rgb},.22);">
    <span style="position:absolute;top:-38px;left:64px;background:${a.c};color:#fff;font:700 34px/1 var(--f-txt);letter-spacing:.1em;text-transform:uppercase;padding:20px 34px;border-radius:100px;box-shadow:0 0 26px rgba(${a.rgb},.5);white-space:nowrap;">${B(d,'p1r_tag','Astuce bonus ✨')}</span>
    <div style="font:300 70px/1.1 var(--f-titre);letter-spacing:-.03em;color:${DS.ink};">${B(d,'p1r_t1','Garde un fichier')}</div>
    <div style="font:700 104px/1.1 var(--f-accent);color:${a.c};margin-top:10px;">${B(d,'p1r_em','« ma voix »')}</div>
    <div style="font:400 44px/1.5 var(--f-txt);color:${DS.mid};margin-top:50px;">${B(d,'p1r_txt',"Tes expressions, tes mots bannis, 3 posts dont tu es fière. Colle-le au début de chaque conversation. L'IA démarre directement avec ton ton.")}</div>
  </div>`);},

'1s':(d,v,i,t)=>{
  const defs=['Vide ta tête','Donne ton contexte','Fais 3 allers-retours','Repasse en ta voix','Programme et respire'];
  const rows=[1,2,3,4,5,6].filter(n=>n<=5?PKEEP(d,'p1s_i'+n):(d['p1s_i6']!=null&&d['p1s_i6']!=='')).map((n,k)=>`<div style="display:flex;align-items:center;gap:30px;background:#fff;border-radius:100px;padding:20px 40px 20px 20px;border:2px solid var(--c-ligne);"><span style="flex:none;width:80px;height:80px;border-radius:50%;background:var(--c-acc);color:#fff;display:flex;align-items:center;justify-content:center;font:700 40px/1 var(--f-accent);box-shadow:0 0 16px rgba(var(--c-acc-rgb),.4);">${k+1}</span><span style="font:600 42px/1.2 var(--f-txt);color:${DS.ink};">${B(d,'p1s_i'+n,defs[n-1]||'')}</span></div>`).join('');
  return PW(DS.ivory,`${PHALO('top:-300px;right:-300px','rgba(var(--c-acc-rgb),.22)')}
  ${PH(v,i,t,false)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(180)}px;display:flex;flex-direction:column;gap:22px;">
  <div style="${String(d.p1s_t||'').length>14?"font:800 96px/1.05 var(--f-titre);letter-spacing:-.04em;":"font:700 120px/1.05 var(--f-accent);"}color:${DS.ink};margin-bottom:30px;">${B(d,'p1s_t','En résumé')}</div>${rows}</div>
  <div style="position:absolute;left:90px;right:90px;bottom:${VY(90)}px;display:flex;align-items:center;justify-content:center;gap:18px;background:var(--c-ink);color:#fff;font:600 38px/1 var(--f-txt);padding:30px 40px;border-radius:100px;box-shadow:0 0 0 3px rgba(var(--c-acc-rgb),.3),0 0 30px rgba(var(--c-acc-rgb),.25);">${B(d,'p1s_btn','Enregistre ce post pour le retrouver')}</div>`);},

'1t':(d,v,i,t)=>{const a=ACC(d,'fuchsia');
  const av=v.avatar?`<img src="${v.avatar}" style="width:100%;height:100%;object-fit:cover;display:block;">`:`<span style="display:flex;width:100%;height:100%;align-items:center;justify-content:center;background:var(--c-nuit1);color:#fff;font:700 40px/1 var(--f-txt);">✨</span>`;
  return PW(DS.nuit,`${PGRID('var(--c-ink)',true)}${PNUITHALOS(.3,.26)}
  ${PH(v,i,t,true)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(250)}px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;">
    <div style="font:300 84px/1.1 var(--f-titre);letter-spacing:-.03em;color:#fff;">${B(d,'p1t_t1','Tu veux mon')}</div>
    <div style="font:800 100px/1.05 var(--f-titre);letter-spacing:-.045em;color:#fff;">${B(d,'p1t_t2','prompt complet ?')}</div>
    <div style="display:flex;align-items:center;gap:28px;margin:70px 0 40px;white-space:nowrap;"><span style="font:300 64px/1 var(--f-titre);letter-spacing:-.02em;color:#fff;">${B(d,'p1t_t3','Commente')}</span><span style="position:relative;display:inline-block;font:700 120px/1.08 var(--f-accent);color:#fff;background:rgba(${a.rgb},.42);padding:0 24px 8px;white-space:nowrap;">${B(d,'p1t_mot','VOIX')}${SEL(a.c,1.1)}</span></div>
    <div style="font:500 44px/1.3 var(--f-txt);color:rgba(255,255,255,.9);max-width:880px;text-wrap:balance;">${B(d,'p1t_t4',"et je te l'envoie en DM ✨")}</div>
  </div>
  <div style="position:absolute;left:90px;right:90px;bottom:${VY(90)}px;display:flex;align-items:center;gap:30px;">
    <div style="flex:none;width:120px;height:120px;border-radius:50%;overflow:hidden;border:4px solid var(--c-acc);box-shadow:0 0 24px rgba(var(--c-acc-rgb),.5);">${av}</div>
    <div style="display:flex;flex-direction:column;gap:10px;">
      <div style="font:700 32px/1 var(--f-txt);color:#fff;">${B(d,'sig',null,esc(v.handle))}</div>
      <div style="font:400 32px/1.3 var(--f-txt);color:rgba(255,255,255,.75);">${B(d,'p1t_bio',"Ta promesse en une ligne")}</div>
    </div>
  </div>`,true);},

'2g':(d,v,i,t)=>PW(DS.nuit,`${PNUITHALOS(.28,.24)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(400)}px;display:flex;flex-direction:column;align-items:center;text-align:center;">
    <div style="font:300 64px/1 var(--f-titre);letter-spacing:-.02em;color:#fff;">${B(d,'p2g_t1',"Maintenant, plus qu'à")}</div>
    ${PCONT(d,'p2g_big','ENREGISTRER',124,9,'margin-top:24px;white-space:nowrap;line-height:1.1;')}
    <div style="position:relative;margin-top:50px;background:rgba(var(--c-acc-rgb),.18);border:2px solid rgba(var(--c-acc-rgb),.7);border-radius:24px;padding:40px 56px;font:500 46px/1.4 var(--f-txt);color:#fff;">${B(d,'p2g_txt','ce post et le <b>tester</b> dans tes prochaines stories.')}
      ${PKEEP(d,'p2g_tag')?`<span style="position:absolute;right:-40px;bottom:-56px;transform:rotate(-7deg);background:var(--c-acc2);color:#fff;font:600 38px/1 var(--f-accent);padding:18px 30px;border-radius:14px;white-space:nowrap;box-shadow:0 0 26px rgba(var(--c-acc2-rgb),.5);">${B(d,'p2g_tag','et abonne-toi !')}</span>`:''}
    </div>
  </div>
  ${PH(v,i,t,true)}`,true),

'2c':(d,v,i,t)=>PW('var(--c-ink)',`${PFULL(d)}
  <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(var(--c-ink-rgb),.8) 0%,rgba(var(--c-ink-rgb),.3) 30%,transparent 50%);"></div>
  ${PH(v,i,t,true,true)}
  <div style="position:absolute;left:80px;right:80px;top:${VY(510)}px;background:rgba(var(--c-ink-rgb),.93);border:2px solid rgba(var(--c-acc-rgb),.5);border-radius:44px;padding:56px;display:flex;flex-direction:column;align-items:center;text-align:center;box-shadow:0 30px 60px rgba(var(--c-nuit3-rgb),.5),0 0 60px rgba(var(--c-acc-rgb),.2);">
    <div style="display:flex;align-items:center;gap:22px;">
      <span style="font:400 48px/1 var(--f-txt);color:#fff;">${B(d,'p2c_t1','Commente')}</span>
      <span style="font:700 46px/1 var(--f-accent);color:#fff;background:rgba(var(--c-acc2-rgb),.35);border:2px solid var(--c-acc2);padding:14px 26px;border-radius:16px;">« ${B(d,'p2c_mot','GUIDE')} »</span>
    </div>
    <div style="font:800 74px/1.08 var(--f-titre);letter-spacing:-.045em;color:#fff;margin-top:34px;">${B(d,'p2c_t2','et récupère mes')}</div>
    <div style="display:flex;align-items:center;gap:24px;margin-top:6px;white-space:nowrap;">
      <span style="font:800 84px/1.08 var(--f-titre);letter-spacing:-.045em;color:#fff;">${B(d,'p2c_t3','5 modèles')}</span>
      <span style="width:100px;height:100px;border-radius:26px;background:var(--c-fond);display:flex;align-items:center;justify-content:center;font-size:54px;line-height:1;transform:rotate(-6deg);border:3px solid var(--c-acc2);">✨</span>
      <span style="font:800 84px/1.08 var(--f-titre);letter-spacing:-.045em;color:#fff;">${B(d,'p2c_t4','prêts')}</span>
    </div>
    ${PCONT(d,'p2c_big','à copier',110,8,'margin-top:10px;line-height:1.1;')}
  </div>
  <div style="position:absolute;left:120px;right:120px;bottom:${VY(60)}px;text-align:center;font:500 34px/1.45 var(--f-txt);color:#fff;">${B(d,'p2c_ps','P.S. Abonne-toi à')} <span style="color:var(--c-acc-clair);font-weight:700;">${B(d,'sig',null,esc(v.handle))}</span> ${B(d,'p2c_ps2','et vérifie tes demandes de messages.')}</div>`,true),

/* ---------- Pages photo « skill » ---------- */
'2a':(d,v,i,t)=>PW('var(--c-ink)',`${PFULL(d)}
  <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(var(--c-ink-rgb),.88) 0%,rgba(var(--c-ink-rgb),.6) 36%,rgba(var(--c-ink-rgb),.1) 58%,transparent 70%);"></div>
  ${PH(v,i,t,true,true)}
  <div style="position:absolute;left:0;right:0;top:${VY(720)}px;display:flex;flex-direction:column;align-items:center;text-align:center;">
    <div style="font:800 140px/1 var(--f-titre);letter-spacing:-.06em;color:#fff;white-space:nowrap;"><span style="color:var(--c-acc);text-shadow:0 0 30px rgba(var(--c-acc-rgb),.6);">/</span>${B(d,'p2a_nom','ta-ressource')}</div>
    <div style="font:500 40px/1.45 var(--f-txt);color:#fff;max-width:840px;margin-top:40px;">${B(d,'p2a_txt','Présente ta ressource en deux lignes : ce qu\'elle fait, et ce que ta lectrice y gagne.')}</div>
  </div>
  <div style="position:absolute;right:70px;bottom:${VY(70)}px;background:#fff;color:var(--c-ink);font:800 34px/1 var(--f-txt);letter-spacing:.04em;text-transform:uppercase;padding:22px 36px;border-radius:100px;white-space:nowrap;box-shadow:0 0 0 3px rgba(var(--c-acc-rgb),.45),0 0 30px rgba(var(--c-acc-rgb),.35);">${B(d,'p2a_btn','Swipe →')}</div>`,true),

'2b':(d,v,i,t)=>PW('var(--c-ink)',`${PFULL(d)}
  <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(var(--c-ink-rgb),.85) 0%,rgba(var(--c-ink-rgb),.55) 40%,rgba(var(--c-ink-rgb),.1) 60%,transparent 72%);"></div>
  ${PH(v,i,t,true,true)}
  <div style="position:absolute;left:0;right:0;top:${VY(600)}px;display:flex;flex-direction:column;align-items:center;text-align:center;">
    <div style="font:300 88px/1 var(--f-titre);letter-spacing:-.03em;color:#fff;">${B(d,'p2b_t1','Mes outils')}</div>
    <div style="display:flex;align-items:center;gap:30px;margin-top:6px;">
      <span style="font:800 190px/1 var(--f-titre);letter-spacing:-.06em;color:#fff;">${B(d,'p2b_t2','Top 5')}</span>
      <span style="width:150px;height:150px;border-radius:36px;background:var(--c-fond);display:flex;align-items:center;justify-content:center;font-size:84px;line-height:1;transform:rotate(8deg);box-shadow:0 0 40px rgba(var(--c-acc2-rgb),.55);border:4px solid var(--c-acc2);">✨</span>
    </div>
    ${PCONT(d,'p2b_big','secrets',150,9)}
    <div style="font:300 56px/1 var(--f-titre);letter-spacing:-.02em;color:#fff;margin-top:14px;">${B(d,'p2b_t3','pour tes carrousels')}</div>
  </div>
  <div style="position:absolute;left:0;right:0;bottom:${VY(80)}px;display:flex;justify-content:center;"><span style="background:#fff;color:var(--c-ink);font:800 36px/1 var(--f-txt);letter-spacing:.04em;text-transform:uppercase;padding:24px 42px;border-radius:100px;white-space:nowrap;box-shadow:0 0 0 3px rgba(var(--c-acc-rgb),.45),0 0 30px rgba(var(--c-acc-rgb),.35);">${B(d,'p2b_btn','Pique-les →')}</span></div>`,true),
};

/* Rangement du sélecteur, dans l'ordre du rythme d'un carrousel type. */
const PAGE_GROUPS=[
  ['Ouverture',[['1a',"Accroche d'ouverture"],['2f','Intro récit perso'],['1m','Storytelling photo']]],
  ['Moment fort (fond nuit)',[['1b','Constat / problème'],['1i','Mythe / réalité'],['1o',"Question à l'audience"]]],
  ['Méthode',[['1e','Étape de méthode'],['2d','Stratégie + exemples'],['2e','Stratégie + exemples (2e couleur)'],['1j','Prompt à copier'],['1f','Checklist'],['1g','Avant / après'],['1h','À éviter / à faire'],['1q','Grille de 4'],['1p','Parcours / timeline'],['1n','Définition'],['1d','Chiffre clé']]],
  ['Preuve',[['1c','Citation'],['1l','Témoignage'],['1k',"Capture d'écran"]]],
  ['Fin',[['1r','Astuce bonus'],['1s','Récap'],['1t','CTA final (mot-clé)'],['2g','Final « Enregistrer »'],['2c','CTA carte sombre sur photo']]],
  ['Pages photo plein cadre',[['2a','Ressource plein cadre'],['2b',"Couverture d'une série d'outils"]]]
];
/* Fond de chaque modèle, pour le contrôle du rythme : deux fonds clairs
   identiques ne se suivent pas, 3 pages sombres au plus, jamais côte à côte. */
const PAGE_FOND={'1a':'clair','2f':'rose','1m':'photo','1b':'nuit','1i':'nuit','1o':'nuit','1e':'clair','2d':'clair','2e':'ivoire','1j':'clair','1f':'ivoire','1g':'clair','1h':'ivoire','1q':'ivoire','1p':'clair','1n':'clair','1d':'clair','1c':'ivoire','1l':'rose','1k':'ivoire','1r':'clair','1s':'ivoire','1t':'nuit','2g':'nuit','2c':'photo','2a':'photo','2b':'photo'};
/* Accent par défaut de chaque modèle (celui du design). */
const PAGE_ACC_DEF={'1j':'orange','1h':'orange','1q':'orange','2e':'orange'};

/* ---------- Pages ajoutées pour remplacer les anciens modèles (29/09/2026) ----------
   Même langage que les 27 pages du design : elles couvrent les usages que le
   design ne prévoyait pas (texte libre, abonnement, FAQ, avis en conversation). */
Object.assign(PAGES,{

'nt':(d,v,i,t)=>{const a=ACC(d,'fuchsia'), photo=!!d.bg;
  const carte=`<div style="position:absolute;left:90px;right:90px;top:${VY(photo?330:250)}px;background:#fff;border:2px solid var(--c-ligne);border-radius:40px;overflow:hidden;box-shadow:0 30px 60px rgba(var(--c-ink-rgb),${photo?.35:.12});">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:30px 40px 10px;font:600 34px/1 var(--f-txt);color:${a.c};"><span>‹ Notes</span><span style="font-weight:700;">OK</span></div>
    <div style="padding:10px 50px 60px;">
      <div style="font:500 28px/1 var(--f-txt);color:${DS.blue};text-align:center;margin:10px 0 34px;">${B(d,'pnt_date','16 juillet 2026 à 18:23')}</div>
      <div style="font:800 58px/1.15 var(--f-titre);letter-spacing:-.03em;color:${DS.ink};">${B(d,'pnt_lead','La première ligne fait le titre.')}</div>
      <div style="font:400 42px/1.5 var(--f-txt);color:${DS.mid};margin-top:30px;">${B(d,'pnt_txt',"Le corps de la note, au fil du texte. Le vide en bas est voulu : c'est ça qui fait vraie note.")}</div>
      <div style="height:${VY(120)}px;"></div>
    </div>
  </div>`;
  if(photo) return PW('var(--c-ink)',`${PFULL(d)}
    <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(var(--c-ink-rgb),.7) 0%,rgba(var(--c-ink-rgb),.35) 45%,rgba(var(--c-ink-rgb),.15) 100%);"></div>
    ${PH(v,i,t,true)}${carte}`,true);
  return PW(DS.pale,`${PGRID(DS.pale,false,.08)}${PHALO('top:-300px;right:-300px',`rgba(${a.rgb},.24)`)}${PHALO('bottom:-320px;left:-320px','rgba(var(--c-acc2-rgb),.22)')}
    ${PH(v,i,t,false)}${carte}`);},
'tx':(d,v,i,t)=>{const a=ACC(d,'fuchsia');
  if(d.bg){ /* Texte sur photo : dégradé encre depuis le bas, le visage reste dégagé en haut. */
    return PW('var(--c-ink)',`${PFULL(d)}
    <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(var(--c-ink-rgb),.9) 0%,rgba(var(--c-ink-rgb),.65) 38%,rgba(var(--c-ink-rgb),.1) 60%,transparent 70%);"></div>
    ${PH(v,i,t,true)}
    <div style="position:absolute;left:90px;right:90px;bottom:${VY(110)}px;display:flex;flex-direction:column;align-items:flex-start;">
      <div data-titre="1"><div style="font:300 76px/1.05 var(--f-titre);letter-spacing:-.03em;color:#fff;">${B(d,'ptx_t1','Le titre qui')}</div>
      <div style="font:800 96px/1.05 var(--f-titre);letter-spacing:-.04em;color:#fff;">${B(d,'ptx_t2','accroche')} <span style="font:700 92px/1 var(--f-accent);letter-spacing:0;color:var(--c-acc-clair);">${B(d,'ptx_em','vraiment')}</span></div></div>
      <div style="font:400 44px/1.5 var(--f-txt);color:rgba(255,255,255,.9);margin-top:40px;">${B(d,'ptx_txt','Quelques lignes, pas plus. Une seule idée par page.')}</div>
    </div>`,true);
  }
  /* 27/11/2026 : mes pages intérieures. Fond uni, tout centré, @ en bas à gauche (styles dans « ma-charte »). */
  return `<div class="pgx m-int" style="width:1080px;height:${CH}px;">
    <div class="m-int-leg">${PNUM(i,t)}</div>
    <div class="m-int-corps">
      <div data-titre="1" class="m-int-titre">${B(d,'ptx_t1','Le titre qui')} ${B(d,'ptx_t2','accroche')} <span style="color:${a.c};">${B(d,'ptx_em','vraiment')}</span></div>
      <div class="m-int-texte">${B(d,'ptx_txt','Quelques lignes, pas plus. Une seule idée par page.')}</div>
    </div>
    <div class="m-int-sig">${B(d,'sig',null,footAv(v,40)+esc(v.handle))}</div>
  </div>`;},

'ab':(d,v,i,t)=>{
  const av=v.avatar?`<img src="${v.avatar}" style="width:100%;height:100%;object-fit:cover;display:block;">`:`<span style="display:flex;width:100%;height:100%;align-items:center;justify-content:center;background:var(--c-nuit1);font-size:110px;">✨</span>`;
  return PW(DS.nuit,`${PGRID('var(--c-ink)',true)}${PNUITHALOS(.28,.24)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(230)}px;display:flex;flex-direction:column;align-items:center;text-align:center;">
    <div style="width:300px;height:300px;border-radius:50%;overflow:hidden;border:8px solid var(--c-acc);box-shadow:0 0 60px rgba(var(--c-acc-rgb),.55);">${av}</div>
    <div style="font:700 32px/1 var(--f-txt);color:#fff;margin-top:44px;">${B(d,'sig',null,esc(v.handle))}</div>
    <div style="font:500 24px/1 var(--f-txt);color:rgba(255,255,255,.75);margin-top:8px;">${esc(v.compte||'')}</div>
    <div style="font:300 84px/1.1 var(--f-titre);letter-spacing:-.03em;color:#fff;margin-top:80px;">${B(d,'pab_t1','Tu veux la suite ?')}</div>
    ${PCONT(d,'pab_big','Abonne-toi',150,9,'margin-top:14px;white-space:nowrap;line-height:1.1;')}
    <div style="text-align:left;align-self:stretch;font:400 44px/1.45 var(--f-txt);color:rgba(255,255,255,.88);margin-top:40px;max-width:860px;">${B(d,'pab_txt','Un conseil concret par semaine, testé avant de te le donner.')}</div>
  </div>`,true);},

'fq':(d,v,i,t)=>{const a=ACC(d,'fuchsia');
  const defs=[['Ça marche avec la version gratuite ?',"Oui pour démarrer. La version payante t'évite de tout réexpliquer."],['Il faut savoir coder ?','Non. Tu écris comme tu parles.'],['Combien de temps ça prend ?','Une heure pour poser les bases, ensuite quelques minutes par post.']];
  const items=[1,2,3,4].filter(n=>n<=3?PKEEP(d,'pfq_q'+n):(d.pfq_q4!=null&&d.pfq_q4!=='')).map(n=>`<div style="background:#fff;border:2px solid var(--c-ligne);border-radius:32px;padding:38px 44px;display:flex;flex-direction:column;gap:16px;">
      <div style="display:flex;gap:20px;align-items:flex-start;"><span style="flex:none;font:700 44px/1.1 var(--f-accent);color:${a.c};">?</span><span style="font:700 42px/1.25 var(--f-txt);color:${DS.ink};">${B(d,'pfq_q'+n,(defs[n-1]||['',''])[0])}</span></div>
      <div style="font:400 38px/1.45 var(--f-txt);color:${DS.mid};padding-left:46px;">${B(d,'pfq_a'+n,(defs[n-1]||['',''])[1])}</div>
    </div>`).join('');
  return PW(DS.ivory,`${PHALO('top:-300px;right:-300px',`rgba(${a.rgb},.22)`)}
  ${PH(v,i,t,false)}
  ${PTITRE(d,'pfq','Tes questions,','mes','réponses',a,180)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(440)}px;display:flex;flex-direction:column;gap:26px;">${items}</div>`);},

'cv':(d,v,i,t)=>{const a=ACC(d,'fuchsia');
  const msgs=Array.isArray(d.pcv_msgs)&&d.pcv_msgs.length?d.pcv_msgs:[{who:'in',text:"J'étais sceptique au départ…"},{who:'in',text:'Ça a tout changé. Je suis bluffée.'},{who:'out',text:"C'est exactement ce que j'espérais 🤍"}];
  const bulles=msgs.map((m,k)=>{const out=m.who==='out';
    return `<div style="align-self:${out?'flex-end':'flex-start'};max-width:78%;background:${out?'var(--c-acc)':'var(--c-ivoire)'};color:${out?'#fff':DS.ink};font:500 38px/1.4 var(--f-txt);padding:24px 32px;border-radius:40px;${out?'border-bottom-right-radius:12px;':'border-bottom-left-radius:12px;'}">${B(d,'pcv_msgs.'+k+'.text',m.text)}</div>`;}).join('');
  return PW(DS.pale,`${PGRID(DS.pale,false,.08)}
  ${PHALO('top:-300px;right:-300px',`rgba(${a.rgb},.26)`)}
  ${PH(v,i,t,false)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(200)}px;font:700 32px/1 var(--f-txt);letter-spacing:.14em;text-transform:uppercase;color:${a.c};">${B(d,'pcv_kick',"Elle m'a écrit")}</div>
  <div style="position:absolute;left:90px;right:90px;top:${VY(270)}px;background:#fff;border:2px solid var(--c-ligne);border-radius:40px;overflow:hidden;box-shadow:0 24px 50px rgba(var(--c-ink-rgb),.1);">
    <div style="display:flex;align-items:center;gap:20px;padding:30px 40px;border-bottom:2px solid var(--c-ivoire);">
      <span style="width:64px;height:64px;border-radius:50%;background:var(--c-rose);color:var(--c-acc);display:flex;align-items:center;justify-content:center;font:700 30px/1 var(--f-txt);">${esc(String(val(d,'pcv_nom','Prénom N.')).replace(/<[^>]*>/g,'').trim().charAt(0).toUpperCase()||'✨')}</span>
      <span style="font:700 36px/1 var(--f-txt);color:${DS.ink};">${B(d,'pcv_nom','Prénom N.')}</span>
      <span style="margin-left:auto;font:500 26px/1 var(--f-txt);color:${DS.blue};">${B(d,'pcv_src','iMessage')}</span>
    </div>
    <div style="padding:40px;display:flex;flex-direction:column;gap:18px;">${bulles}
      <div style="align-self:flex-end;font:500 26px/1 var(--f-txt);color:${DS.blue};margin-top:6px;">${B(d,'pcv_time',"Aujourd'hui 14:32")}</div>
    </div>
  </div>`);},
});
PAGE_GROUPS.unshift(['Texte libre',[['tx','Texte (avec ou sans photo)'],['nt','Note iPhone (sur photo ou fond rose)']]]);
PAGE_GROUPS.find(g=>g[0]==='Preuve')[1].push(['cv','Avis en conversation (iMessage, DM)']);
PAGE_GROUPS.find(g=>g[0]==='Méthode')[1].push(['fq','FAQ']);
PAGE_GROUPS.find(g=>g[0]==='Fin')[1].push(['ab','Abonne-toi'],['cm','CTA avec mockup']);
PAGE_GROUPS.find(g=>g[0]==='Texte libre')[1].push(['pp','Paragraphe'],['im','Image pleine largeur']);
Object.assign(PAGE_FOND,{nt:'rose',tx:'clair',ab:'nuit',fq:'ivoire',cv:'rose'});

/* ---------- Conversion des anciens modèles vers les pages du design system ----------
   Les anciens types (texte, liste, citation…) ne sont plus proposés. Une slide qui
   en utilise un devient la page équivalente en gardant son texte ; les champs sans
   équivalent sont vidés ('') pour que leur texte de démonstration n'apparaisse pas. */
/* Champ absent dans l'ancienne slide : undefined, donc le nouveau modèle garde son texte de démonstration. */
function _pl(x){return x==null?undefined:String(x);}
function migrePage(d){
  const o=Object.assign({},d), n={type:'page'};
  ['bg','bgFit','video','fleche','anim','accent'].forEach(k=>{if(o[k]!=null)n[k]=o[k];});
  const set=(obj)=>Object.assign(n,obj);
  switch(o.type){
    case 'texte': {const em=_pl(o.titleEm)||'', court=em.replace(/<[^>]*>/g,'').trim().split(/\s+/).filter(Boolean).length<=2;
      set({variant:'tx',ptx_t1:_pl(o.title),ptx_t2:court?'':em,ptx_em:court?em:'',ptx_txt:_pl(o.text)}); break;}
    case 'liste': {const it=o.items||[]; set({variant:'1s',p1s_t:_pl(o.listTitle),p1s_btn:''}); for(let k=1;k<=6;k++) n['p1s_i'+k]=it[k-1]!=null?_pl(it[k-1]):''; break;}
    case 'process': {const st=o.steps||[];
      if(st.length<=3){set({variant:'1p',p1p_t1:_pl(o.processTitle),p1p_t2:'',p1p_em:''}); for(let k=1;k<=3;k++){n['p1p_l'+k]=st[k-1]?_pl(st[k-1][0]):'';n['p1p_d'+k]=st[k-1]?_pl(st[k-1][1]):'';}}
      else if(st.length===4){set({variant:'1q',p1q_t1:_pl(o.processTitle),p1q_t2:'',p1q_em:'',p1q_t3:''}); for(let k=1;k<=4;k++){n['p1q_h'+k]=_pl(st[k-1][0]);n['p1q_s'+k]=_pl(st[k-1][1]);}}
      else {set({variant:'1s',p1s_t:_pl(o.processTitle),p1s_btn:''}); for(let k=1;k<=6;k++) n['p1s_i'+k]=st[k-1]?_pl(st[k-1][0])+(st[k-1][1]?' : '+_pl(st[k-1][1]):''):'';}
      break;}
    case 'citation': set({variant:'1c',p1c_q:_pl(o.quote),p1c_hl:'',p1c_aut:_pl(o.author)}); break;
    case 'stat': set({variant:'1d',p1d_t1:'',p1d_num:_pl(o.num),p1d_t2:_pl(o.label),p1d_l:o.source?'Source :':'',p1d_v:_pl(o.source)}); break;
    case 'avap': set({variant:'1g',p1g_avant:_pl(o.before),p1g_apres:_pl(o.after),p1g_em:'',p1g_fin:''}); break;
    case 'split': set({variant:'1g',p1g_avant:_pl(o.topText),p1g_apres:_pl(o.bottomText),p1g_em:'',p1g_fin:''}); break;
    case 'checklist': {const it=o.items||[]; set({variant:'1f',p1f_t1:_pl(o.listTitle),p1f_t2:'',p1f_em:''});
      for(let k=1;k<=5;k++){const x=it[k-1]; n['p1f_i'+k]=x?_pl(Array.isArray(x)?x[0]:x):''; n['p1f_c'+k]=!!(x&&Array.isArray(x)&&x[1]);} break;}
    case 'comparaison': {const r=o.rows||[]; set({variant:'1h',p1h_t1:_pl(o.compTitle),p1h_t2:'',p1h_em:'',p1h_l1:'❌ '+_pl(o.colA||'Sans'),p1h_l2:'✅ '+_pl(o.colB||'Avec')});
      for(let k=1;k<=3;k++){n['p1h_n'+k]=r[k-1]?_pl(r[k-1][0]):'';n['p1h_o'+k]=r[k-1]?_pl(r[k-1][1]):'';} break;}
    case 'faq': {const it=o.items||[]; set({variant:'fq'}); for(let k=1;k<=4;k++){n['pfq_q'+k]=it[k-1]?_pl(it[k-1][0]):'';n['pfq_a'+k]=it[k-1]?_pl(it[k-1][1]):'';} break;}
    case 'faqsplit': set({variant:'fq',pfq_t1:'Question reçue',pfq_t2:'en',pfq_em:'DM',pfq_q1:_pl(o.question),pfq_a1:_pl(o.answer),pfq_q2:'',pfq_a2:'',pfq_q3:'',pfq_a3:''}); break;
    case 'miniblog': set({variant:'1r',p1r_tag:_pl(o.tag),p1r_t1:_pl(o.mbTitle),p1r_em:'',p1r_txt:_pl(o.mbText)}); break;
    case 'anecdote': set({variant:'2f',p2f_p1:(o.date?'<b>'+_pl(o.date)+'</b>. ':'')+_pl(o.anecText),p2f_p2:'',p2f_em:'',p2f_chute:_pl(o.anecEnd)}); break;
    case 'resultat': set({variant:'1l',p1l_kick:[_pl(o.num),_pl(o.unit)].join(' ').trim(),p1l_q:_pl(o.quote),p1l_hl:_pl(o.label),p1l_nom:_pl(o.name),p1l_metier:_pl(o.context)}); break;
    case 'google': set({variant:'1l',p1l_kick:'★★★★★ Avis Google',p1l_q:_pl(o.text),p1l_hl:'',p1l_nom:_pl(o.name),p1l_metier:_pl(o.date)}); break;
    case 'cta': set({variant:'1t',p1t_t1:_pl(o.ctaTitle),p1t_t2:'',p1t_t3:'Commente',p1t_mot:_pl(o.keyword||'MOT'),p1t_t4:_pl(o.ctaSub)}); break;
    case 'ctaFollow': set({variant:'ab',pab_t1:'',pab_big:_pl(o.ctaTitle||'Abonne-toi'),pab_txt:_pl(o.ctaSub)}); break;
    case 'ctaQuestion': set({variant:'1o',p1o_big:_pl(o.etToi||'Et toi')+' ?',p1o_q:_pl(o.question),p1o_a:'',p1o_b:'',p1o_c:''}); break;
    case 'note': set({variant:'nt',pnt_date:_pl(o.date),pnt_lead:_pl(o.lead),pnt_txt:_pl(o.text)}); break;
    case 'imsg': set({variant:'cv',pcv_nom:_pl(o.reviewName),pcv_src:'iMessage',pcv_msgs:o.msgs||[],pcv_time:_pl(o.time)}); break;
    case 'igdm': set({variant:'cv',pcv_nom:_pl(o.username),pcv_src:'Instagram',pcv_msgs:o.msgs||[],pcv_time:_pl(o.time)}); break;
    default: return d;
  }
  Object.keys(d).forEach(k=>delete d[k]); Object.assign(d,n); return d;
}
const TYPES_MIGRES=['note','texte','liste','process','citation','stat','avap','split','checklist','comparaison','faq','faqsplit','miniblog','anecdote','resultat','google','cta','ctaFollow','ctaQuestion','imsg','igdm'];
/* Un champ volontairement vide ('') n'affiche rien : je masque son élément, et le
   bloc qui le porte s'il ne contient plus aucun texte (sélection vide, pastille vide). */
function _texteVisible(par,sauf){
  return [...par.childNodes].some(c=>c!==sauf&&(c.nodeType===3?c.nodeValue.trim()!=='':(c.nodeType===1&&c.style.display!=='none'&&(c.textContent||'').trim()!=='')));
}
function elagueVides(el,d){
  if(d.type!=='page'&&d.type!=='cover') return; /* 01/10/2026 : une pastille ou un champ de couverture vidé disparaît (pastilles non systématiques) */
  el.querySelectorAll('[data-path]').forEach(n=>{
    const p=n.dataset.path; if(p.indexOf('.')!==-1||d[p]!=='') return;
    let t=n;
    for(let k=0;k<3;k++){
      t.style.display='none';
      const par=t.parentElement;
      if(!par||par.classList.contains('pgx')||_texteVisible(par,t)) break;
      t=par;
    }
  });
}



/* ---------- Tour 3 du design (29/09/2026, soir) : 8 pages complémentaires ----------
   Comparatif, planning, DM, FAQ, pause, fiche outil, phrase à trous, vrai ou faux.
   Fonds clairs avec le double halo orange (haut gauche) / fuchsia (bas droite). */
const PDOUBLE=()=>PHALO('top:-300px;left:-300px','rgba(var(--c-acc2-rgb),.3)')+PHALO('bottom:-300px;right:-300px','rgba(var(--c-acc-rgb),.26)');
function P3TITRE(d,p,t1,t2,em,a){
  return `<div data-titre="1" style="position:absolute;left:90px;right:90px;top:${VY(220)}px;">
    <div style="font:300 72px/1.05 var(--f-titre);letter-spacing:-.03em;color:${DS.ink};">${B(d,p+'_t1',t1)}</div>
    <div style="font:800 94px/1.05 var(--f-titre);letter-spacing:-.045em;color:${DS.ink};">${B(d,p+'_t2',t2)} <span style="font:700 90px/1 var(--f-accent);letter-spacing:0;color:${a.c};">${B(d,p+'_em',em)}</span></div>
  </div>`;
}
Object.assign(PAGES,{
'3a':(d,v,i,t)=>{const a=ACC(d,'orange');
  const def=[['Idées de posts','1h','5 min'],['Rédaction','2h','30 min'],['Ta voix','✅','✅'],['Régularité','❌','✅']];
  const cell='padding:26px 22px;border-top:2px solid var(--c-ivoire);display:flex;align-items:center;';
  const rows=[1,2,3,4,5].filter(n=>n<=4?PKEEP(d,'p3a_r'+n):(d.p3a_r5!=null&&d.p3a_r5!=='')).map(n=>{const x=def[n-1]||['','',''];
    return `<div style="${cell}font-weight:600;">${B(d,'p3a_r'+n,x[0])}</div><div style="${cell}justify-content:center;color:${DS.blue};">${B(d,'p3a_a'+n,x[1])}</div><div style="${cell}justify-content:center;font-weight:700;color:var(--c-acc);background:rgba(var(--c-acc-rgb),.06);">${B(d,'p3a_b'+n,x[2])}</div>`;}).join('');
  return PW(DS.warm,`${PGRID(DS.warm,false,.11)}${PDOUBLE()}${PH(v,i,t,false)}
  ${P3TITRE(d,'p3a','Seule','ou avec',"l'IA ?",a)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(500)}px;background:#fff;border:2px solid var(--c-ligne);border-radius:34px;overflow:hidden;box-shadow:0 20px 44px rgba(var(--c-ink-rgb),.1);display:grid;grid-template-columns:1.25fr 1fr 1fr;font:500 36px/1.25 var(--f-txt);color:${DS.ink};">
    <div style="padding:30px 22px;"></div>
    <div style="padding:30px 22px;font:700 34px/1 var(--f-txt);color:${DS.blue};text-align:center;">${B(d,'p3a_ca','Seule')}</div>
    <div style="padding:30px 22px;font:700 34px/1 var(--f-accent);color:#fff;background:var(--c-acc);text-align:center;">${B(d,'p3a_cb',"Avec l'IA")}</div>
    ${rows}
  </div>`);},

'3b':(d,v,i,t)=>{const a=ACC(d,'fuchsia');
  const def=[['Lun',"Batching : j'écris tout",'2h','var(--c-doux)'],['Mar','Carrousel pédagogique','Carrousel','var(--c-acc)'],['Mer','Coulisses en stories','Story','var(--c-acc2)'],['Jeu','Newsletter','Email','var(--c-acc)'],['Ven','Rien. Je vis ✨','Off','var(--c-acc)']];
  const rows=[1,2,3,4,5].filter(n=>PKEEP(d,'p3b_l'+n)).map(n=>{const x=def[n-1], on=n===5;
    return `<div style="display:flex;align-items:center;gap:28px;background:${on?'rgba(var(--c-acc-rgb),.1)':'#fff'};border:2px solid ${on?'var(--c-acc)':'var(--c-ligne)'};border-radius:100px;padding:18px 30px 18px 18px;${on?'box-shadow:0 0 30px rgba(var(--c-acc-rgb),.25);':''}">
      <span style="flex:none;width:92px;height:92px;border-radius:50%;background:${on?'var(--c-acc)':'var(--c-ink)'};color:#fff;display:flex;align-items:center;justify-content:center;font:700 34px/1 var(--f-accent);">${B(d,'p3b_j'+n,x[0])}</span>
      <span style="flex:1;font:600 40px/1.2 var(--f-txt);color:${DS.ink};">${B(d,'p3b_l'+n,x[1])}</span>
      <span style="font:600 28px/1 var(--f-txt);color:${x[3]};border:2px solid ${x[3]};padding:12px 20px;border-radius:100px;white-space:nowrap;">${B(d,'p3b_f'+n,x[2])}</span></div>`;}).join('');
  return PW(DS.ivory,`${PDOUBLE()}${PH(v,i,t,false)}
  ${P3TITRE(d,'p3b','Mon planning','de','contenus',a)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(490)}px;display:flex;flex-direction:column;gap:22px;">${rows}</div>`);},

'3c':(d,v,i,t)=>{
  const msgs=Array.isArray(d.p3c_msgs)&&d.p3c_msgs.length?d.p3c_msgs:[{who:'in',text:"Coucou ! J'ai testé ta méthode hier soir"},{who:'out',text:'Alors, verdict ?'},{who:'in',text:"J'ai écrit mes 3 posts de la semaine en <b>40 minutes</b>. Et ils me ressemblent !"},{who:'out',text:'Je suis trop contente pour toi ✨'}];
  const bulles=msgs.map((m,k)=>{const out=m.who==='out';
    return out?`<div style="align-self:flex-end;max-width:720px;background:var(--c-acc);border-radius:40px 40px 10px 40px;padding:28px 36px;font:500 40px/1.4 var(--f-txt);color:#fff;">${B(d,'p3c_msgs.'+k+'.text',m.text)}</div>`
      :`<div style="align-self:flex-start;max-width:720px;background:#fff;border:2px solid var(--c-ligne);border-radius:40px 40px 40px 10px;padding:28px 36px;font:500 40px/1.4 var(--f-txt);color:${DS.ink};">${B(d,'p3c_msgs.'+k+'.text',m.text)}</div>`;}).join('');
  return PW(DS.pale,`${PDOUBLE()}${PH(v,i,t,false)}
  <div data-titre="1" style="position:absolute;left:90px;right:90px;top:${VY(220)}px;display:flex;align-items:center;gap:24px;"><span style="font:700 70px/1.1 var(--f-accent);color:${DS.ink};">${B(d,'p3c_t','Reçu en DM')}</span>${d.p3c_tag===''?'':`<span style="font:600 30px/1 var(--f-txt);color:#fff;background:var(--c-acc2);padding:14px 22px;border-radius:100px;white-space:nowrap;">${B(d,'p3c_tag','cette semaine')}</span>`}</div>
  <div style="position:absolute;left:90px;right:90px;top:${VY(400)}px;display:flex;flex-direction:column;gap:24px;">
    <div style="display:flex;align-items:center;gap:18px;margin-bottom:6px;"><span style="width:70px;height:70px;border-radius:50%;background:var(--c-ligne);"></span><span style="font:700 34px/1 var(--f-txt);color:${DS.ink};">${B(d,'p3c_nom','Prénom')}</span></div>
    ${bulles}
    ${d.p3c_txt?`<div style="margin-top:10px;font:400 36px/1.4 var(--f-txt);color:${DS.ink};">${B(d,'p3c_txt',d.p3c_txt)}</div>`:''}
  </div>`);},

'3d':(d,v,i,t)=>{const a=ACC(d,'fuchsia');
  const def=[['Il faut payer Claude ?','Non. La version gratuite suffit largement pour démarrer.'],['Ça prend combien de temps ?',''],['Et si je suis nulle en tech ?',''],['Je peux garder ma voix ?','']];
  const items=[1,2,3,4,5].filter(n=>n<=4?PKEEP(d,'p3d_q'+n):(d.p3d_q5!=null&&d.p3d_q5!=='')).map(n=>{const x=def[n-1]||['',''];
    const rep=val(d,'p3d_a'+n,x[1]), ouvert=!!String(rep||'').replace(/<[^>]*>/g,'').trim();
    return `<div style="background:#fff;border:2px solid ${ouvert?'var(--c-acc)':'var(--c-ligne)'};border-radius:30px;padding:34px 40px;${ouvert?'box-shadow:0 0 30px rgba(var(--c-acc-rgb),.2);':''}display:flex;flex-direction:column;gap:20px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:24px;"><span style="font:700 42px/1.25 var(--f-txt);color:${DS.ink};">${B(d,'p3d_q'+n,x[0])}</span><span data-noedit="1" style="flex:none;width:64px;height:64px;border-radius:50%;background:${ouvert?'var(--c-acc)':'var(--c-ivoire)'};color:${ouvert?'#fff':DS.ink};display:flex;align-items:center;justify-content:center;font:600 44px/1 var(--f-txt);${ouvert?'transform:rotate(45deg);':''}">+</span></div>
      ${ouvert?`<div style="font:400 38px/1.45 var(--f-txt);color:${DS.mid};">${B(d,'p3d_a'+n,x[1])}</div>`:''}
    </div>`;}).join('');
  return PW(DS.warm,`${PDOUBLE()}${PH(v,i,t,false)}
  ${P3TITRE(d,'p3d','Tu me demandes','','souvent',a)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(490)}px;display:flex;flex-direction:column;gap:24px;">${items}</div>`);},

'3e':(d,v,i,t)=>PW('var(--c-ink)',`${PFULL(d)}
  <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(var(--c-ink-rgb),.85) 0%,rgba(var(--c-ink-rgb),.5) 34%,transparent 56%),linear-gradient(180deg,rgba(var(--c-ink-rgb),.45) 0%,transparent 16%);"></div>
  ${PH(v,i,t,true)}
  <div data-titre="1" style="position:absolute;left:0;right:0;bottom:${VY(250)}px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:24px;">
    ${PCONT(d,'p3e_big','Respire.',200,10,'white-space:nowrap;')}
    <div style="font:300 60px/1.2 var(--f-titre);letter-spacing:-.02em;color:#fff;max-width:860px;">${B(d,'p3e_txt',"Tu n'as pas besoin de tout faire aujourd'hui.")}</div>
  </div>
  <div style="position:absolute;right:70px;bottom:${VY(80)}px;background:#fff;color:var(--c-ink);font:800 34px/1 var(--f-txt);letter-spacing:.04em;text-transform:uppercase;padding:22px 36px;border-radius:100px;white-space:nowrap;border:2px solid rgba(var(--c-acc-rgb),.5);box-shadow:0 0 34px rgba(var(--c-acc-rgb),.4);">${B(d,'p3e_btn','Swipe →')}</div>`,true),

'3f':(d,v,i,t)=>{
  const lig=(k,lbl,def)=>PKEEP(d,k)?`<div style="display:flex;flex-direction:column;gap:8px;padding:26px 0;border-top:2px solid var(--c-ivoire);"><span style="font:700 30px/1 var(--f-txt);letter-spacing:.1em;text-transform:uppercase;color:${DS.blue};">${B(d,k+'l',lbl)}</span><span style="font:500 40px/1.35 var(--f-txt);color:${DS.ink};">${B(d,k,def)}</span></div>`:'';
  const note=String(val(d,'p3f_note','9/10')).replace(/<[^>]*>/g,''), m=/(\d+(?:[.,]\d+)?)\s*\/\s*(\d+)/.exec(note);
  const pct=m?Math.max(0,Math.min(100,Math.round(parseFloat(m[1].replace(',','.'))/parseFloat(m[2])*100))):90;
  return PW(DS.warm,`${PGRID(DS.warm,false,.11)}${PDOUBLE()}${PH(v,i,t,false)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(220)}px;font:700 32px/1 var(--f-txt);letter-spacing:.14em;text-transform:uppercase;color:var(--c-acc2);">${B(d,'p3f_kick',"L'outil de la semaine")}</div>
  <div style="position:absolute;left:90px;right:90px;top:${VY(300)}px;background:#fff;border:3px solid var(--c-acc2);border-radius:44px;padding:56px 56px 40px;box-shadow:0 0 50px rgba(var(--c-acc2-rgb),.25),0 20px 44px rgba(var(--c-ink-rgb),.08);">
    ${PKEEP(d,'p3f_tag')?`<span style="position:absolute;top:-30px;right:50px;transform:rotate(7deg);background:var(--c-acc);color:#fff;font:600 32px/1 var(--f-accent);padding:16px 26px;border-radius:14px;box-shadow:0 0 26px rgba(var(--c-acc-rgb),.5);">${B(d,'p3f_tag','mon chouchou')}</span>`:''}
    <div style="display:flex;align-items:center;gap:36px;margin-bottom:30px;"><span style="flex:none;width:170px;height:170px;border-radius:40px;background:var(--c-acc2);display:flex;align-items:center;justify-content:center;font-size:90px;">${B(d,'p3f_ico','✨')}</span>
      <div data-titre="1" style="display:flex;flex-direction:column;gap:12px;"><span style="font:800 110px/1 var(--f-titre);letter-spacing:-.05em;color:${DS.ink};">${B(d,'p3f_nom','Claude')}</span><span style="font:400 34px/1 var(--f-txt);color:${DS.blue};">${B(d,'p3f_type','assistant IA')}</span></div></div>
    ${lig('p3f_pq','Pour quoi','Écrire, réécrire, trier tes idées en vrac')}${lig('p3f_px','Prix','Version gratuite pour commencer')}
    <div style="display:flex;flex-direction:column;gap:18px;padding:26px 0 6px;border-top:2px solid var(--c-ivoire);"><div style="display:flex;justify-content:space-between;"><span style="font:700 30px/1 var(--f-txt);letter-spacing:.1em;text-transform:uppercase;color:${DS.blue};">${B(d,'p3f_avl','Mon avis')}</span><span style="font:700 40px/1 var(--f-accent);color:var(--c-acc);">${B(d,'p3f_note','9/10')}</span></div>
      <div style="height:22px;border-radius:100px;background:var(--c-ivoire);overflow:hidden;"><div style="width:${pct}%;height:100%;border-radius:100px;background:linear-gradient(90deg,var(--c-acc2),var(--c-acc));"></div></div></div>
  </div>`);},

'3g':(d,v,i,t)=>{const a=ACC(d,'fuchsia');
  const trou=(k,def)=>`<span style="display:inline-block;font:700 50px/1.3 var(--f-accent);color:${a.c};background:rgba(${a.rgb},.1);border:3px dashed ${a.c};border-radius:18px;padding:4px 20px;margin:6px 0;">${B(d,k,def)}</span>`;
  return PW(DS.ivory,`${PDOUBLE()}${PH(v,i,t,false)}
  ${P3TITRE(d,'p3g','Ta phrase de','','positionnement',a)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(500)}px;background:#fff;border:2px solid var(--c-ligne);border-radius:40px;padding:60px 56px;box-shadow:0 20px 44px rgba(var(--c-ink-rgb),.1);font:600 58px/1.75 var(--f-titre);letter-spacing:-.02em;color:${DS.ink};">${B(d,'p3g_m1',"J'aide")} ${trou('p3g_x1','ta cible')} ${B(d,'p3g_m2','à')} ${trou('p3g_x2','son résultat')} ${B(d,'p3g_m3','sans')} ${trou('p3g_x3',"ce qu'elle redoute")}${B(d,'p3g_m4','.')}</div>
  <div style="position:absolute;left:90px;right:90px;bottom:${VY(110)}px;font:400 38px/1.5 var(--f-txt);color:${DS.mid};"><span style="color:${a.c};font-weight:700;">${B(d,'p3g_exl','Ex :')}</span> ${B(d,'p3g_ex',"J'aide les thérapeutes à remplir leur agenda sans passer leurs soirées sur Insta.")}</div>`);},

'3h':(d,v,i,t)=>PW(DS.nuit,`${PGRID('var(--c-ink)',true,.15)}
  ${PHALO('top:-260px;left:-300px','rgba(var(--c-acc2-rgb),.24)',820,70)}${PHALO('bottom:-300px;right:-300px','rgba(var(--c-acc-rgb),.28)',860,70)}
  ${PH(v,i,t,true)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(250)}px;display:flex;flex-direction:column;align-items:center;text-align:center;">
    <div data-titre="1">${PCONT(d,'p3h_big','Vrai ou faux ?',124,8,'white-space:nowrap;line-height:1.05;')}</div>
    <div style="margin-top:60px;background:rgba(var(--c-fond-rgb),.07);border:2px solid rgba(var(--c-fond-rgb),.25);border-radius:40px;padding:60px 56px;font:700 64px/1.25 var(--f-titre);letter-spacing:-.03em;color:#fff;">${B(d,'p3h_af',"« Il faut poster tous les jours pour que l'algorithme t'aime. »")}</div>
    <div style="display:flex;gap:30px;margin-top:70px;"><span style="background:var(--c-acc);color:#fff;font:600 38px/1 var(--f-txt);padding:24px 40px;border-radius:100px;white-space:nowrap;box-shadow:0 0 40px rgba(var(--c-acc-rgb),.55);">${B(d,'p3h_v','Vrai')}</span><span style="background:#fff;color:var(--c-ink);font:600 38px/1 var(--f-txt);padding:24px 40px;border-radius:100px;border:2px solid rgba(var(--c-acc-rgb),.5);box-shadow:0 0 34px rgba(var(--c-acc-rgb),.35);">${B(d,'p3h_f','Faux')}</span></div>
    <div style="font:500 36px/1 var(--f-txt);color:rgba(255,255,255,.8);margin-top:60px;">${B(d,'p3h_suite','Réponse page suivante →')}</div>
  </div>`,true),
});
/* Ma FAQ et ma conversation provisoires cèdent la place à celles du design (3d, 3c). */
delete PAGES.fq; delete PAGES.cv;
PAGE_GROUPS.forEach(g=>{g[1]=g[1].filter(([k])=>k!=='fq'&&k!=='cv');});
PAGE_GROUPS.find(g=>g[0]==='Moment fort (fond nuit)')[1].push(['3h','Vrai ou faux ?']);
PAGE_GROUPS.find(g=>g[0]==='Méthode')[1].push(['3a','Tableau comparatif'],['3b','Planning de la semaine'],['3g','Phrase à trous'],['3d','FAQ (accordéon)']);
PAGE_GROUPS.find(g=>g[0]==='Preuve')[1].push(['3c','Conversation DM'],['3f','Fiche outil']);
PAGE_GROUPS.find(g=>g[0]==='Pages photo plein cadre')[1].push(['3e','Pause / respiration']);
Object.assign(PAGE_FOND,{'3a':'clair','3b':'ivoire','3c':'rose','3d':'clair','3e':'photo','3f':'clair','3g':'ivoire','3h':'nuit'});
Object.assign(PAGE_ACC_DEF,{'3a':'orange'});
/* Une page fq ou cv déjà enregistrée passe sur 3d / 3c en gardant son texte. */
function migrePageProvisoire(d){
  if(d.type!=='page') return;
  if(d.variant==='fq'){d.variant='3d';
    if(d.pfq_t1!=null)d.p3d_t1=d.pfq_t1; if(d.pfq_t2!=null)d.p3d_t2=d.pfq_t2; if(d.pfq_em!=null)d.p3d_em=d.pfq_em;
    for(let k=1;k<=4;k++){if(d['pfq_q'+k]!=null)d['p3d_q'+k]=d['pfq_q'+k]; if(d['pfq_a'+k]!=null)d['p3d_a'+k]=d['pfq_a'+k];}}
  if(d.variant==='cv'){d.variant='3c'; if(d.pcv_nom!=null)d.p3c_nom=d.pcv_nom; if(d.pcv_msgs)d.p3c_msgs=d.pcv_msgs; if(d.pcv_kick!=null)d.p3c_t=d.pcv_kick;}
}

const COVER_GROUPS=[
  ['Mes couvertures',[['m12','Story · Repartage post'],['m13','Story · Repartage reel'],['m14','Story · Sondage'],['m15','Story · Boîte à questions'],['m16','Story · Question en carte'],['m17','Story 2/3 · Idée'],['m18','Story 2/3 · Idée corail'],['m19','Story 3/3 · Mot-clé commentaire'],['m20','Story 3/3 · Réponse'],['m21','Story 3/3 · Prix + mot-clé']]],
  ['Post',[['m01','1a · Surlignage + sorcière'],['m02','1b · Photo haute + pilule'],['m03','1c · Titre empilé + tags'],['m04','1d · Texte + photo à droite'],['m05','1e · Pilule + sorcière'],['m06','1g · 3 repères à cocher'],['m07','1j · Grand chiffre'],['m08','1l · Carte question']]],
  ['Carrousel',[['m09','C1 · Méthode + sorcière'],['m10','C2 · Mythe sur corail'],['m11','C3 · Photo + checklist']]],
  ['Simple',[['classic','Classique']]],
];

/* Report du titre d'un modèle de couverture à l'autre.
   Chaque modèle décrit où vivent : l'eyebrow (pre), le titre (before), le mot
   accentué (accent), la suite du titre (after) et la sous-promesse (sub).
   Au changement de modèle, on extrait ce « titre logique » du modèle courant
   et on le réinjecte dans le nouveau (les décors propres au modèle — pills,
   note magazine — gardent leur démo). Si rien n'a été édité, on laisse la démo. */
const COVER_MAP={
 m12:{pre:['m12_pre'],before:['m12_t'],accent:'m12_acc',after:['m12_fin'],sub:[]},
 m13:{pre:['m13_pre'],before:['m13_t'],accent:'m13_acc',after:['m13_fin'],sub:[]},
 m14:{pre:['m14_pre'],before:['m14_t'],accent:'m14_acc',after:['m14_fin'],sub:[]},
 m15:{pre:['m15_pre'],before:['m15_t'],accent:'m15_acc',after:['m15_fin'],sub:[]},
 m16:{pre:['m16_pre'],before:['m16_t'],accent:'m16_acc',after:['m16_fin'],sub:[]},
 m17:{pre:[],before:['m17_t'],accent:'m17_acc',after:['m17_fin'],sub:['m17_sub']},
 m18:{pre:[],before:['m18_t'],accent:'m18_acc',after:['m18_fin'],sub:['m18_sub']},
 m19:{pre:[],before:['m19_t'],accent:'m19_acc',after:['m19_fin'],sub:['m19_sub']},
 m20:{pre:[],before:['m20_t'],accent:'m20_acc',after:['m20_fin'],sub:['m20_sub']},
 m21:{pre:[],before:['m21_t'],accent:'m21_acc',after:['m21_fin'],sub:[]},
 m01:{pre:['m01_pre'],before:['m01_t'],accent:'m01_acc',after:['m01_fin'],sub:['m01_sub']},
 m02:{pre:['m02_pre'],before:['m02_t'],accent:'m02_acc',after:['m02_fin'],sub:[]},
 m03:{pre:['m03_pre'],before:['m03_t'],accent:'m03_acc',after:['m03_fin'],sub:['m03_sub']},
 m04:{pre:['m04_pre'],before:['m04_t'],accent:'m04_acc',after:['m04_fin'],sub:['m04_sub']},
 m05:{pre:['m05_pre'],before:['m05_t'],accent:'m05_acc',after:['m05_fin'],sub:['m05_sub']},
 m06:{pre:['m06_pre'],before:['m06_t'],accent:'m06_acc',after:['m06_fin'],sub:['m06_sub']},
 m07:{pre:['m07_pre'],before:['m07_t'],accent:'m07_acc',after:['m07_fin'],sub:['m07_sub']},
 m08:{pre:['m08_pre'],before:['m08_t'],accent:'m08_acc',after:['m08_fin'],sub:['m08_sub']},
 m09:{pre:['m09_pre'],before:['m09_t'],accent:'m09_acc',after:['m09_fin'],sub:[]},
 m10:{pre:['m10_pre'],before:['m10_t'],accent:'m10_acc',after:['m10_fin'],sub:[]},
 m11:{pre:['m11_pre'],before:['m11_t'],accent:'m11_acc',after:['m11_fin'],sub:[]},
 classic:{pre:['eyebrow'],before:['title'],accent:'titleEm',after:[],sub:['sub']},
};
/* Les couvertures des Séries 1 à 5 et la couverture simple ont été retirées le
   2026-09-29 (seul le design system reste). Une couverture qui en utilise une
   passe sur un modèle de la Série 6 en gardant son titre : COVER_MAP garde les
   anciennes entrées pour ça. Avec une photo, v2c (photo plein cadre), sinon v2a. */
function migreCouverture(d){
  const canon=coverExtract(d);
  d.variant='classic';
  if(canon && (canon.before||canon.accent||canon.after)) coverApply(d,canon);
}
function _cvJoin(d,keys){return (keys||[]).map(k=>d[k]).filter(x=>x!=null&&String(x).trim()!=='').join(' ').trim();}
function coverExtract(d){
  const m=COVER_MAP[d.variant||'classic']; if(!m) return null;
  return {
    pre:_cvJoin(d,m.pre),
    before:_cvJoin(d,m.before),
    accent:(m.accent&&d[m.accent]!=null)?String(d[m.accent]):'',
    after:_cvJoin(d,m.after),
    sub:_cvJoin(d,m.sub)
  };
}
function coverApply(d,c){
  const m=COVER_MAP[d.variant||'classic']; if(!m||!c) return;
  const has=s=>!!(s&&String(s).trim());
  const setFirst=(keys,text)=>{(keys||[]).forEach((k,i)=>{d[k]=i===0?(text||''):'';});};
  const grp=(keys,text)=>{ if(!keys||!keys.length)return; if(has(text)) setFirst(keys,text); else keys.forEach(k=>delete d[k]); };
  grp(m.pre,c.pre);
  grp(m.sub,c.sub);
  const titleHas=has(c.before)||has(c.accent)||has(c.after);
  const tkeys=(m.before||[]).concat(m.accent?[m.accent]:[],m.after||[]);
  if(!titleHas){ tkeys.forEach(k=>delete d[k]); return; }
  if(m.accent){
    const hasAfterSlot=m.after&&m.after.length;
    setFirst(m.before, hasAfterSlot?c.before:[c.before,c.after].filter(has).join(' ').trim());
    d[m.accent]=c.accent||'';
    if(hasAfterSlot) setFirst(m.after,c.after);
  } else {
    setFirst(m.before,[c.before,c.accent,c.after].filter(has).join(' ').trim());
    (m.after||[]).forEach(k=>delete d[k]);
  }
}

function buildHTML(d,v,i,total){
  SI=i;
  const surPhoto=!!(d.bg||d.video);
  const h=makeHeader(v,i,total,null,surPhoto), f=makeFooter(v,i,total,false,d.type);
  const acc=v.acc, claude=v.claude, texte=v.texte, fond=v.fond;

  if(d.type==='cover'){
    const variant=d.variant||'classic';
    if(variant!=='classic' && COVERS[variant]){
      return `<div style="position:absolute;inset:0;overflow:hidden;"><div style="transform:scale(${COVER_SCALE});transform-origin:top left;width:1080px;height:${CH}px;">${COVERS[variant](d,v)}</div></div>`;
    }
    return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:14px;padding:10px 28px;">
      <span class="cover-eyebrow" style="color:${acc}">${B(d,'eyebrow','Eyebrow')}</span>
      <p class="cover-title" style="color:${texte}"><span>${B(d,'title','Le grand titre de couverture')}</span> <em style="color:${acc}">${B(d,'titleEm','accent')}</em></p>
      <p class="cover-sub" style="color:${texte}">${B(d,'sub','La sous-promesse en une ligne.')}</p>
    </div>${f}`;
  }

  /* Page du design system : dessinée en 1080 de large, réduite à 1/3 comme les couvertures. */
  if(d.type==='page'){
    const pv=PAGES[d.variant]?d.variant:'1a';
    if(CH<1350){
      /* Format plus court que le 4:5 (1:1) : les blocs de la page ne se tassent pas,
         donc je dessine la page en 4:5 puis je la réduis pour qu'elle tienne en
         hauteur, centrée sur un fond de la même famille. */
      const keep=CH; CH=1350; const html=PAGES[pv](d,v,i,total); CH=keep;
      const k=keep/1350, fonds={nuit:DS.nuit,photo:'var(--c-ink)',ivoire:DS.ivory,rose:DS.pale,clair:DS.warm};
      return `<div style="position:absolute;inset:0;overflow:hidden;background:${fonds[PAGE_FOND[pv]]||DS.warm};"><div style="position:absolute;top:0;left:${Math.round(360*(1-k)/2)}px;transform:scale(${COVER_SCALE*k});transform-origin:top left;width:1080px;height:1350px;">${html}</div></div>`;
    }
    return `<div style="position:absolute;inset:0;overflow:hidden;"><div style="transform:scale(${COVER_SCALE});transform-origin:top left;width:1080px;height:${CH}px;">${PAGES[pv](d,v,i,total)}</div></div>`;
  }

  /* Note iPhone : carte note posée sur la photo de fond (panneau « Photo de fond » = d.bg).
     Header/footer passés en blanc (light) car on est sur photo. La DATE remplace l'eyebrow :
     le mois vit dedans (« 12 février 2026 à 22:47 »), donc rien ne coupe le storytelling. */
  if(d.type==='note'){
    const hL=makeHeader(v,i,total,'#fff',true), fL=makeFooter(v,i,total,true,d.type);
    const photoL=d.bg?slotBlk(d,'position:absolute;left:0;top:0;width:100%;height:100%;',photoInner(d,0.42,'6,24,36')):'';
    return `${photoL}${hL}
    <div class="note-wrap">
      <div class="note-card">
        <div class="note-tool">
          <span class="note-bk" style="color:${acc}"><span class="nchev">&#8249;</span>${B(d,'sig',null,esc(v.handle))}</span>
          <span class="note-ok" style="color:${acc}"><span class="ncirc">&#8226;&#8226;&#8226;</span><b>OK</b></span>
        </div>
        <div class="note-date">${B(d,'date','16 juillet 2026 à 18:23')}</div>
        <div class="note-lead" style="color:var(--c-ink)">${B(d,'lead','La première ligne fait le titre.')}</div>
        <div class="note-body" style="color:var(--c-ink)">${B(d,'text','Le corps de la note, au fil du texte. Le vide en bas est voulu : c\'est ça qui fait vraie note.')}</div>
      </div>
    </div>${fL}`;
  }

  if(d.type==='texte') return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:13px;padding:10px 28px;">
      <p class="s-title" style="color:${texte}">${B(d,'title','Le titre qui')} <em style="color:${acc}">${B(d,'titleEm','accroche')}</em></p>
      <p class="s-text" style="color:${texte}">${B(d,'text','Corps de la slide. Quelques lignes pour rester lisible.')}</p>
    </div>${f}`;

  if(d.type==='liste'){const items=val(d,'items',['Premier point','Deuxième point','Troisième point']);
   return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:11px;padding:8px 28px;">
      <p class="liste-title" style="color:${texte}">${B(d,'listTitle','Titre de la liste')}</p>
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${items.map((t,k)=>`<div class="liste-item" style="color:${texte}"><div class="liste-bullet" style="background:${acc};color:#fff">${k+1}</div><span>${B(d,'items.'+k,t)}</span></div>`).join('')}
      </div>
    </div>${f}`;}

  if(d.type==='process'){const steps=val(d,'steps',[['Étape 1','Définis ton objectif.'],['Étape 2','Identifie les obstacles.'],['Étape 3','Passe à l\'action.']]);
   return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:8px 28px;">
      <p class="process-title" style="color:${texte}">${B(d,'processTitle','Le process en étapes')}</p>
      <div style="display:flex;flex-direction:column;">
        ${steps.map((s,k)=>`<div style="display:flex;align-items:stretch;gap:12px;">
          <div style="display:flex;flex-direction:column;align-items:center;width:26px;flex-shrink:0;">
            <div class="process-num" style="background:${acc};color:#fff">${k+1}</div>
            ${k<steps.length-1?`<div style="width:2px;flex:1;min-height:10px;background:${acc};opacity:.3"></div>`:''}
          </div>
          <div style="padding:2px 0 12px;flex:1;">
            <p class="process-step-title" style="color:${texte}">${B(d,'steps.'+k+'.0',s[0])}</p>
            <p class="process-step-text" style="color:${texte}">${B(d,'steps.'+k+'.1',s[1])}</p>
          </div></div>`).join('')}
      </div>
    </div>${f}`;}

  if(d.type==='citation') return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:14px;padding:10px 32px;">
      <div class="citation-mark" style="color:${acc};opacity:.2">"</div>
      <p class="citation-text" style="color:${texte}">${B(d,'quote','La phrase qui résonne avec ton audience.')}</p>
      <span class="citation-author" style="color:${acc}">${B(d,'author','— Prénom')}</span>
    </div>${f}`;

  if(d.type==='stat') return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:12px;padding:10px 28px;">
      <p class="stat-num" style="color:${acc}">${B(d,'num','87%')}</p>
      <p class="stat-label" style="color:${texte}">${B(d,'label','Ce que le chiffre raconte, en une phrase.')}</p>
      <span class="stat-source" style="color:${texte}">${B(d,'source','Source')}</span>
    </div>${f}`;

  if(d.type==='avap') return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:8px 24px;">
      <p class="avap-title" style="color:${texte}">${B(d,'avapTitle','Avant / après')}</p>
      <div style="display:flex;gap:10px;">
        <div class="avap-col" style="background:${mix(fond,texte,.07)};border:1px solid ${mix(fond,texte,.15)}">
          <span class="avap-col-label" style="color:${texte};opacity:.55">Avant</span>
          <p class="avap-col-text" style="color:${texte}">${B(d,'before','La situation de départ.')}</p>
        </div>
        <div class="avap-col" style="background:${mix(fond,acc,.09)};border:1px solid ${acc}40">
          <span class="avap-col-label" style="color:${acc}">Après</span>
          <p class="avap-col-text" style="color:${texte}">${B(d,'after','La transformation.')}</p>
        </div>
      </div>
    </div>${f}`;

  if(d.type==='cta') return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:12px;padding:10px 28px;">
      <p class="cta-title" style="color:${texte}"><span>${B(d,'ctaTitle','Tu veux aller plus loin')}</span> <em style="color:${acc}">?</em></p>
      <p class="cta-sub" style="color:${texte}">${B(d,'ctaSub','Commente le mot ci-dessous et je t\'envoie la ressource.')}</p>
      <div class="cta-btn" style="background:${acc};color:#fff;box-shadow:0 6px 18px ${acc}4d">→ Commente <strong>${B(d,'keyword','MOT')}</strong></div>
    </div>${f}`;

  if(d.type==='ctaFollow') return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:11px;padding:10px 30px;">
      ${v.avCta ? (v.avatar?`<img src="${v.avatar}" style="width:130px;height:130px;border-radius:50%;object-fit:cover;border:3px solid ${acc};box-shadow:0 8px 22px ${acc}40">`:`<div style="width:130px;height:130px;border-radius:50%;display:flex;align-items:center;justify-content:center;text-align:center;background:${mix(fond,acc,.1)};border:2px dashed ${acc};color:${acc};font-size:11px;font-weight:600;line-height:1.3;padding:8px">Ta photo<br>(panneau Photo de profil)</div>`) : ''}
      <span class="cta-handle" style="font-size:14px;font-weight:700;color:${acc}">${B(d,'sig',null,esc(v.handle))}</span>
      <p class="cta-title" style="color:${texte}"><span>${B(d,'ctaTitle','Abonne-toi')}</span></p>
      <p class="cta-sub" style="color:${texte}">${B(d,'ctaSub','Pour ne rien rater de mes astuces IA, une par semaine.')}</p>
    </div>${f}`;

  if(d.type==='ctaQuestion') return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:14px;padding:10px 30px;">
      <p class="cta-title" style="color:${texte}"><span>${B(d,'etToi','Et toi')}</span> <em style="color:${acc}">?</em></p>
      <p class="cta-sub" style="color:${texte}">${B(d,'question','Ta question ouverte sur le sujet, pour lancer la discussion en commentaire.')}</p>
      <span style="display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:600;color:${acc}">Dis-moi en commentaire <span style="font-size:16px">👇</span></span>
    </div>${f}`;

  if(d.type==='split') return `
    <div class="split-half" style="background:${fond};"><p class="split-text" style="color:${texte};opacity:.65">${B(d,'topText','La version qui coince.')}</p></div>
    <div class="split-divider" style="background:${acc}"></div>
    <div class="split-half" style="background:${acc};"><p class="split-text" style="color:#fff">${B(d,'bottomText','La version qui débloque.')}</p></div>
    <div style="position:absolute;bottom:16px;left:0;right:0;display:flex;justify-content:space-between;padding:0 24px;z-index:2;">
      <span style="display:inline-flex;align-items:center;">${footAv(v)}<span style="font-size:10px;font-weight:500;letter-spacing:.04em;opacity:.6;color:#fff">${B(d,'sig',null,esc(v.handle))}</span></span>
      <div class="s-dots">${SLIDES.map((_,j)=>`<div class="dot" style="background:${j===i?'#fff':'rgba(255,255,255,.35)'}"></div>`).join('')}</div>
    </div>`;

  if(d.type==='checklist'){const items=val(d,'items',[['Première action',true],['Deuxième point',true],['Troisième étape',false]]);
   return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:9px;padding:8px 28px;">
      <p class="liste-title" style="color:${texte}">${B(d,'listTitle','Ta checklist')}</p>
      <div style="display:flex;flex-direction:column;gap:9px;margin-top:4px;">
        ${items.map(([t,done],k)=>`<div class="chk-item" style="color:${texte}"><div class="chk-box" style="border-color:${acc};background:${done?acc:'transparent'};color:${done?'#fff':'transparent'}">${done?'✓':''}</div><span style="opacity:${done?.5:1};text-decoration:${done?'line-through':'none'}">${B(d,'items.'+k+'.0',t)}</span></div>`).join('')}
      </div>
    </div>${f}`;}

  if(d.type==='comparaison'){const rows=val(d,'rows',[['Le problème','La solution'],['Encore un','Encore une']]);
   return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;padding:8px 24px;">
      <p style="font-size:18px;font-weight:800;color:${texte};margin-bottom:8px;letter-spacing:-.01em">${B(d,'compTitle','Sans vs avec')}</p>
      <div style="display:grid;grid-template-columns:1fr 22px 1fr;row-gap:6px;align-items:stretch;">
        <div style="grid-column:1;grid-row:1 / -1;background:${mix(fond,texte,.04)};border-radius:14px;"></div>
        <div style="grid-column:3;grid-row:1 / -1;background:${mix(fond,acc,.06)};border-radius:14px;"></div>
        <div style="grid-column:2;grid-row:1 / -1;justify-self:center;width:1px;background:${mix(fond,texte,.12)};"></div>
        <div class="comp-label" style="grid-column:1;grid-row:1;color:${texte}">${B(d,'colA','Sans moi')}</div>
        <div class="comp-label" style="grid-column:3;grid-row:1;color:${acc}">${B(d,'colB','Avec moi')}</div>
        ${rows.map(([a,b],k)=>`
        <div class="comp-cell" style="grid-column:1;grid-row:${k+2};color:${texte}"><span class="comp-icon" style="color:${claude}">✕</span><span>${B(d,'rows.'+k+'.0',a)}</span></div>
        <div class="comp-cell" style="grid-column:3;grid-row:${k+2};color:${texte}"><span class="comp-icon" style="color:${acc}">✓</span><span>${B(d,'rows.'+k+'.1',b)}</span></div>`).join('')}
      </div>
    </div>${f}`;}

  if(d.type==='faqsplit') return `
    ${makeHeader(v,i,total)}
    <div style="padding:18px 28px 22px;background:${fond};display:flex;flex-direction:column;gap:8px;border-bottom:2px solid ${acc};">
      <div style="position:relative;display:inline-block;">${B(d,'bubble',null,`<span tabindex="0" style="outline:none;display:block;box-sizing:border-box;width:${((d.blk||{}).bubble||{}).w||280}px;height:${((d.blk||{}).bubble||{}).h||90}px;border-radius:18px 18px 18px 4px;background:${((d.blk||{}).bubble||{}).bg||texte+'0f'};"></span>`)}<div style="position:absolute;left:16px;top:13px;width:${(((d.blk||{}).bubble||{}).w||280)-32}px;font-size:14px;line-height:1.55;">${B(d,'question','La question reçue en DM ?')}</div></div>
      <span class="faqsplit-sender" style="color:${texte}">— ${B(d,'sender','Question reçue en DM')}</span>
    </div>
    <div style="flex:1;padding:20px 28px 0;background:${acc};"><p class="faqsplit-answer" style="color:#fff">${B(d,'answer','Ta réponse claire et rassurante.')}</p></div>
    <div style="padding:0 28px 18px;display:flex;justify-content:space-between;align-items:center;background:${acc};margin-top:auto;">
      <span style="display:inline-flex;align-items:center;">${footAv(v)}<span style="font-size:10px;font-weight:500;letter-spacing:.04em;color:#fff;opacity:.7">${B(d,'sig',null,esc(v.handle))}</span></span>
      <div class="s-dots">${SLIDES.map((_,j)=>`<div class="dot" style="background:${j===i?'#fff':'rgba(255,255,255,.35)'}"></div>`).join('')}</div>
    </div>`;

  if(d.type==='faq'){const items=val(d,'items',[['Une question ?','Une réponse tranchée.'],['Une autre ?','Encore une réponse.']]);
   return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:0;padding:8px 28px;">
      ${items.map(([q,a],k)=>`<div class="faq-item" style="${k<items.length-1?`border-bottom:1px solid ${texte}12`:''}"><p class="faq-q" style="color:${acc}">→ <span>${B(d,'items.'+k+'.0',q)}</span></p><p class="faq-a" style="color:${texte}">${B(d,'items.'+k+'.1',a)}</p></div>`).join('')}
    </div>${f}`;}

  if(d.type==='miniblog') return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:11px;padding:10px 28px;">
      <span class="mb-tag" style="background:${claude}1f;color:${claude};border:1px solid ${claude}40;align-self:flex-start">${B(d,'tag','Insight IA')}</span>
      <p class="mb-title" style="color:${texte}">${B(d,'mbTitle','Le titre du mini-blog')}</p>
      <p class="mb-text" style="color:${texte}">${B(d,'mbText','Le corps, façon mini-article qui se sauvegarde.')}</p>
      <span class="mb-read" style="color:${texte}">${B(d,'mbRead','Sauvegarde pour y revenir ↗')}</span>
    </div>${f}`;

  if(d.type==='anecdote') return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:0;padding:10px 28px;">
      <span class="anec-date" style="color:${acc}">${B(d,'date','Mars 2023 · 23h00')}</span>
      <div class="anec-line" style="background:${acc}"></div>
      <p class="anec-text" style="color:${texte}">${B(d,'anecText','La scène, racontée comme dans un journal.')}</p>
      <p class="anec-end" style="color:${acc}">${B(d,'anecEnd','Ce soir-là, tout a changé →')}</p>
    </div>${f}`;

  if(d.type==='resultat') return `${h}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:11px;padding:10px 28px;">
      <div style="display:flex;align-items:center;gap:11px;">
        <div class="res-avatar" style="background:${acc};color:#fff">${B(d,'initials','SL')}</div>
        <div><p class="res-name" style="color:${texte}">${B(d,'name','Sophie L.')}</p><p class="res-context" style="color:${texte}">${B(d,'context','Coach · 2 mois de suivi')}</p></div>
      </div>
      <div style="display:flex;align-items:baseline;gap:0"><p class="res-num" style="color:${acc}">${B(d,'num','+12k')}</p><span class="res-unit" style="color:${texte}">${B(d,'unit','€ en 6 semaines')}</span></div>
      <p class="res-label" style="color:${texte}">${B(d,'label','Ce que la cliente a obtenu, concrètement.')}</p>
      <p class="res-quote" style="color:${texte}">${B(d,'quote','"Sa phrase qui touche."')}</p>
    </div>${f}`;

  if(d.type==='imsg'){const msgs=val(d,'msgs',[{who:'in',text:'J\'étais sceptique au départ...'},{who:'in',text:'Ça a tout changé. Je suis bluffée.'},{who:'out',text:'C\'est exactement ce que j\'espérais 🤍'}]);
   return `
    <div class="s-top" style="padding:20px 18px 0"><span class="s-num" style="color:#8e8e93;font-size:.72rem;letter-spacing:.08em">Avis client</span><div></div></div>
    <p class="imsg-name">${B(d,'reviewName','Prénom N.')}</p>
    <div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;padding:8px 14px 10px;">
      <div style="display:flex;flex-direction:column;align-items:stretch;gap:6px;">
        ${msgs.map((m,k)=>`<div class="imsg-bubble ${m.who==='out'?'out':'in'}" style="${m.who==='out'?'background:'+acc+';align-self:flex-end':''}">${B(d,'msgs.'+k+'.text',m.text)}</div>`).join('')}
      </div>
      <p class="imsg-time">${B(d,'time','Aujourd\'hui 14:32')}</p>
    </div>
    <div class="s-bot" style="border-top:.5px solid #2c2c2e;padding:0 14px 16px"><span style="display:inline-flex;align-items:center;">${footAv(v)}<span class="s-handle" style="color:#636366">${B(d,'sig',null,esc(v.handle))}</span></span><div class="s-dots">${SLIDES.map((_,j)=>`<div class="dot" style="background:${j===i?acc:'rgba(255,255,255,.18)'}"></div>`).join('')}</div></div>`;}

  if(d.type==='google'){const stars=val(d,'stars',5);
   return `
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:14px;padding:28px 24px;">
      <div style="display:flex;align-items:center;gap:10px;"><div class="google-avatar" style="background:${acc}">${B(d,'initials','ML')}</div><div style="display:flex;flex-direction:column;gap:2px;"><span class="google-name">${B(d,'name','Marie-Lou D.')}</span><span class="google-date">${B(d,'date','Il y a 2 semaines')}</span></div></div>
      <div style="display:flex;gap:2px;">${'<span class="star">★</span>'.repeat(stars)}</div>
      <p class="google-text">${B(d,'text','"L\'avis vérifié, clair et applicable tout de suite."')}</p>
      <div style="display:flex;align-items:center;gap:6px;margin-top:4px;"><span class="g-G">G</span><span class="g-o1">o</span><span class="g-o2">o</span><span class="g-g">g</span><span class="g-l">l</span><span class="g-e">e</span><span class="google-logo-text">· Avis vérifié</span></div>
    </div>
    <div style="padding:0 24px 18px;display:flex;justify-content:space-between;align-items:center;border-top:0.5px solid #f0f0f0"><span style="display:inline-flex;align-items:center;font-size:10px;color:#bbb">${footAv(v)}${B(d,'sig',null,esc(v.handle))}</span><div class="s-dots">${SLIDES.map((_,j)=>`<div class="dot" style="background:${j===i?acc:'#ddd'}"></div>`).join('')}</div></div>`;}

  if(d.type==='igdm'){const msgs=val(d,'msgs',[{who:'in',text:'J\'ai suivi ta formation 😭'},{who:'out',text:'Dis-moi tout ! 👀'},{who:'in',text:'5h économisées dès la 1re semaine 🙏'}]);
   return `
    <div style="padding:16px 14px 12px;display:flex;align-items:center;gap:8px;border-bottom:0.5px solid #262626;"><div class="igdm-avatar" style="background:linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)">${B(d,'initials','CL')}</div><div><p class="igdm-username">${B(d,'username','cloe.lyon')}</p><p style="font-size:10px;color:#737373">Actif(ve) il y a 2h</p></div></div>
    <div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;gap:6px;padding:10px 14px;">
      <div style="display:flex;flex-direction:column;gap:6px;">
        ${msgs.map((m,k)=>`<div class="igdm-bubble ${m.who==='out'?'out':'in'}">${B(d,'msgs.'+k+'.text',m.text)}</div>`).join('')}
      </div>
      <p class="igdm-time">${B(d,'time','Lu · 14:47')}</p>
    </div>
    <div style="padding:10px 14px 16px;display:flex;justify-content:space-between;align-items:center;border-top:0.5px solid #262626;"><span style="display:inline-flex;align-items:center;font-size:10px;color:#737373">${footAv(v)}${B(d,'sig',null,esc(v.handle))}</span><div class="s-dots">${SLIDES.map((_,j)=>`<div class="dot" style="background:${j===i?acc:'rgba(255,255,255,.18)'}"></div>`).join('')}</div></div>`;}

  return `${h}<div style="flex:1"></div>${f}`;
}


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
  if(['Mes couvertures','Post','Carrousel','Simple','Photo plein cadre'].includes(label))return 'Couverture';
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
  if(FNEW){
    if(t1!=null) (FNEW.t||[]).slice(0,1).forEach(k=>{d[k]=t1;});
    if(x1!=null) (FNEW.x||[]).slice(0,1).forEach(k=>{d[k]=x1;});
  }
  else if(d.type==='cover'){ if(old.type!=='cover' && (t1!=null||x1!=null)) coverApply(d,{pre:'',before:t1||'',accent:'',after:'',sub:x1||''}); }
  else {d.title??=t0; d.text??=x0;}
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
    const a=document.createElement('a');a.download='slide-'+String(cur+1).padStart(2,'0')+'-'+SLIDES[cur].type+'.png';a.href=canvas.toDataURL('image/png');a.click();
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
      const a=document.createElement('a');a.download='slide-'+String(i+1).padStart(2,'0')+'-'+SLIDES[i].type+'.png';a.href=canvas.toDataURL('image/png');a.click();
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
  (function loop(){
    const t=Math.min((performance.now()-t0)/(dur*1000),1);
    peindre(t);
    raf=requestAnimationFrame(loop);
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
function saveLib(){try{localStorage.setItem('iac_photos_v3',JSON.stringify(LIB));}catch(e){console.warn('Bibliothèque pleine',e);}}
function compressImg(f){return new Promise(function(res){const r=new FileReader();r.onload=function(){const im=new Image();im.onload=function(){const m=1000,k=Math.min(1,m/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',0.85));};im.src=r.result;};r.readAsDataURL(f);});}
function renderLib(){const g=document.getElementById('phLib');if(!g) return;g.innerHTML='';LIB.forEach(function(src,i){const w=document.createElement('div');w.style.cssText='position:relative;border:2px solid #333;border-radius:8px;overflow:hidden;cursor:pointer;background:#111;';const im=document.createElement('img');im.src=src;im.style.cssText='width:100%;height:100px;object-fit:cover;display:block;';w.appendChild(im);const x=document.createElement('button');x.textContent='×';x.title='Supprimer';x.style.cssText='position:absolute;top:2px;right:2px;background:#000a;color:#fff;border:0;border-radius:4px;cursor:pointer;padding:0 6px;';x.addEventListener('click',function(e){e.stopPropagation();LIB.splice(i,1);saveLib();renderLib();});w.addEventListener('click',function(){const d=SLIDES[cur];if(!d) return;if(d.video){try{URL.revokeObjectURL(d.video);}catch(_){}delete d.video;}d.bg=src;buildSlides();save();});w.appendChild(x);g.appendChild(w);});}
function renderCh(){const box=document.getElementById('chPrev');if(!box) return;const cs=getComputedStyle(document.getElementById('stage')||document.body);const names=['--c-fond','--c-ink','--c-acc','--c-acc2','--c-doux'];box.innerHTML='';names.forEach(function(n){const v=cs.getPropertyValue(n).trim();if(!v) return;const c=document.createElement('div');c.style.cssText='background:#111;border:1px solid #333;border-radius:8px;padding:6px;font-size:11px;color:#ccc;';c.innerHTML='<div style="height:48px;border-radius:6px;background:'+v+';border:1px solid #333;"></div><div style="margin-top:4px;">'+n+'<br>'+v+'</div>';box.appendChild(c);});const f=document.getElementById('chFonts');if(f){const t=cs.getPropertyValue('--f-txt').trim()||'Montserrat';const h=cs.getPropertyValue('--f-titre').trim()||'League Spartan';f.innerHTML='<div style="font-family:'+h+';font-weight:700;font-size:22px;color:#CAFF00;">Titre · '+h+'</div><div style="font-family:'+t+';font-size:14px;color:#ddd;margin-top:4px;">Corps · '+t+'</div>';}}
(function(){const a=document.getElementById('phAdd');if(!a) return;a.addEventListener('change',async function(e){for(const f of Array.from(e.target.files)){if(!/^image\//.test(f.type)) continue;LIB.push(await compressImg(f));}saveLib();renderLib();e.target.value='';});})();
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
  if(_apercuArret){ _apercuArret(); btn.textContent="▶ Voir l'animation ici"; return; }
  const preset=animOf(SLIDES[cur]);
  if(preset==='none'){ animConfirm.textContent='Choisis une animation au-dessus.'; return; }
  btn.disabled=true; btn.textContent='Préparation…'; animConfirm.textContent='';
  try{
    await jouerApercu(cur,preset,+animDurEl.value||4);
    btn.textContent='■ Arrêter';
  }catch(e){ animConfirm.textContent='Erreur : '+e.message; btn.textContent="▶ Voir l'animation ici"; }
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
    animConfirm.textContent='✓ Slide '+(cur+1)+' en '+r.ext.toUpperCase()+' ('+dur+'s)';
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
    animConfirm.textContent='✓ '+SLIDES.length+' vidéos de '+dur+'s';
  }catch(e){animConfirm.textContent='Erreur : '+e.message;}
  cur=back; buildSlides();
  btn.disabled=false; btn.textContent=lb;
};

/* ---------- légende ---------- */
const capEl=document.getElementById('caption');
capEl.innerText=CAPTION;
capEl.addEventListener('input',()=>{CAPTION=capEl.innerText;save();});
/* Copie robuste (16/10/2026) : le presse-papiers moderne échoue en silence selon le navigateur ou quand la page
   s'ouvre depuis le disque. Repli sur une zone de texte cachée, et « copié ✓ » seulement si la copie a réussi. */
function copierTexte(txt){return new Promise(function(ok){
  var repli=function(){var z=document.createElement('textarea');z.value=txt;z.setAttribute('readonly','');z.style.position='fixed';z.style.top='-1000px';
    document.body.appendChild(z);z.select();z.setSelectionRange(0,txt.length);var r=false;try{r=document.execCommand('copy');}catch(e){}document.body.removeChild(z);ok(r);};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){ok(true);},repli);}else{repli();}});}
document.getElementById('copyCap').onclick=()=>{const b=document.getElementById('copyCap');copierTexte(capEl.innerText||CAPTION).then(r=>{b.textContent=r?'copié ✓':'sélectionne le texte et copie-le (⌘C)';setTimeout(()=>b.textContent='copier la légende',r?1200:3500);});};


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
