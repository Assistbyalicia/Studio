/* Onglet Textes — livraison Claude → validation → éditeur visuel */
(function(){

var pane = document.getElementById('txtPane');
if(!pane) return;

var HINT_TIMEOUT;
function showHint(msg, err){
  clearTimeout(HINT_TIMEOUT);
  var h = document.getElementById('txtHint');
  if(!h){ h = document.createElement('div'); h.id='txtHint'; h.style.cssText='font-size:11px;padding:6px 8px;border-radius:6px;margin:8px 0;'; pane.insertBefore(h, pane.firstChild); }
  h.textContent = msg;
  h.style.background = err ? '#3a1414' : '#1a2a14';
  h.style.color = err ? '#ff6b6b' : '#a8e063';
  HINT_TIMEOUT = setTimeout(function(){ h.textContent=''; h.style.background=''; }, 4000);
}

/* ---- Rendu des publications ---- */
function renderPubs(data){
  var hint = document.getElementById('txtHint');
  var bar = pane.querySelector('div[style*="display:flex"]');
  pane.innerHTML = '';
  if(hint) pane.appendChild(hint);
  if(bar) pane.appendChild(bar);
  pane.appendChild(termGlobBtn);
  var pubs = (data && Array.isArray(data.publications)) ? data.publications : [];

  if(!pubs.length){
    var empty = document.createElement('div');
    empty.style.cssText='color:#888;font-size:12px;padding:16px 8px;text-align:center;';
    empty.textContent = 'Aucune publication dans la livraison. Claude met à jour livraison.json.';
    pane.appendChild(empty);
    return;
  }

  pubs.forEach(function(pub, pi){
    var block = document.createElement('details');
    block.className = 'sec';
    block.open = (pi === 0);
    var sum = document.createElement('summary');
    sum.textContent = (pub.titre || 'Publication ' + (pi+1));
    block.appendChild(sum);

    /* Instagram */
    if(pub.instagram){
      block.appendChild(makeSection('📸 Instagram', pub.instagram, 'instagram', pi));
    }
    /* LinkedIn */
    if(pub.linkedin){
      block.appendChild(makeSection('💼 LinkedIn', pub.linkedin, 'linkedin', pi));
    }

    pane.appendChild(block);
  });
}

function makeSection(label, data, reseau, pi){
  var wrap = document.createElement('div');
  wrap.style.cssText='border:1px solid #2a2a2a;border-radius:8px;padding:10px;margin:8px 0;';

  var lbl = document.createElement('div');
  lbl.textContent = label;
  lbl.style.cssText='font-size:11px;font-weight:700;color:#CAFF00;margin-bottom:8px;';
  wrap.appendChild(lbl);

  /* Format LinkedIn */
  if(reseau==='linkedin' && data.format){
    var fmt = document.createElement('div');
    fmt.style.cssText='font-size:11px;color:#aaa;margin-bottom:6px;';
    var fmtMap = {'carrousel':'Carrousel','post-texte':'Post texte seul','visuel-unique':'Post avec visuel unique'};
    fmt.textContent = 'Format : ' + (fmtMap[data.format] || data.format);
    wrap.appendChild(fmt);
  }

  /* Slides */
  var slides = data.slides;
  if(slides && slides.length){
    var slidesLbl = document.createElement('div');
    slidesLbl.textContent = 'Slides';
    slidesLbl.style.cssText='font-size:11px;font-weight:600;margin-bottom:4px;';
    wrap.appendChild(slidesLbl);

    slides.forEach(function(sl, si){
      var card = document.createElement('div');
      card.style.cssText='background:#1a1a1a;border-radius:6px;padding:8px;margin-bottom:6px;';

      var num = document.createElement('div');
      num.style.cssText='font-size:10px;color:#666;margin-bottom:4px;';
      num.textContent = 'Slide ' + (si+1) + (sl.type ? ' · ' + sl.type : '');
      card.appendChild(num);

      /* Titre */
      if('titre' in sl || 'title' in sl){
        card.appendChild(makeField('Titre', sl.titre||sl.title||'', function(v){ sl.titre=v; sl.title=v; }, 'input'));
      }
      /* titleEm */
      if('titleEm' in sl){
        card.appendChild(makeField('Mise en avant', sl.titleEm||'', function(v){ sl.titleEm=v; }, 'input'));
      }
      /* text / body */
      if('text' in sl || 'body' in sl){
        card.appendChild(makeField('Texte', sl.text||sl.body||'', function(v){ sl.text=v; sl.body=v; }, 'textarea'));
      }
      /* sub */
      if('sub' in sl){
        card.appendChild(makeField('Sous-titre', sl.sub||'', function(v){ sl.sub=v; }, 'input'));
      }

      wrap.appendChild(card);
    });
  }

  /* Légende / Post */
  var capKey = (reseau==='instagram') ? 'legende' : 'post';
  var capLabel = (reseau==='instagram') ? 'Légende Instagram' : 'Post LinkedIn';
  var capVal = data[capKey] || data.legende || data.post || '';
  if(capVal || reseau){
    wrap.appendChild(makeField(capLabel, capVal, function(v){ data[capKey]=v; }, 'textarea', true));
  }

  /* Bouton Appliquer */
  if(slides && slides.length){
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '→ Appliquer dans l\'éditeur visuel';
    btn.style.cssText='width:100%;margin-top:8px;font-size:12px;';
    btn.onclick = function(){
      applySlidesToEditor(slides.map(versEditeur));
      var cap = data[capKey] || data.legende || data.post || '';
      if(cap){
        CAPTION = cap;
        var ce = document.getElementById('caption');
        if(ce) ce.innerText = cap;
        if(typeof save === 'function') save();
      }
      showHint('Slides ' + reseau + ' et légende appliquées ');
    };
    wrap.appendChild(btn);
  }

  return wrap;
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

/* Traduit une slide de la livraison (couverture/titre) au format de l'éditeur (cover + variant, texte + title). */
function versEditeur(sl){
  if(sl.modele){
    var m = String(sl.modele);
    if(m.indexOf('cover|')===0){
      var vv = m.slice(6);
      var oc = {type:'cover', variant:vv};
      /* Vide les champs du modèle que la livraison ne remplit pas, sinon le texte d'exemple du modèle reste affiché. */
      ['_t','_acc','_fin','_sub','_pre','_tag1','_tag2','_tag3'].forEach(function(k){ oc[vv+k] = ''; });
      oc[vv+'_t'] = sl.titre || sl.title || '';
      if(sl.titleEm) oc[vv+'_acc'] = sl.titleEm;
      if(sl.sub) oc[vv+'_sub'] = sl.sub;
      return oc;
    }
    if(m.indexOf('page|')===0){
      return {type:'page', variant:m.slice(5), title: sl.titre || sl.title || '', titleEm: sl.titleEm || '', text: sl.text || sl.body || '', sub: sl.sub || ''};
    }
    var tx = sl.text || sl.body || '';
    var lines = tx.split('\n').map(function(x){ return x.trim(); }).filter(Boolean);
    if(m==='liste'){
      return {type:'liste', listTitle: sl.titre || sl.title || '', items: lines.map(function(x){ return x.replace(/^[•\-]\s*/,''); })};
    }
    if(m==='process'){
      return {type:'process', processTitle: sl.titre || sl.title || '', steps: lines.map(function(x,i){ return ['Étape '+(i+1), x.replace(/^\d+\.\s*/,'')]; })};
    }
    if(m==='citation'){
      return {type:'citation', quote: tx, author: sl.sub || ''};
    }
    if(m==='cta'){
      var kw = (tx.match(/Commente\s+([A-Za-zÀ-ÿ]+)/)||[])[1] || '';
      return {type:'cta', ctaTitle: sl.titre || sl.title || '', ctaSub: tx, keyword: kw};
    }
    return {type:m, title: sl.titre || sl.title || '', titleEm: sl.titleEm || '', text: tx, sub: sl.sub || ''};
  }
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

function applySlidesToEditor(slides){
  if(!slides || !slides.length) return;
  SLIDES.splice(0, SLIDES.length, ...slides.map(function(s){ return Object.assign({}, s); }));
  if(typeof buildSlides === 'function') buildSlides();
  if(typeof save === 'function') save();
}

/* ---- Bouton Charger ---- */
var bar = document.createElement('div');
bar.style.cssText='display:flex;align-items:center;gap:8px;padding:8px 0 4px;';
var loadBtn = document.createElement('button');
loadBtn.type = 'button';
loadBtn.textContent = 'Charger la livraison Claude';
loadBtn.style.cssText='flex:1;font-size:12px;';
var dateInfo = document.createElement('span');
dateInfo.style.cssText='font-size:10px;color:#666;';
bar.appendChild(loadBtn);
bar.appendChild(dateInfo);
pane.appendChild(bar);

/* ---- Bouton global Terminer ---- */
var termGlobBtn = document.createElement('button');
termGlobBtn.type = 'button';
termGlobBtn.textContent = 'Terminer — copier le message de livraison';
termGlobBtn.style.cssText='width:100%;margin:6px 0 8px;font-size:12px;background:#1a2a14;color:#a8e063;border:1px solid #3a5a24;';
termGlobBtn.style.display = 'none';
pane.appendChild(termGlobBtn);

termGlobBtn.onclick = function(){
  if(!currentData || !(currentData.publications||[]).length){ showHint('Aucune publication chargée.', true); return; }
  var nom = '';
  try{ var v=document.getElementById('gdNom'); nom=(v&&v.value.trim())||localStorage.getItem('studio-gdrive-nom')||''; }catch(e){}
  var urlMap = {};
  try{ urlMap=JSON.parse(localStorage.getItem('studio-gdrive-last-urls')||'{}'); }catch(e){}
  var pubs = currentData.publications;
  var msg = 'Les visuels sont terminés et envoyés dans Drive.\n';
  pubs.forEach(function(pub){
    var nbSlides = (pub.instagram && pub.instagram.slides) ? pub.instagram.slides.length : 0;
    msg += '\n---\n« ' + (pub.titre||'sans titre') + ' »';
    if(nom && nbSlides){
      var fichiers = [];
      for(var k=0;k<nbSlides;k++){
        var fn=nom+(k>0?' & '+(k+1):'')+'.png';
        fichiers.push(urlMap[fn] ? fn+' → '+urlMap[fn] : fn);
      }
      msg += '\nFichiers Drive : ' + fichiers.join('\n');
    }
    var legende = (pub.instagram && pub.instagram.legende) || '';
    var post = (pub.linkedin && pub.linkedin.post) || '';
    if(legende) msg += '\nLégende Instagram :\n' + legende;
    if(post) msg += '\nPost LinkedIn :\n' + post;
  });
  msg += '\n\nProgramme chaque publication avec la date et l\'heure de Notion correspondante.';
  msg += '\nEnsuite, vide le fichier drive-v3/livraison.json du repo assistbyalicia/Studio (publications : []) et pousse-le sur la branche claude/project-thread-8f2mgu.';
  function aprescopie(){
    /* Stocker les titres validés pour les filtrer au rechargement */
    var titresValides = pubs.map(function(p){ return p.titre||''; });
    try{ localStorage.setItem('studio-livraison-valides', JSON.stringify(titresValides)); }catch(e){}
    currentData.publications = [];
    pane.querySelectorAll('details.sec').forEach(function(el){ el.remove(); });
    termGlobBtn.style.display = 'none';
    showHint('Message copié — colle-le dans Claude ');
  }
  try{
    navigator.clipboard.writeText(msg).then(aprescopie).catch(function(){
      var ta=document.createElement('textarea'); ta.value=msg;
      ta.style.cssText='position:fixed;opacity:0;'; document.body.appendChild(ta);
      ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
      aprescopie();
    });
  }catch(e){ showHint('Copie échouée.', true); console.log(msg); }
};

var currentData = null;

loadBtn.onclick = async function(){
  loadBtn.disabled = true;
  loadBtn.textContent = 'Chargement…';
  try{
    var r = await fetch('livraison.json?_='+Date.now());
    if(!r.ok) throw new Error('HTTP '+r.status);
    var d = await r.json();
    /* Filtrer les publications déjà validées */
    var titresValides = [];
    try{ titresValides = JSON.parse(localStorage.getItem('studio-livraison-valides')||'[]'); }catch(e){}
    if(titresValides.length){
      var avant = (d.publications||[]).length;
      d.publications = (d.publications||[]).filter(function(p){ return titresValides.indexOf(p.titre||'') === -1; });
      /* La liste des validées est gardée : une publication validée ne revient plus */
    }
    currentData = d;
    var nb = (d.publications||[]).length;
    dateInfo.textContent = nb + ' publication' + (nb>1?'s':'');
    renderPubs(d);
    termGlobBtn.style.display = nb ? '' : 'none';
    if(!nb) showHint('Livraison traitée — aucune nouvelle publication.');
    else showHint(nb + ' publication'+(nb>1?'s':'')+' chargée'+(nb>1?'s':'')+' ');
  }catch(e){
    showHint('Erreur : '+e.message, true);
  }finally{
    loadBtn.disabled = false;
    loadBtn.textContent = 'Charger la livraison Claude';
  }
};

/* Chargement automatique à l'ouverture de l'onglet */
document.querySelectorAll('.ptab[data-ptab="textes"]').forEach(function(t){
  t.addEventListener('click', function(){
    if(!currentData) loadBtn.click();
  });
});

})();
