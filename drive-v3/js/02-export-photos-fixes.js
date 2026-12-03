/* Export PNG : photos étirées. html2canvas 1.4.1 ignore object-fit et object-position : une photo cadrée
   à l'écran (cover / contain) sort étirée dans le PNG. Pendant l'export seulement, chaque photo de la copie
   devient un bloc avec la photo en fond, même taille, même cadrage (correctif du 23/10/2026, bug relevé par une élève). */
(function(){var H=window.html2canvas;if(!H||H._iaFit)return;
function cadre(doc){var w=doc.defaultView||window;Array.prototype.forEach.call(doc.querySelectorAll('img'),function(im){
var cs=w.getComputedStyle(im),fit=cs.objectFit;if(!fit||fit==='fill'||!im.getAttribute('src'))return;
var r=im.getBoundingClientRect(),d=doc.createElement('div');d.style.cssText=im.style.cssText;
d.style.width=(im.offsetWidth||r.width)+'px';d.style.height=(im.offsetHeight||r.height)+'px';
d.style.backgroundImage='url("'+im.src.replace(/"/g,'%22')+'")';d.style.backgroundRepeat='no-repeat';
d.style.backgroundSize=(fit==='none'?'auto':(fit==='scale-down'?'contain':fit));d.style.backgroundPosition=cs.objectPosition||'center';
d.style.display=cs.display==='inline'?'inline-block':cs.display;d.style.flexShrink=cs.flexShrink;
['borderRadius','border','boxShadow','marginRight','marginLeft','marginTop','marginBottom','opacity','transform','filter'].forEach(function(k){d.style[k]=cs[k];});
im.parentNode.replaceChild(d,im);});}
window.html2canvas=function(el,opts){opts=Object.assign({},opts||{});var avant=opts.onclone;
opts.onclone=function(doc,clone){try{cadre(doc);}catch(e){}return avant?avant(doc,clone):undefined;};return H(el,opts);};
window.html2canvas._iaFit=true;})();
