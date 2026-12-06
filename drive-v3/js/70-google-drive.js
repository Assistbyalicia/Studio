(function(){
var KEY='studio-gdrive-client-id', DEF='455144791792-u16oif8hg9373pp094trpi1gfcu0tm3d.apps.googleusercontent.com';
function cid(){try{return localStorage.getItem(KEY)||DEF;}catch(e){return DEF;}}
function hint(m,err){var h=document.getElementById('gdHint');if(h){h.textContent=m;h.style.color=err?'#e05':'';}}
var inp=document.getElementById('gdId'); if(inp) inp.value=cid();
document.getElementById('gdSave').onclick=function(){var v=inp.value.trim();if(!v){hint('Client ID vide.',true);return;}try{localStorage.setItem(KEY,v);}catch(e){}hint('Client ID enregistré.');};
var KEYD='studio-gdrive-dossier';function dossierNom(){var v=document.getElementById('gdDossier');var n=(v&&v.value.trim())||'visuels claude';try{localStorage.setItem(KEYD,n);}catch(e){}return n;}
function semaineISO(d){var t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));var a=new Date(Date.UTC(t.getUTCFullYear(),0,1));var s=Math.ceil(((t-a)/86400000+1)/7);return t.getUTCFullYear()+'-S'+String(s).padStart(2,'0');}
async function dossierBrut(token,nom,parent){var auth={Authorization:'Bearer '+token};var q="name='"+nom.replace(/'/g,"\\'")+"' and mimeType='application/vnd.google-apps.folder' and '"+parent+"' in parents and trashed=false";var r=await fetch('https://www.googleapis.com/drive/v3/files?fields=files(id)&q='+encodeURIComponent(q),{headers:auth});if(r.ok){var j=await r.json();if(j.files&&j.files[0])return j.files[0].id;}var c=await fetch('https://www.googleapis.com/drive/v3/files?fields=id',{method:'POST',headers:Object.assign({},auth,{'Content-Type':'application/json'}),body:JSON.stringify({name:nom,mimeType:'application/vnd.google-apps.folder',parents:[parent]})});return c.ok?(await c.json()).id:null;}


/* Connexion Google gardée en mémoire le temps de la session (environ 50 minutes), pour ne pas redemander à chaque envoi. */
var TOK=null, TOKEXP=0;
function jeton(cb){
  if(TOK && Date.now()<TOKEXP) return cb(TOK);
  jetonBrut(function(t,e){ if(t){TOK=t; TOKEXP=Date.now()+50*60*1000;} cb(t,e); });
}
/* Dossier retenu une fois : son identifiant est gardé, pour ne pas le recréer à chaque envoi. */
async function dossier(token,nom,parent){
  var ck='gdc|'+parent+'|'+nom, c=null;
  try{c=localStorage.getItem(ck);}catch(e){}
  if(c) return c;
  var id=await dossierBrut(token,nom,parent);
  if(id){try{localStorage.setItem(ck,id);}catch(e){}}
  return id;
}
async function envoyer(token,blob,nom,mime){var creer=localStorage.getItem('studio-gdrive-creer')==='1'; var fid=localStorage.getItem('studio-gdrive-folder-id'); var cible; if(creer){ cible = fid ? await dossier(token,dossierNom(),fid) : await dossier(token,dossierNom(),'root'); } else { cible = fid || await dossier(token,dossierNom(),'root'); } var meta={name:nom,mimeType:mime||'image/png'};if(cible)meta.parents=[cible];var body=new FormData();body.append('metadata',new Blob([JSON.stringify(meta)],{type:'application/json'}));body.append('file',blob,nom);var r=await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id',{method:'POST',headers:{Authorization:'Bearer '+token},body:body});if(!r.ok){var tx=await r.text();throw new Error('Drive '+r.status+' : '+tx.slice(0,160));}var rj=await r.json();return rj.id||true;}
function jetonBrut(cb){function lancer(){try{var c=google.accounts.oauth2.initTokenClient({client_id:cid(),scope:'https://www.googleapis.com/auth/drive.file',callback:function(r){r.error?cb(null,r.error):cb(r.access_token);}});c.requestAccessToken();}catch(e){cb(null,String(e));}}if(window.google&&google.accounts){lancer();return;}var s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=lancer;s.onerror=function(){cb(null,'Impossible de charger Google.');};document.head.appendChild(s);}
document.getElementById('gdSend').onclick=async function(){
  var btn=this; hint('Génération de la slide…');
  try{
    await document.fonts.ready;
    var slide=document.getElementById('sl'+cur);
    var canvas=await html2canvas(slide,{scale:3,width:FORMATS[CONFIG.format].dw,height:FORMATS[CONFIG.format].dh,useCORS:true,allowTaint:true,backgroundColor:null,logging:false});
    var blob=await new Promise(function(res){canvas.toBlob(res,'image/png');});
    var nom=prefixe()+(cur>0?' & '+(cur+1):'')+'.png';
    hint('Ouverture de la fenêtre Google…');
    jeton(async function(tok,err){
      if(!tok){hint('Connexion Google refusée : '+err,true);return;}
      try{var fid=await envoyer(tok,blob,nom);if(fid){var urls={};try{urls=JSON.parse(localStorage.getItem('studio-gdrive-last-urls')||'{}');}catch(e){}urls[nom]='https://drive.google.com/file/d/'+fid+'/view';try{localStorage.setItem('studio-gdrive-last-urls',JSON.stringify(urls));}catch(e){}hint('Envoyée dans Drive ✓');}else{hint('Échec de l\'envoi vers Drive.',true);}}
      catch(e){hint('Erreur : '+e.message,true);}
    });
  }catch(e){hint('Erreur : '+e.message,true);}
};
var sbPdf=document.createElement('button'); sbPdf.type='button'; sbPdf.textContent='Envoyer le carrousel en PDF vers Drive'; sbPdf.className=(sb&&sb.className)||''; sbPdf.style.cssText='width:100%;margin-bottom:6px;';

sbPdf.onclick=async function(){
  var orig=cur; hint('Préparation du PDF…');
  try{await document.fonts.ready;}catch(e){}
  if(!window.jspdf||!window.jspdf.jsPDF){hint('Bibliothèque PDF non chargée.',true);return;}
  jeton(async function(tok,err){
    if(!tok){hint('Connexion Google refusée : '+err,true);return;}
    try{
      var F=FORMATS[CONFIG.format]; var jsPDF=window.jspdf.jsPDF;
      var pdf=new jsPDF({orientation:'portrait',unit:'px',format:[F.w,F.h]});
      for(var i=0;i<SLIDES.length;i++){
        go(i); await new Promise(function(r){setTimeout(r,250);});
        hint('PDF '+(i+1)+' / '+SLIDES.length+'…');
        var canvas=await html2canvas(document.getElementById('sl'+i),{scale:3,width:F.dw,height:F.dh,useCORS:true,allowTaint:true,backgroundColor:null,logging:false});
        if(i>0) pdf.addPage([F.w,F.h],'portrait');
        pdf.addImage(canvas.toDataURL('image/jpeg',0.92),'JPEG',0,0,F.w,F.h);
      }
      var blob=pdf.output('blob');
      var nom=prefixe()+'.pdf';
      hint('Envoi du PDF vers Drive…');
      var fid=await envoyer(tok,blob,nom,'application/pdf');
      if(!fid) throw new Error('envoi refusé');
      var urls={}; try{urls=JSON.parse(localStorage.getItem('studio-gdrive-last-urls')||'{}');}catch(e){}
      if(typeof fid==='string') urls[nom]='https://drive.google.com/file/d/'+fid+'/view';
      try{localStorage.setItem('studio-gdrive-last-urls',JSON.stringify(urls));}catch(e){}
      hint('PDF '+SLIDES.length+' pages envoyé dans Drive ✓');
    }catch(e){hint('Erreur : '+e.message,true);}
    go(orig);
  });
};
var ex=document.querySelector('.ptab-pane[data-pane="export"]'); var gdBox=document.getElementById('gdId'); if(ex&&gdBox){ex.appendChild(gdBox.closest('details'));}
if(gdBox) gdBox.style.display='none'; var gdSaveBtn=document.getElementById('gdSave'); if(gdSaveBtn) gdSaveBtn.style.display='none';
var dIn=document.createElement('input');dIn.id='gdDossier';dIn.placeholder='Nom du dossier Drive';dIn.style.cssText='width:100%;margin:6px 0;font-size:12px;padding:5px 8px;box-sizing:border-box;';try{dIn.value=localStorage.getItem(KEYD)||'visuels claude';}catch(e){dIn.value='visuels claude';}var sb=document.getElementById('gdSend');if(sb)sb.parentNode.insertBefore(dIn,sb);

/* Choisir un dossier existant : Google Picker (accès accordé au dossier choisi). */
var KEYF='studio-gdrive-folder-id', KEYK='studio-gdrive-api-key';
var pIn=document.createElement('input'); pIn.id='gdApiKey'; pIn.placeholder='Clé API Google (pour choisir un dossier)'; pIn.style.cssText='width:100%;margin:6px 0;font-size:12px;padding:5px 8px;box-sizing:border-box;';
var DEFKEY='AIzaSyCLoL9IcZ73WQp_RKeN5kMmEvQL8w_UgpU';
try{pIn.value=localStorage.getItem(KEYK)||DEFKEY;}catch(e){pIn.value=DEFKEY;}
pIn.style.display='none';
var pBtn=document.createElement('button'); pBtn.type='button'; pBtn.textContent='Choisir le dossier dans Drive'; pBtn.className=(sb&&sb.className)||''; pBtn.style.cssText='width:100%;margin-bottom:6px;';
if(sb){sb.parentNode.insertBefore(pIn,sb);sb.parentNode.insertBefore(pBtn,sb);}
function loadPicker(cb){ if(window.google&&google.picker){cb();return;} var sc=document.createElement('script'); sc.src='https://apis.google.com/js/api.js'; sc.onload=function(){ gapi.load('picker',{callback:cb}); }; document.head.appendChild(sc); }
pBtn.onclick=function(){
  var key=(pIn.value||'').trim(); if(!key){hint('Clé API vide.',true);return;}
  try{localStorage.setItem(KEYK,key);}catch(e){}
  hint('Ouverture du sélecteur Google…');
  jeton(function(tok,err){
    if(!tok){hint('Connexion Google refusée : '+err,true);return;}
    loadPicker(function(){
      var view=new google.picker.DocsView(google.picker.ViewId.FOLDERS).setSelectFolderEnabled(true).setIncludeFolders(true).setMimeTypes('application/vnd.google-apps.folder');
      new google.picker.PickerBuilder().addView(view).setOAuthToken(tok).setDeveloperKey(key).setCallback(function(d){
        if(d.action===google.picker.Action.PICKED&&d.docs&&d.docs[0]){ try{localStorage.setItem(KEYF,d.docs[0].id);}catch(e){} hint('Dossier choisi : '+d.docs[0].name+' ✓'); }
      }).build().setVisible(true);
    });
  });
};

/* Envoyer tout le carrousel : une seule connexion Google, une slide après l'autre. */
var sbAll=document.createElement('button'); sbAll.type='button'; sbAll.textContent='Envoyer toutes les slides en PNG vers Drive'; sbAll.className=(sb&&sb.className)||''; sbAll.style.cssText='width:100%;margin-bottom:6px;';
if(sb){sb.parentNode.insertBefore(sbAll,sb);}
if(sbAll.parentNode){sbAll.parentNode.insertBefore(sbPdf,sbAll.nextSibling);}
sbPdf.className=sbAll.className; sbPdf.style.cssText=sbAll.style.cssText;
sbAll.onclick=async function(){
  var orig=cur; hint('Préparation du carrousel…');
  try{await document.fonts.ready;}catch(e){}
  jeton(async function(tok,err){
    if(!tok){hint('Connexion Google refusée : '+err,true);return;}
    var n=0; var urlMap={};
    try{
      for(var i=0;i<SLIDES.length;i++){
        go(i); await new Promise(function(r){setTimeout(r,250);});
        hint('Envoi '+(i+1)+' / '+SLIDES.length+'…');
        var slide=document.getElementById('sl'+i);
        var canvas=await html2canvas(slide,{scale:3,width:FORMATS[CONFIG.format].dw,height:FORMATS[CONFIG.format].dh,useCORS:true,allowTaint:true,backgroundColor:null,logging:false});
        var blob=await new Promise(function(res){canvas.toBlob(res,'image/png');});
        var nom=prefixe()+(i>0?' & '+(i+1):'')+'.png';
        var fid=await envoyer(tok,blob,nom);
        if(!fid) throw new Error('envoi refusé pour la slide '+(i+1));
        if(typeof fid==='string') urlMap[nom]='https://drive.google.com/file/d/'+fid+'/view';
        n++;
      }
      try{localStorage.setItem('studio-gdrive-last-urls',JSON.stringify(urlMap));}catch(e){}
      hint(n+' slides envoyées dans Drive ✓');
    }catch(e){hint('Erreur : '+e.message,true);}
    go(orig);
  });
};

/* Nom des fichiers et choix du sous-dossier par semaine. */
function prefixe(){var v=document.getElementById('gdNom');var n=(v&&v.value.trim())||'slide';try{localStorage.setItem('studio-gdrive-nom',n);}catch(e){}return n.replace(/[\\\/:*?"<>|]/g,'-');}
var gdNomIn=document.createElement('input'); gdNomIn.id='gdNom'; gdNomIn.placeholder='Nom des fichiers (ex. carrousel-semaine)'; gdNomIn.style.cssText='width:100%;margin:6px 0;font-size:12px;padding:5px 8px;box-sizing:border-box;';
try{gdNomIn.value=localStorage.getItem('studio-gdrive-nom')||'slide';}catch(e){gdNomIn.value='slide';}
var gdSemLab=document.createElement('label'); gdSemLab.style.cssText='display:flex;align-items:center;gap:6px;font-size:12px;margin:6px 0;';
var gdSemCb=document.createElement('input'); gdSemCb.type='checkbox'; gdSemCb.id='gdSemaine'; gdSemCb.checked=(localStorage.getItem('studio-gdrive-creer')==='1');
gdSemCb.addEventListener('change',function(){try{localStorage.setItem('studio-gdrive-creer',gdSemCb.checked?'1':'0');}catch(e){}});
gdSemLab.appendChild(gdSemCb); gdSemLab.appendChild(document.createTextNode('Créer un dossier portant le nom ci-dessus, dans le dossier choisi'));
var dEl=document.getElementById('gdDossier');
var lblNom=document.createElement('div'); lblNom.textContent='Nom des slides envoyées'; lblNom.style.cssText='font-size:11px;font-weight:700;margin-top:6px;';
var lblDos=document.createElement('div'); lblDos.textContent='Nom du dossier à créer (si la case est cochée)'; lblDos.style.cssText='font-size:11px;font-weight:700;margin-top:6px;';
gdNomIn.placeholder='ex. carrousel-semaine';
if(dEl) dEl.placeholder='ex. Carrousel semaine 49';
if(sb){sb.parentNode.insertBefore(lblNom,sb);sb.parentNode.insertBefore(gdNomIn,sb);sb.parentNode.insertBefore(gdSemLab,sb);sb.parentNode.insertBefore(lblDos,sb);if(dEl)sb.parentNode.insertBefore(dEl,sb);}
var lblDosRef=lblDos; function majDossier2(){ lblDosRef.style.display=gdSemCb.checked?'':'none'; }
majDossier2(); gdSemCb.addEventListener('change',majDossier2);
function majDossier(){ if(dEl) dEl.style.display=gdSemCb.checked?'':'none'; }
majDossier(); gdSemCb.addEventListener('change',majDossier);
})();
/* Export : la section Google Drive passe dans la colonne de droite, pour éviter de descendre dans le panneau */
(function(){var rc=document.querySelector('.rightcol'),ex=document.querySelector('.ptab-pane[data-pane="export"]');if(!rc||!ex)return;var box=document.createElement('div');box.id='driveDroite';box.style.cssText='width:100%;';rc.appendChild(box);var d=[].slice.call(ex.querySelectorAll('details')).find(function(x){var sm=x.querySelector('summary');return sm&&/envoyer vers drive/i.test(sm.textContent);});if(d){box.appendChild(d);var all=[].slice.call(d.querySelectorAll('*'));var f=function(fn){return all.find(fn)||null;};var ordre=[f(function(e){return e.tagName==='BUTTON'&&/Choisir le dossier/.test(e.textContent);}),f(function(e){return e.tagName==='DIV'&&/Nom des slides envoyées/.test(e.textContent)&&!e.children.length;}),document.getElementById('gdNom'),f(function(e){return e.tagName==='LABEL'&&/Créer un dossier/.test(e.textContent);}),f(function(e){return e.tagName==='DIV'&&/Nom du dossier à créer/.test(e.textContent)&&!e.children.length;}),document.getElementById('gdDossier'),f(function(e){return e.tagName==='BUTTON'&&/PDF/.test(e.textContent);}),f(function(e){return e.tagName==='BUTTON'&&/PNG/.test(e.textContent);}),document.getElementById('gdSend'),document.getElementById('gdHint')];ordre.forEach(function(el){if(el&&el.parentNode===d)d.appendChild(el);});}})();
