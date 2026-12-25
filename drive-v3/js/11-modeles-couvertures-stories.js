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

'm06':mCadre(mNUIT,(d,v)=>mPage(d.bg?'transparent':mNUIT,'padding:110px 90px 60px;',`
  ${d.bg?coverPhoto(d)+'<div style="position:absolute;inset:0;background:rgba(0,0,0,.5);pointer-events:none;"></div>':''}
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

