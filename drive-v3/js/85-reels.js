/* Onglet Réels — livraison Claude → validation → éditeur visuel (couverture) */
(function(){

var pane = document.getElementById('reelPane');
if(!pane) return;

var HINT_TIMEOUT;
function showHint(msg, err){
  clearTimeout(HINT_TIMEOUT);
  var h = document.getElementById('reelHint');
  if(!h){ h = document.createElement('div'); h.id='reelHint'; h.style.cssText='font-size:11px;padding:6px 8px;border-radius:6px;margin:8px 0;'; pane.insertBefore(h, pane.firstChild); }
  h.textContent = msg;
  h.style.background = err ? '#3a1414' : '#1a2a14';
  h.style.color = err ? '#ff6b6b' : '#a8e063';
  HINT_TIMEOUT = setTimeout(function(){ h.textContent=''; h.style.background=''; }, 4000);
}

/* ---- Rendu des réels ---- */
function renderReels(data){
  /* Garder le hint et la barre de chargement */
  var hint = document.getElementById('reelHint');
  var bar = document.getElementById('reelBar');
  var termBtn = document.getElementById('reelTermBtn');
  pane.innerHTML = '';
  if(hint) pane.appendChild(hint);
  if(bar) pane.appendChild(bar);
  if(termBtn) pane.appendChild(termBtn);

  var reels = (data && Array.isArray(data.reels)) ? data.reels : [];

  if(!reels.length){
    var empty = document.createElement('div');
    empty.style.cssText='color:#888;font-size:12px;padding:16px 8px;text-align:center;';
    empty.textContent = 'Aucun réel dans la livraison. Claude met à jour livraison-reels.json.';
    pane.appendChild(empty);
    return;
  }

  reels.forEach(function(reel, ri){
    var block = document.createElement('details');
    block.className = 'sec';
    block.open = (ri === 0);
    var sum = document.createElement('summary');
    sum.textContent = (reel.titre || 'Réel ' + (ri+1));
    block.appendChild(sum);

    /* Vidéo — sélecteur de fichier local */
    var videoWrap = document.createElement('div');
    videoWrap.style.cssText='margin-bottom:8px;';
    var videoLbl = document.createElement('div');
    videoLbl.textContent = '🎬 Vidéo';
    videoLbl.style.cssText='font-size:11px;font-weight:700;color:#CAFF00;margin-bottom:6px;';
    videoWrap.appendChild(videoLbl);

    var filePicker = document.createElement('input');
    filePicker.type = 'file';
    filePicker.accept = 'video/*';
    filePicker.style.cssText='width:100%;font-size:11px;margin-bottom:6px;';
    videoWrap.appendChild(filePicker);

    var videoEl = document.createElement('video');
    videoEl.controls = true;
    videoEl.style.cssText='width:100%;border-radius:6px;display:none;max-height:200px;';
    videoWrap.appendChild(videoEl);

    filePicker.addEventListener('change', function(){
      if(filePicker.files && filePicker.files[0]){
        var url = URL.createObjectURL(filePicker.files[0]);
        videoEl.src = url;
        videoEl.style.display = '';
      }
    });

    block.appendChild(videoWrap);

    /* Script */
    if(reel.script !== undefined || reel.script_vo !== undefined){
      var scriptVal = reel.script || reel.script_vo || '';
      block.appendChild(makeField('Script / voix-off', scriptVal, function(v){ reel.script = v; }, 'textarea', true));
    }

    /* Légende Instagram */
    var legende = reel.legende || reel.legende_instagram || '';
    block.appendChild(makeField('Légende Instagram', legende, function(v){ reel.legende = v; }, 'textarea', true));

    /* Post LinkedIn */
    var post = reel.post || reel.post_linkedin || '';
    if(post !== undefined){
      block.appendChild(makeField('Post LinkedIn', post, function(v){ reel.post = v; }, 'textarea', true));
    }

    /* Couverture */
    if(reel.couverture && reel.couverture.slides && reel.couverture.slides.length){
      var covWrap = document.createElement('div');
      covWrap.style.cssText='border:1px solid #2a2a2a;border-radius:8px;padding:10px;margin:8px 0;';
      var covLbl = document.createElement('div');
      covLbl.textContent = '🖼 Couverture reel';
      covLbl.style.cssText='font-size:11px;font-weight:700;color:#CAFF00;margin-bottom:8px;';
      covWrap.appendChild(covLbl);

      reel.couverture.slides.forEach(function(sl, si){
        var card = document.createElement('div');
        card.style.cssText='background:#1a1a1a;border-radius:6px;padding:8px;margin-bottom:6px;';
        var num = document.createElement('div');
        num.style.cssText='font-size:10px;color:#666;margin-bottom:4px;';
        num.textContent = 'Slide ' + (si+1) + (sl.type ? ' · ' + sl.type : '');
        card.appendChild(num);
        if('titre' in sl || 'title' in sl){
          card.appendChild(makeField('Titre', sl.titre||sl.title||'', function(v){ sl.titre=v; sl.title=v; }, 'input'));
        }
        if('titleEm' in sl){
          card.appendChild(makeField('Mise en avant', sl.titleEm||'', function(v){ sl.titleEm=v; }, 'input'));
        }
        if('text' in sl || 'body' in sl){
          card.appendChild(makeField('Texte', sl.text||sl.body||'', function(v){ sl.text=v; sl.body=v; }, 'textarea'));
        }
        if('sub' in sl){
          card.appendChild(makeField('Sous-titre', sl.sub||'', function(v){ sl.sub=v; }, 'input'));
        }
        covWrap.appendChild(card);
      });

      var applyBtn = document.createElement('button');
      applyBtn.type = 'button';
      applyBtn.textContent = '→ Appliquer la couverture dans l\'éditeur visuel';
      applyBtn.style.cssText='width:100%;margin-top:8px;font-size:12px;';
      applyBtn.onclick = (function(slides, leg){
        return function(){
          var mapped = slides.map(versEditeur);
          if(typeof SLIDES !== 'undefined' && typeof buildSlides === 'function'){
            SLIDES.splice(0, SLIDES.length, ...mapped.map(function(s){ return Object.assign({}, s); }));
            buildSlides();
            if(typeof save === 'function') save();
          }
          if(leg){
            if(typeof CAPTION !== 'undefined') window.CAPTION = leg;
            var ce = document.getElementById('caption');
            if(ce) ce.innerText = leg;
            if(typeof save === 'function') save();
          }
          showHint('Couverture appliquée dans l\'éditeur ✓');
        };
      })(reel.couverture.slides, reel.legende || reel.legende_instagram || '');
      covWrap.appendChild(applyBtn);
      block.appendChild(covWrap);
    }

    pane.appendChild(block);
  });
}

function versEditeur(sl){
  var t = sl.type;
  if(t==='couverture' || t==='cover'){
    var v = sl.variant || 'm01';
    var o = {type:'cover', variant:v};
    o[v+'_t'] = sl.titre || sl.title || '';
    if(sl.titleEm) o[v+'_acc'] = sl.titleEm;
    if(sl.sub) o[v+'_sub'] = sl.sub;
    return o;
  }
  if(t==='texte'){
    return {type:'texte', title: sl.titre || sl.title || '', titleEm: sl.titleEm || '', text: sl.text || sl.body || ''};
  }
  return Object.assign({}, sl);
}

function makeField(label, value, onChange, tag, big){
  var row = document.createElement('div');
  row.style.cssText='margin-bottom:6px;';
  var lbl = document.createElement('div');
  lbl.textContent = label;
  lbl.style.cssText='font-size:10px;color:#888;margin-bottom:2px;';
  row.appendChild(lbl);
  var el = document.createElement(tag);
  el.value = value;
  el.style.cssText='width:100%;font-size:11px;padding:5px 7px;background:#111;color:#eee;border:1px solid #333;border-radius:5px;box-sizing:border-box;resize:vertical;'+(big?'min-height:80px;':'');
  el.oninput = function(){ onChange(el.value); };
  row.appendChild(el);
  return row;
}

/* ---- Bouton Charger ---- */
var bar = document.createElement('div');
bar.id = 'reelBar';
bar.style.cssText='display:flex;align-items:center;gap:8px;padding:8px 0 4px;';
var loadBtn = document.createElement('button');
loadBtn.type = 'button';
loadBtn.textContent = '⬇ Charger la livraison réels';
loadBtn.style.cssText='flex:1;font-size:12px;';
var dateInfo = document.createElement('span');
dateInfo.style.cssText='font-size:10px;color:#666;';
bar.appendChild(loadBtn);
bar.appendChild(dateInfo);
pane.appendChild(bar);

/* ---- Bouton global Terminer ---- */
var termBtn = document.createElement('button');
termBtn.id = 'reelTermBtn';
termBtn.type = 'button';
termBtn.textContent = '✓ Terminer — copier le message de livraison réels';
termBtn.style.cssText='width:100%;margin:6px 0 8px;font-size:12px;background:#1a2a14;color:#a8e063;border:1px solid #3a5a24;';
termBtn.style.display = 'none';
pane.appendChild(termBtn);

termBtn.onclick = function(){
  if(!currentData || !(currentData.reels||[]).length){ showHint('Aucun réel chargé.', true); return; }
  var reels = currentData.reels;
  var msg = 'Les réels sont terminés et envoyés.\n';
  reels.forEach(function(reel){
    msg += '\n---\n« ' + (reel.titre||'sans titre') + ' »';
    var legende = reel.legende || reel.legende_instagram || '';
    var post = reel.post || reel.post_linkedin || '';
    if(legende) msg += '\nLégende Instagram :\n' + legende;
    if(post) msg += '\nPost LinkedIn :\n' + post;
  });
  msg += '\n\nProgramme chaque réel avec la date et l\'heure de Notion correspondante.';
  try{
    navigator.clipboard.writeText(msg).then(function(){
      showHint('Message copié — colle-le dans Claude ✓');
    }).catch(function(){
      var ta=document.createElement('textarea'); ta.value=msg;
      ta.style.cssText='position:fixed;opacity:0;'; document.body.appendChild(ta);
      ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
      showHint('Message copié — colle-le dans Claude ✓');
    });
  }catch(e){ showHint('Copie échouée.', true); console.log(msg); }
};

var currentData = null;

loadBtn.onclick = async function(){
  loadBtn.disabled = true;
  loadBtn.textContent = 'Chargement…';
  try{
    var r = await fetch('livraison-reels.json?_='+Date.now());
    if(!r.ok) throw new Error('HTTP '+r.status);
    var d = await r.json();
    currentData = d;
    var nb = (d.reels||[]).length;
    dateInfo.textContent = nb + ' réel' + (nb>1?'s':'');
    renderReels(d);
    termBtn.style.display = nb ? '' : 'none';
    if(!nb) showHint('Aucun réel dans la livraison.');
    else showHint(nb + ' réel'+(nb>1?'s':'')+' chargé'+(nb>1?'s':'')+' ✓');
  }catch(e){
    showHint('Erreur : '+e.message, true);
  }finally{
    loadBtn.disabled = false;
    loadBtn.textContent = '⬇ Charger la livraison réels';
  }
};

/* Chargement automatique à l'ouverture de l'onglet */
document.querySelectorAll('.ptab[data-ptab="reels"]').forEach(function(t){
  t.addEventListener('click', function(){
    if(!currentData) loadBtn.click();
  });
});

})();
