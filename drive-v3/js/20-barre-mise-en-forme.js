/* Barre de mise en forme flottante : sélectionne du texte dans une slide → applique gras/italique/souligné/barré/surligné */
(function(){
  var bar=document.createElement('div');
  bar.className='rt-toolbar';
  bar.innerHTML='<button class="b" data-cmd="bold" title="Gras">B</button>'
    +'<button class="i" data-cmd="italic" title="Italique">I</button>'
    +'<button class="u" data-cmd="underline" title="Souligné">U</button>'
    +'<button class="s" data-cmd="strikeThrough" title="Barré">S</button>'
    +'<button class="hl" data-cmd="mark" title="Surligné">A</button>'+'<button class="hl" data-cmd="hlnobord" title="Afficher / masquer les bords du surlignage">▭</button>'+'<input type="color" class="rt-hl-col" value="#c4fa07" title="Couleur du surlignage" style="width:30px;height:30px;border:none;padding:0;background:none;cursor:pointer;">'
    +'<input type="color" class="rt-col" value="#ff4757" title="Couleur de la sélection" style="width:30px;height:30px;border:none;padding:0;background:none;cursor:pointer;">'
    +'<span class="rt-sw" style="display:flex;gap:3px;align-items:center;max-width:150px;flex-wrap:wrap;"></span>'
    +'<input type="text" inputmode="numeric" class="rt-size" placeholder="px" title="Taille de la sélection (px)" style="width:52px;height:30px;border-radius:7px;border:1px solid #475569;background:#fff;font-size:12px;padding:0 6px;">'
    +'<span class="rt-tp" data-d="-1" title="Réduire d\'1 px" style="cursor:pointer;color:#fff;padding:0 6px;font-size:16px;line-height:30px;user-select:none;">−</span><span class="rt-tp" data-d="1" title="Agrandir d\'1 px" style="cursor:pointer;color:#fff;padding:0 6px;font-size:16px;line-height:30px;user-select:none;">+</span>'
    +'<select class="rt-font" title="Police de la sélection" style="height:30px;border-radius:7px;font-size:11px;"><option value="">Police</option><option value="Montserrat">Montserrat</option><option value="League Spartan">League Spartan</option><option value="Satisfy">Satisfy</option></select>'
    +'<button class="rt-nocol" data-cmd="uncolor" title="Retirer la couleur de la sélection">✕</button>';
  document.body.appendChild(bar);

  function activeEditable(){
    var sel=window.getSelection();
    if(!sel||!sel.rangeCount||sel.isCollapsed) return null;
    var n=sel.getRangeAt(0).commonAncestorContainer;
    n=(n.nodeType===1?n:n.parentNode);
    return (n&&n.closest)?n.closest('.slide [contenteditable]'):null;
  }
  var verrou=false; /* la barre ne se déplace plus pendant qu'on la règle (couleur, police, taille) */
  bar.addEventListener('mousedown',function(){verrou=true;});
  function place(){
    if(verrou&&bar.classList.contains('on')) return;
    var el=activeEditable();
    if(!el){bar.classList.remove('on');return;}
    var r=window.getSelection().getRangeAt(0).getBoundingClientRect();
    if(!r||(r.width===0&&r.height===0)){bar.classList.remove('on');return;}
    bar.classList.add('on');
    var bw=bar.offsetWidth,bh=bar.offsetHeight;
    var x=r.left+r.width/2-bw/2, y=r.top-bh-8;
    x=Math.max(6,Math.min(x,window.innerWidth-bw-6));
    if(y<6) y=r.bottom+8;
    bar.style.left=x+'px'; bar.style.top=y+'px';
  }
  document.addEventListener('selectionchange',function(){setTimeout(place,0);});
  window.addEventListener('scroll',function(){if(bar.classList.contains('on'))place();},true);

  function uncolor(){
    var sel=window.getSelection(); if(!sel.rangeCount) return;
    var a=sel.getRangeAt(0).commonAncestorContainer;
    var sp=(a.nodeType===1?a:a.parentNode).closest('span[style*="color"]:not([data-blk])');
    if(sp&&sp.closest('.slide')){var p=sp.parentNode; while(sp.firstChild)p.insertBefore(sp.firstChild,sp); p.removeChild(sp);}
  }
  /* Couleur de la sélection : on garde la sélection au moment de l'ouverture du choix de couleur. */
  var col=bar.querySelector('.rt-col'), sw=bar.querySelector('.rt-sw'), fnt=bar.querySelector('.rt-font'), savedR=null;
  /* Pastilles : couleurs de marque (accent, claire, texte, fond) + palette de la charte. */
  function marque(){
    var c=[CONFIG.acc,CONFIG.claude,CONFIG.texte,CONFIG.fond].concat(CONFIG.palette||[]), seen={}, out=[];
    c.forEach(function(x){x=String(x||'').toUpperCase(); if(/^#[0-9A-F]{6}$/.test(x)&&!seen[x]){seen[x]=1; out.push(x);}});
    return out;
  }
  function dessineSw(){ sw.innerHTML=marque().map(function(c){return '<button type="button" data-sw="'+c+'" title="'+c+'" style="width:18px;height:18px;border-radius:50%;border:2px solid #fff;background:'+c+';padding:0;cursor:pointer;"></button>';}).join(''); }
  /* Ne remplace la sélection gardée que si le texte est vraiment sélectionné (le focus sur le champ la vide). */
  function prendSel(){ var s=window.getSelection(); if(s.rangeCount&&!s.isCollapsed) savedR=s.getRangeAt(0).cloneRange(); }
  /* Applique un style à la sélection gardée au moment du clic. */
  /* Hauteur de ligne du texte d'origine, en px : une portion plus grosse ne doit pas agrandir l'interligne. */
  function lhPx(){
    var a=savedR&&savedR.commonAncestorContainer; var h=a?(a.nodeType===1?a:a.parentNode):null;
    var c=h?getComputedStyle(h):null; var lh=c?c.lineHeight:'normal';
    if(/px$/.test(lh)) return lh;
    return Math.round((c?parseFloat(c.fontSize):40)*1.2)+'px';
  }
  function selStyle(fn,origine){
    if(!savedR||savedR.collapsed) return;
    var a=savedR.commonAncestorContainer, host=(a.nodeType===1?a:a.parentNode);
    var el=host&&host.closest?host.closest('.slide [contenteditable]'):null; if(!el) return;
    var s=window.getSelection(); s.removeAllRanges(); s.addRange(savedR);
    var sp=document.createElement('span');
    /* Si la sélection couvre déjà exactement une de nos portions colorées, on la change au lieu d'empiler. */
    var ex=host.closest('span[style]:not([data-blk])');
    if(ex&&ex.closest('[contenteditable]')===el&&ex.textContent===savedR.toString()){ fn(ex); sp=ex; }
    else { fn(sp); try{savedR.surroundContents(sp);}catch(e){sp.appendChild(savedR.extractContents());savedR.insertNode(sp);} }
    el.dispatchEvent(new Event('input',{bubbles:true}));
    /* On garde la phrase sélectionnée : la barre reste ouverte pour tester une autre couleur ou police. */
    var nr=document.createRange(); nr.selectNodeContents(sp); savedR=nr;
    s.removeAllRanges(); s.addRange(nr);
    if(origine) origine.focus({preventScroll:true});
    setTimeout(function(){ try{ place(); }catch(_){} },0);
  }
  dessineSw();
  sw.addEventListener('mousedown',function(e){e.preventDefault(); prendSel();});
  sw.addEventListener('click',function(e){var b=e.target.closest('[data-sw]'); if(!b) return; var c=b.dataset.sw; selStyle(function(sp){sp.style.color=c;});});
  col.addEventListener('mousedown',prendSel);
  col.addEventListener('change',function(){ var c=col.value; selStyle(function(sp){sp.style.color=c;},col); });
  var hlCol=bar.querySelector('.rt-hl-col');
  if(hlCol){
    hlCol.addEventListener('mousedown',prendSel);
    hlCol.addEventListener('change',function(){
      var anc=savedR&&savedR.commonAncestorContainer;
      var mk=anc?(anc.nodeType===1?anc:anc.parentNode).closest('mark'):null;
      if(mk){mk.style.backgroundColor=hlCol.value; mk.style.setProperty('--sel-trait',hlCol.value); var s=window.getSelection(); var nr=document.createRange(); nr.selectNodeContents(mk); s.removeAllRanges(); s.addRange(nr); savedR=nr;}
      else{selStyle(function(sp){sp.style.backgroundColor=hlCol.value;},hlCol);}
    });
  }
  fnt.addEventListener('mousedown',prendSel);
  var tailleIn=bar.querySelector('.rt-size');
  tailleIn.addEventListener('mousedown',prendSel);
  tailleIn.addEventListener('focus',function(){ setTimeout(function(){tailleIn.select();},0); });
  tailleIn.addEventListener('change',function(){ var v=parseFloat(tailleIn.value); if(!v) return; selStyle(function(sp){sp.style.fontSize=v+'px'; sp.style.lineHeight=lhPx();},tailleIn); });
  /* + et − : partent de la taille actuelle (ou de celle du texte si le champ est vide). */
  Array.prototype.forEach.call(bar.querySelectorAll('.rt-tp'),function(t){
    t.addEventListener('mousedown',function(e){e.preventDefault(); prendSel();});
    t.addEventListener('click',function(){
      var a=savedR&&savedR.commonAncestorContainer, host=a?(a.nodeType===1?a:a.parentNode):null;
      var base=parseFloat(tailleIn.value)||(host?parseFloat(getComputedStyle(host).fontSize):20)||20;
      var v=Math.max(8,Math.round(base+(+t.dataset.d)));
      tailleIn.value=v;
      selStyle(function(sp){sp.style.fontSize=v+'px'; sp.style.lineHeight=lhPx();},tailleIn);
    });
  });
  fnt.addEventListener('change',function(){ var f=fnt.value; fnt.value=''; if(!f) return; selStyle(function(sp){sp.style.fontFamily="'"+f+"',"+(f==='Satisfy'?'cursive':'sans-serif'); if(f==='Satisfy') sp.style.lineHeight=lhPx();},fnt); });
  function toggleHlBord(){var r=savedR&&!savedR.collapsed?savedR:(window.getSelection().rangeCount?window.getSelection().getRangeAt(0):null); if(!r) return; var anc=r.commonAncestorContainer; var mk=(anc.nodeType===1?anc:anc.parentNode).closest('mark'); if(mk){mk.classList.toggle('hl-nobord');}}
function toggleMark(){
    var r=savedR&&!savedR.collapsed?savedR:(window.getSelection().rangeCount?window.getSelection().getRangeAt(0):null);
    if(!r) return;
    var anc=r.commonAncestorContainer;
    var markEl=(anc.nodeType===1?anc:anc.parentNode).closest('mark');
    if(markEl){var p=markEl.parentNode; while(markEl.firstChild)p.insertBefore(markEl.firstChild,markEl); p.removeChild(markEl);}
    else{
      if(r.collapsed) return;
      var m=document.createElement('mark');
      var hc=bar.querySelector('.rt-hl-col'); if(hc){m.style.backgroundColor=hc.value; m.style.setProperty('--sel-trait',hc.value);}
      try{r.surroundContents(m);}catch(e){m.appendChild(r.extractContents());r.insertNode(m);}
      var sel2=window.getSelection(); var nr=document.createRange(); nr.selectNodeContents(m); sel2.removeAllRanges(); sel2.addRange(nr); savedR=nr;
    }
  }
  Array.prototype.forEach.call(bar.querySelectorAll('button'),function(btn){
    btn.addEventListener('mousedown',function(e){e.preventDefault();}); // préserve la sélection
    btn.addEventListener('click',function(e){
      e.preventDefault();
      var el=activeEditable(); if(!el) return;
      var cmd=btn.dataset.cmd;
      try{document.execCommand('styleWithCSS',false,false);}catch(_){}
      if(cmd==='mark') toggleMark(); if(cmd==='hlnobord') toggleHlBord();
      else if(cmd==='uncolor') uncolor();
      else document.execCommand(cmd,false,null);
      el.dispatchEvent(new Event('input',{bubbles:true}));
      setTimeout(place,0);
    });
  });
  document.addEventListener('mousedown',function(e){
    if(!bar.contains(e.target)){ verrou=false; setTimeout(function(){if(!activeEditable())bar.classList.remove('on');},0); }
  });
})();
