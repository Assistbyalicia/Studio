/* V3 : Réglages remonté au niveau du panneau ; réglages de l'ancien onglet Modèles (hors galerie) rapatriés dans Réglages. */(function(){var rg=document.querySelector('.ptab-pane[data-pane="reglages"]'),pn=document.querySelector('.panel');if(rg&&pn&&rg.parentElement!==pn){pn.appendChild(rg);}var mp=document.querySelector('.ptab-pane[data-pane="modeles"]');if(rg&&mp){var kids=[...mp.children].filter(function(k){return k.id!=='modelGrid';});kids.forEach(function(k){rg.appendChild(k);});}var vz=[document.getElementById('planche'),document.getElementById('slideMenuBtn')];vz.forEach(function(b){if(!b||!rg)return;rg.appendChild(b);if(b.id!=='planche')b.addEventListener('click',function(){var c=document.querySelector('.ptab[data-ptab="charte"]');if(c&&!c.classList.contains('active'))c.click();},true);});var ms=document.getElementById('model');if(ms){ms.style.display='';ms.style.width='100%';}
var sb=document.getElementById('secBloc');if(sb){var rcol=document.querySelector('.rightcol');if(rcol)rcol.appendChild(sb);else document.body.appendChild(sb);sb.open=true;sb.id='secBloc';var st=document.createElement('style');st.textContent='#secBloc{position:fixed;right:16px;top:70px;width:400px;max-height:calc(100vh - 90px);overflow:auto;background:#1d1d1d;border:1px solid #333;border-radius:10px;padding:12px;z-index:50;zoom:0.9;}body:not(.on-reglages) #secBloc{display:none !important;}';document.head.appendChild(st);document.querySelectorAll('.ptab').forEach(function(t){t.addEventListener('click',function(){document.body.classList.toggle('on-reglages',t.dataset.ptab==='reglages');});});var act=document.querySelector('.ptab.active');document.body.classList.toggle('on-reglages',!!act&&act.dataset.ptab==='reglages');}var rec=document.createElement('details');rec.className='sec';rec.open=true;rec.innerHTML='<summary>Tout le texte du visuel (récupération)</summary><textarea id="txtRecup" readonly style="width:100%;min-height:120px;font-size:11px;background:#111;color:#ddd;border:1px solid #333;border-radius:6px;padding:6px;box-sizing:border-box;"></textarea>';if(rg)rg.appendChild(rec);function majRecup(){try{var d=SLIDES[cur]||{};var L=Object.keys(d).filter(function(k){return typeof d[k]==='string'&&!/^(type|variant|bg|pos|accent|scrim|id$)/.test(k)&&d[k]!=='';}).map(function(k){return k+' : '+d[k];});var t=document.getElementById('txtRecup');if(t&&t.value!==L.join('\n'))t.value=L.join('\n');}catch(e){}}setInterval(majRecup,1000);majRecup();
var cb=document.querySelector('.caption-box'),ex=document.querySelector('.ptab-pane[data-pane="export"]');if(cb&&ex){ex.appendChild(cb);}
})();
/* Boutons de bloc (ajouter, supprimer, rétablir) : rangés dans l'onglet Réglages */
(function(){var r=document.getElementById('blkAdd'),rc=document.querySelector('.rightcol');if(r&&rc&&r.parentElement){r.parentElement.id='blkBtns';rc.insertBefore(r.parentElement,rc.firstChild);}})();
/* Audit : icônes retirées des boutons, slide réinitialisée déplacée dans Réglages, raccourcis, interrupteur « toutes les slides » pour les modèles */
(function(){
  var RE=/^[\s←-⇿■-◿☀-➿⬀-⯿＋️]+|^[\u{1F300}-\u{1FAFF}️\s]+/u;
  function nettoie(){document.querySelectorAll('button').forEach(function(b){if(b.closest('#modelGrid')||b.children.length)return;var t=b.textContent,n=t.replace(RE,'');if(n!==t)b.textContent=n;});}
  nettoie(); new MutationObserver(nettoie).observe(document.body,{childList:true,subtree:true,characterData:true});

  var rg=document.querySelector('.ptab-pane[data-pane="reglages"]'), sr=document.getElementById('slReset');
  if(rg&&sr) rg.insertBefore(sr,rg.firstChild);

  var mp=document.querySelector('.ptab-pane[data-pane="modeles"]'), grid=document.getElementById('modelGrid');
  if(mp&&grid){var lab=document.createElement('label');lab.style.cssText='font-size:12px;display:flex;gap:6px;align-items:center;margin:0 0 6px;';lab.innerHTML='<input type="checkbox" id="applyAllModel"> Appliquer à toutes les slides de même type';mp.insertBefore(lab,grid);}
  var model=document.getElementById('model');
  if(model) model.addEventListener('change',function(){
    var cb=document.getElementById('applyAllModel'); if(!cb||!cb.checked||typeof SLIDES==='undefined') return;
    var parts=model.value.split('|'), type=parts[0], variant=parts[1], cs=SLIDES[cur];
    if(!cs||!variant) return;
    SLIDES.forEach(function(d,j){ if(j!==cur && d.type===cs.type) d.variant=variant; });
    buildSlides(); save(); go(cur);
  });

  document.addEventListener('keydown',function(e){
    var t=e.target; if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if(e.metaKey||e.ctrlKey){
      if(e.key==='d'||e.key==='D'){e.preventDefault();var d=document.getElementById('dupSlide');if(d)d.click();}
      else if(e.key==='Backspace'||e.key==='Delete'){e.preventDefault();var s=document.getElementById('delSlide');if(s&&!s.disabled)s.click();}
      return;
    }
    if(e.key==='ArrowRight'){e.preventDefault();go(Math.min(SLIDES.length-1,cur+1));}
    else if(e.key==='ArrowLeft'){e.preventDefault();go(Math.max(0,cur-1));}
  });
})();
