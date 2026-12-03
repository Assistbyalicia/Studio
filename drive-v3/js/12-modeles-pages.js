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
function PNUM(i,t){if(CONFIG.sansNum) return '';return String(i+1).padStart(2,'0')+' / '+String(t).padStart(2,'0');}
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
    ${B(d,'p1m_tag','Il y a 3 ans',null,`display:inline-block;position:relative;font:700 30px/1 var(--f-txt);letter-spacing:.12em;text-transform:uppercase;color:#fff;background:var(--c-acc2);padding:14px 26px;border-radius:100px;`)}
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
  ${PKEEP(d,'p1k_tag')?`${B(d,'p1k_tag',"prêt 1 mois à l'avance",null,`display:inline-block;position:relative;position:absolute;right:60px;top:${VY(400)}px;transform:rotate(6deg);background:${a.c};color:#fff;font:600 34px/1.2 var(--f-txt);padding:20px 32px;border-radius:24px;box-shadow:0 0 30px rgba(${a.rgb},.45);white-space:nowrap;`)}`:''}`);},

/* ---------- Fin ---------- */
'1r':(d,v,i,t)=>{const a=ACC(d,'fuchsia');return PW(DS.warm,`
  <div style="position:absolute;left:50%;top:52%;width:1000px;height:900px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(ellipse,rgba(${a.rgb},.22) 0%,transparent 66%);"></div>
  ${PH(v,i,t,false)}
  <div style="position:absolute;left:90px;right:90px;top:${VY(280)}px;background:#fff;border:3px solid ${a.c};border-radius:44px;padding:90px 64px 70px;box-shadow:0 0 60px rgba(${a.rgb},.22);">
    ${B(d,'p1r_tag','Astuce bonus ✨',null,`display:inline-block;position:relative;position:absolute;top:-38px;left:64px;background:${a.c};color:#fff;font:700 34px/1 var(--f-txt);letter-spacing:.1em;text-transform:uppercase;padding:20px 34px;border-radius:100px;box-shadow:0 0 26px rgba(${a.rgb},.5);white-space:nowrap;`)}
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
      ${PKEEP(d,'p2g_tag')?`${B(d,'p2g_tag','et abonne-toi !',null,`display:inline-block;position:relative;position:absolute;right:-40px;bottom:-56px;transform:rotate(-7deg);background:var(--c-acc2);color:#fff;font:600 38px/1 var(--f-accent);padding:18px 30px;border-radius:14px;white-space:nowrap;box-shadow:0 0 26px rgba(var(--c-acc2-rgb),.5);`)}`:''}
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
  <div data-titre="1" style="position:absolute;left:90px;right:90px;top:${VY(220)}px;display:flex;align-items:center;gap:24px;"><span style="font:700 70px/1.1 var(--f-accent);color:${DS.ink};">${B(d,'p3c_t','Reçu en DM')}</span>${d.p3c_tag===''?'':`${B(d,'p3c_tag','cette semaine',null,`display:inline-block;position:relative;font:600 30px/1 var(--f-txt);color:#fff;background:var(--c-acc2);padding:14px 22px;border-radius:100px;white-space:nowrap;`)}`}</div>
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
    ${PKEEP(d,'p3f_tag')?`${B(d,'p3f_tag','mon chouchou',null,`display:inline-block;position:relative;position:absolute;top:-30px;right:50px;transform:rotate(7deg);background:var(--c-acc);color:#fff;font:600 32px/1 var(--f-accent);padding:16px 26px;border-radius:14px;box-shadow:0 0 26px rgba(var(--c-acc-rgb),.5);`)}`:''}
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

