/* =========================================================================
   MES RETOURS — bloc additif (aucune modification du moteur existant).
   · « Copier tous mes retours » : rassemble tes remarques slide par slide,
     le texte réel de chaque slide et l'état complet du carrousel, dans un
     message prêt à coller dans la conversation Claude qui l'a créé.
   ========================================================================= */
(function(){
  var NOTES_KEY = (typeof STORE_KEY!=='undefined' ? STORE_KEY : 'carrousel') + '-retours';
  var notes = {};
  try { notes = JSON.parse(localStorage.getItem(NOTES_KEY)) || {}; } catch(e){ notes = {}; }
  function persist(){ try{ localStorage.setItem(NOTES_KEY, JSON.stringify(notes)); }catch(e){} }

  /* Le texte reel de la slide, lu dans l'apercu (marche pour tous les modeles). */
  function texteAffiche(i){
    var el = document.getElementById('sl' + i);
    if(!el) return '';
    var bouts = [];
    el.querySelectorAll('[data-path]').forEach(function(n){
      if(n.parentElement && n.parentElement.closest('[data-path]')) return;
      if(n.offsetParent === null && n.style.display === 'none') return;
      var t = (n.innerText || n.textContent || '').replace(/\s+/g, ' ').trim();
      if(t) bouts.push(t);
    });
    return bouts.join(' · ');
  }
  function titreDe(s, i){
    var nom = (typeof nomSlide === 'function') ? nomSlide(s) : (s && s.type) || 'Slide';
    var t = texteAffiche(i);
    return (i+1) + '. ' + nom + (t ? ' · ' + t.slice(0, 60) : '');
  }
  function texteDe(s, i){ return texteAffiche(i); }

  function construireListe(){
    var box = document.getElementById('edRetoursListe');
    if(!box || typeof SLIDES==='undefined') return;
    box.innerHTML = '';
    SLIDES.forEach(function(s, i){
      var ligne = document.createElement('div');
      ligne.style.cssText = 'display:flex;gap:9px;align-items:flex-start;margin-bottom:7px';
      var num = document.createElement('span');
      num.textContent = (i+1);
      num.style.cssText = 'flex:0 0 22px;height:22px;border-radius:7px;background:rgba(71,85,105,.12);color:#334155;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;margin-top:7px';
      var col = document.createElement('div');
      col.style.cssText = 'flex:1;min-width:0';
      var lbl = document.createElement('div');
      lbl.textContent = titreDe(s, i);
      lbl.style.cssText = 'font-size:11.5px;color:var(--light);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:3px';
      var inp = document.createElement('input');
      inp.type = 'text';
      inp.value = notes[i] || '';
      inp.placeholder = 'Ton retour sur cette slide…';
      inp.style.cssText = "width:100%;font-family:'Poppins';font-size:13px;color:var(--midnight);background:#fff;border:1px solid var(--grey);border-radius:9px;padding:8px 11px;outline:none";
      inp.addEventListener('input', function(){ notes[i] = inp.value; persist(); });
      col.appendChild(lbl); col.appendChild(inp);
      ligne.appendChild(num); ligne.appendChild(col);
      box.appendChild(ligne);
    });
  }

  function legendeActuelle(){
    var el = document.getElementById('caption');
    return el ? (el.innerText || '').trim() : (typeof CAPTION==='string' ? CAPTION : '');
  }

  /* Le carrousel tel que Claude l'a livré, pour repérer les textes corrigés à la main sur les slides. */
  var ORIGINE = null;
  try { ORIGINE = (JSON.parse(document.getElementById('carousel-data').textContent) || {}).slides || null; } catch(e){ ORIGINE = null; }
  function nettoie(v){ var d = document.createElement('div'); d.innerHTML = String(v); return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function feuilles(o, chemin, acc){
    if(typeof o === 'string'){ acc[chemin] = o; return acc; }
    if(o && typeof o === 'object'){ Object.keys(o).forEach(function(k){ if(k !== 'bg') feuilles(o[k], chemin ? chemin + '.' + k : k, acc); }); }
    return acc;
  }
  function textesCorriges(){
    var out = [];
    if(!Array.isArray(ORIGINE)) return out;
    SLIDES.forEach(function(s, i){
      var avant = feuilles(ORIGINE[i] || {}, '', {}), apres = feuilles(s, '', {});
      Object.keys(apres).forEach(function(k){
        if(/(^|\.)(type|variant|pos|img|src|photo|image|color|couleur)$/i.test(k)) return;
        var a = nettoie(avant[k] || ''), b = nettoie(apres[k]);
        if(a !== b && b) out.push('Slide ' + (i+1) + ' : « ' + (a || '(vide)') + ' » devient « ' + b + ' »');
      });
    });
    return out;
  }

  function texteDesRetours(){
    var l = [];
    var corr = textesCorriges();
    l.push("Voici mes retours sur le carrousel que tu m'as préparé. Applique-les et régénère-moi le bloc de données de l'éditeur.");
    l.push('');
    /* Alertes de mise en page (07/11/2026) : Claude ne voit pas l'éditeur, alors ses alertes partent avec les retours. */
    var alertes = [];
    try { if(typeof equilibrerTitres === 'function') equilibrerTitres(); if(typeof titresTropLongs === 'function') alertes = titresTropLongs(); } catch(e){ alertes = []; }
    if(alertes.length){
      l.push("L'éditeur signale aussi ces titres trop longs. Corrige-les en même temps : raccourcis-les avec mes mots, sans changer le sens, pour que chaque titre se lise sur 3 lignes au plus.");
      alertes.forEach(function(a){ l.push('- ' + a); });
      l.push('');
    }
    if(corr.length){
      l.push("J'ai aussi corrigé moi-même des textes directement sur les slides. Ces textes font foi : garde-les exactement comme je les ai écrits, ne remets pas tes anciennes versions.");
      corr.forEach(function(c){ l.push('- ' + c); });
      l.push('');
    }
    var eu = false;
    SLIDES.forEach(function(s, i){
      var n = (notes[i]||'').trim();
      if(!n) return;
      eu = true;
      l.push('Slide ' + (i+1) + ' (' + (s.type||'page') + (s.variant ? ', modèle ' + s.variant : '') + ') : texte actuel : ' + texteDe(s, i));
      l.push('  Mon retour : ' + n);
      l.push('');
    });
    if(!eu) l.push('(aucun retour slide par slide)');
    var g = (document.getElementById('edRetourGlobal')||{}).value || '';
    if(g.trim()){ l.push('Retour général : ' + g.trim()); l.push(''); }
    l.push('Pour que tu repartes du bon état, voici le carrousel tel qu\'il est en ce moment dans mon éditeur. Pars de cette version, pas de celle que tu avais générée :');
    l.push('');
    /* Photos des retours (04/11/2026). Les photos ajoutées dans l'éditeur pèsent des millions de caractères : sans ce tri, le message
       devenait trop long pour Claude (04/11/2026). Chaque photo part sous un repère court, et l'éditeur
       la garde dans le navigateur (IndexedDB) pour la remettre quand Claude renvoie le carrousel. */
    var nbPhotos = 0;
    var etat = JSON.stringify({config: CONFIG, caption: legendeActuelle(), slides: SLIDES}, function(k, v){
      if(typeof v === 'string' && v.length > 300 && /^data:/.test(v)){
        var rep = repereDe(v); gardePhoto(rep, v); nbPhotos++;
        return rep;
      }
      return v;
    }, 1);
    if(nbPhotos){
      l.push("Les valeurs qui commencent par « photo-editeur: » sont les photos que j'ai ajoutées dans l'éditeur. Recopie-les exactement telles quelles dans le nouveau bloc de données : l'éditeur remet les photos tout seul.");
      l.push('');
    }
    l.push(etat);
    return l.join('\n');
  }

  /* ---- Photos des retours (04/11/2026) : repère court <-> photo, gardée dans IndexedDB ---- */
  window.IAC_REPERES = window.IAC_REPERES || {};
  function repereDe(v){
    if(IAC_REPERES[v]) return IAC_REPERES[v];
    var h = 0; for(var j = 0; j < v.length; j += 97){ h = (h * 31 + v.charCodeAt(j)) | 0; }
    return (IAC_REPERES[v] = 'photo-editeur:' + (h >>> 0).toString(36) + '-' + v.length.toString(36));
  }
  function base(fn){
    try{
      var rq = indexedDB.open('iac-photos-retours', 1);
      rq.onupgradeneeded = function(){ rq.result.createObjectStore('p'); };
      rq.onsuccess = function(){ try{ fn(rq.result); }catch(e){} };
    }catch(e){}
  }
  function gardePhoto(rep, v){ base(function(db){ db.transaction('p', 'readwrite').objectStore('p').put(v, rep); }); }
  function remetPhotos(){
    var places = [];
    (function cherche(o){
      if(!o || typeof o !== 'object') return;
      Object.keys(o).forEach(function(k){
        var v = o[k];
        if(typeof v === 'string' && v.indexOf('photo-editeur:') === 0) places.push([o, k, v]);
        else if(v && typeof v === 'object') cherche(v);
      });
    })({s: SLIDES, c: CONFIG});
    if(!places.length) return;
    base(function(db){
      var st = db.transaction('p', 'readonly').objectStore('p'), reste = places.length, remis = 0;
      places.forEach(function(pl){
        var g = st.get(pl[2]);
        g.onsuccess = function(){ if(g.result){ IAC_REPERES[g.result] = pl[2]; pl[0][pl[1]] = g.result; remis++; } finRestaure(); };
        g.onerror = finRestaure;
      });
      function finRestaure(){ if(--reste === 0 && remis){ try{ buildSlides(); save(); if(typeof syncAvatar === 'function') syncAvatar(); }catch(e){} } }
    });
  }

  function copier(txt, message){
    var c = document.getElementById('edRetoursConfirm');
    var fini = function(){ if(c){ c.textContent = message; setTimeout(function(){ c.textContent=''; }, 4000); } };
    var repli = function(){
      var t = document.createElement('textarea');
      t.value = txt; t.style.cssText='position:fixed;opacity:0';
      document.body.appendChild(t); t.select();
      try{ document.execCommand('copy'); }catch(e){}
      document.body.removeChild(t); fini();
    };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(fini, repli);
    } else { repli(); }
  }

  function init(){
    var t = document.getElementById('edRetoursToggle');
    var b = document.getElementById('edRetoursBody');
    if(t && b){
      t.addEventListener('click', function(){
        var ouvert = b.style.display !== 'none';
        b.style.display = ouvert ? 'none' : 'block';
        t.textContent = ouvert ? 'afficher' : 'masquer';
        if(!ouvert) construireListe();
      });
    }
    var cr = document.getElementById('edCopierRetours');
    if(cr) cr.addEventListener('click', function(){
      copier(texteDesRetours(), 'Retours copiés Colle-les dans ta conversation Claude.');
    });
  }
  remetPhotos(); /* Photos des retours (04/11/2026) */
  if(document.readyState !== 'loading') init();
  else document.addEventListener('DOMContentLoaded', init);
})();
