(function(){
var KEY='studio-gdrive-client-id', DEF='455144791792-u16oif8hg9373pp094trpi1gfcu0tm3d.apps.googleusercontent.com';
function cid(){try{return localStorage.getItem(KEY)||DEF;}catch(e){return DEF;}}
function hint(m,err){var h=document.getElementById('gdHint');if(h){h.textContent=m;h.style.color=err?'#e05':'';}}
var inp=document.getElementById('gdId'); if(inp) inp.value=cid();
document.getElementById('gdSave').onclick=function(){var v=inp.value.trim();if(!v){hint('Client ID vide.',true);return;}try{localStorage.setItem(KEY,v);}catch(e){}hint('Client ID enregistré.');};
var KEYD='studio-gdrive-dossier';function dossierNom(){var v=document.getElementById('gdDossier');var n=(v&&v.value.trim())||'visuels claude';try{localStorage.setItem(KEYD,n);}catch(e){}return n;}
function semaineISO(d){var t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));var a=new Date(Date.UTC(t.getUTCFullYear(),0,1));var s=Math.ceil(((t-a)/86400000+1)/7);return t.getUTCFullYear()+'-S'+String(s).padStart(2,'0');}
async function dossier(token,nom,parent){var auth={Authorization:'Bearer '+token};var q="name='"+nom.replace(/'/g,"\\'")+"' and mimeType='application/vnd.google-apps.folder' and '"+parent+"' in parents and trashed=false";var r=await fetch('https://www.googleapis.com/drive/v3/files?fields=files(id)&q='+encodeURIComponent(q),{headers:auth});if(r.ok){var j=await r.json();if(j.files&&j.files[0])return j.files[0].id;}var c=await fetch('https://www.googleapis.com/drive/v3/files?fields=id',{method:'POST',headers:Object.assign({},auth,{'Content-Type':'application/json'}),body:JSON.stringify({name:nom,mimeType:'application/vnd.google-apps.folder',parents:[parent]})});return c.ok?(await c.json()).id:null;}
async function envoyer(token,blob,nom){var racine=await dossier(token,dossierNom(),'root');var sem=racine&&await dossier(token,semaineISO(new Date()),racine);var meta={name:nom,mimeType:'image/png'};if(sem)meta.parents=[sem];var body=new FormData();body.append('metadata',new Blob([JSON.stringify(meta)],{type:'application/json'}));body.append('file',blob,nom);var r=await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',{method:'POST',headers:{Authorization:'Bearer '+token},body:body});return r.ok;}
function jeton(cb){function lancer(){try{var c=google.accounts.oauth2.initTokenClient({client_id:cid(),scope:'https://www.googleapis.com/auth/drive.file',callback:function(r){r.error?cb(null,r.error):cb(r.access_token);}});c.requestAccessToken();}catch(e){cb(null,String(e));}}if(window.google&&google.accounts){lancer();return;}var s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=lancer;s.onerror=function(){cb(null,'Impossible de charger Google.');};document.head.appendChild(s);}
document.getElementById('gdSend').onclick=async function(){
  var btn=this; hint('Génération de la slide…');
  try{
    await document.fonts.ready;
    var slide=document.getElementById('sl'+cur);
    var canvas=await html2canvas(slide,{scale:3,width:FORMATS[CONFIG.format].dw,height:FORMATS[CONFIG.format].dh,useCORS:true,allowTaint:true,backgroundColor:null,logging:false});
    var blob=await new Promise(function(res){canvas.toBlob(res,'image/png');});
    var nom='slide-'+String(cur+1).padStart(2,'0')+'-'+SLIDES[cur].type+'.png';
    hint('Ouverture de la fenêtre Google…');
    jeton(async function(tok,err){
      if(!tok){hint('Connexion Google refusée : '+err,true);return;}
      try{var ok=await envoyer(tok,blob,nom);hint(ok?'Envoyée dans Drive (dossier « visuels claude ») ✓':'Échec de l\'envoi vers Drive.',!ok);}
      catch(e){hint('Erreur : '+e.message,true);}
    });
  }catch(e){hint('Erreur : '+e.message,true);}
};
var ex=document.querySelector('.ptab-pane[data-pane="export"]'); var gdBox=document.getElementById('gdId'); if(ex&&gdBox){ex.appendChild(gdBox.closest('details'));}
var dIn=document.createElement('input');dIn.id='gdDossier';dIn.placeholder='Nom du dossier Drive';dIn.style.cssText='width:100%;margin:6px 0;font-size:12px;padding:5px 8px;box-sizing:border-box;';try{dIn.value=localStorage.getItem(KEYD)||'visuels claude';}catch(e){dIn.value='visuels claude';}var sb=document.getElementById('gdSend');if(sb)sb.parentNode.insertBefore(dIn,sb);
})();
