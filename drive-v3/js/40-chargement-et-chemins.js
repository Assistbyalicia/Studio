(function(){
  var PFX=['','../','../../','../../../','../../../../'];
  var PREFIX=null, selEl=null, LIBKEY='iac-elements-lib';
  function P(){return PREFIX==null?'':PREFIX;}
  function srcOf(e){ return IAC_REPERES[e.src] || (/^DA\//.test(e.src)? P()+e.src : e.src); }
  function curD(){return SLIDES[cur];}
  function probe(i){
    if(i>=PFX.length){PREFIX='';return;}
    var im=new Image();
    im.onload=function(){PREFIX=PFX[i]; buildSlides();};
    im.onerror=function(){probe(i+1);};
    im.src=PFX[i]+'DA/elements/Icone cerveau.png';
  }
  function lib(){ try{return JSON.parse(localStorage.getItem(LIBKEY)||'[]');}catch(e){return [];} }
  function saveLib(l){ try{localStorage.setItem(LIBKEY, JSON.stringify(l));}catch(e){} }
  function db(fn){ try{ var rq=indexedDB.open('iac-photos-retours',1); rq.onupgradeneeded=function(){rq.result.createObjectStore('p');}; rq.onsuccess=function(){ try{fn(rq.result);}catch(e){} }; }catch(e){} }
  function putEl(rep,v){ db(function(d){ d.transaction('p','readwrite').objectStore('p').put(v,rep); }); }
  function addEls(){
    document.querySelectorAll('.el-free').forEach(function(n){n.remove();});
    stage.querySelectorAll('.slide').forEach(function(sl){
      var si=+sl.dataset.si, d=SLIDES[si];
      if(!d||!d.els) return;
      d.els.forEach(function(e,k){
        var im=document.createElement('img');
        im.src=srcOf(e); im.className='el-free'; im.draggable=false;
        im.style.cssText='position:absolute;z-index:6;cursor:move;touch-action:none;user-select:none;width:'+(e.w*100)+'%;height:auto;left:'+(e.x*100)+'%;top:'+(e.y*100)+'%;'+(selEl&&selEl.si===si&&selEl.k===k?'outline:2px dashed #c4fa07;':'');
        im.addEventListener('pointerdown',function(ev){
          ev.preventDefault(); selEl={si:si,k:k};
          var r=sl.getBoundingClientRect(), sx=ev.clientX, sy=ev.clientY, ox=e.x, oy=e.y;
          im.setPointerCapture(ev.pointerId);
          im.onpointermove=function(m){e.x=ox+(m.clientX-sx)/r.width; e.y=oy+(m.clientY-sy)/r.height; im.style.left=(e.x*100)+'%'; im.style.top=(e.y*100)+'%';};
          im.onpointerup=function(){im.onpointermove=null; im.onpointerup=null; save(); buildSlides();};
        });
        sl.appendChild(im);
      });
    });
  }
  function renderGrid(){
    var grid=document.getElementById('elGrid'); grid.innerHTML='';
    lib().forEach(function(it){
      var b=document.createElement('button'); b.type='button'; b.title=it.name;
      b.style.cssText='padding:2px;border:1px solid #ccc;background:#fff;border-radius:4px;cursor:pointer;';
      b.innerHTML='<img src="'+(IAC_REPERES[it.rep]||'')+'" style="width:100%;height:40px;object-fit:contain;display:block">';
      b.onclick=function(){ var d=curD(); d.els=d.els||[]; d.els.push({src:it.rep,x:0.3,y:0.3,w:0.4}); save(); buildSlides(); };
      grid.appendChild(b);
    });
  }
  function loadEls(){
    var l=lib(); if(!l.length) return;
    db(function(d){
      var st=d.transaction('p','readonly').objectStore('p'), n=l.length;
      function fin(){ if(--n===0){ renderGrid(); buildSlides(); } }
      l.forEach(function(it){
        var g=st.get(it.rep);
        g.onsuccess=function(){ if(g.result) IAC_REPERES[it.rep]=g.result; fin(); };
        g.onerror=fin;
      });
    });
  }
  document.getElementById('elFile').addEventListener('change', function(e){
    var files=[].slice.call(e.target.files||[]), l=lib();
    files.forEach(function(f){
      var fr=new FileReader();
      fr.onload=function(){
        var v=fr.result, rep='element-editeur:'+f.name+':'+Date.now()+Math.random().toString(36).slice(2,6);
        IAC_REPERES[rep]=v; putEl(rep,v); l.push({rep:rep,name:f.name}); saveLib(l); renderGrid();
      };
      fr.readAsDataURL(f);
    });
    e.target.value='';
  });
  var _bs=buildSlides;
  buildSlides=function(){ _bs(); addEls(); };
  function resize(f){
    if(!selEl) return; var d=SLIDES[selEl.si]; if(!d||!d.els||!d.els[selEl.k]) return;
    var e=d.els[selEl.k]; e.w=Math.max(0.05,Math.min(1,+(e.w*f).toFixed(3))); save(); buildSlides();
  }
  document.getElementById('elBig').onclick=function(){resize(1.15);};
  document.getElementById('elSmall').onclick=function(){resize(1/1.15);};
  document.getElementById('elDel').onclick=function(){
    if(!selEl) return; var d=SLIDES[selEl.si]; if(d&&d.els){ d.els.splice(selEl.k,1); } selEl=null; save(); buildSlides();
  };
  renderGrid(); loadEls(); probe(0); buildSlides();
})();
