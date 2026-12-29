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
      <p class="cta-title" style="color:${texte}"><span>${B(d,'ctaTitle','Tu veux aller plus loin ?')}</span></p>
      <p class="cta-sub" style="color:${texte}">${B(d,'ctaSub','Commente le mot ci-dessous et je t\'envoie la ressource.')}</p>
      <div class="cta-btn" style="background:${acc};color:#fff;box-shadow:0 6px 18px ${acc}4d">${B(d,'cta_prefix','→ Commente',null,'display:inline;position:relative')} <strong>${B(d,'keyword','MOT',null,'display:inline;position:relative')}</strong></div>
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


