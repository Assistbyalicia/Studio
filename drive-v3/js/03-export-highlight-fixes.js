/* Export PNG : surlignage. html2canvas 1.4.1 dessine mal le surligneur : un passage surligné qui va à la ligne
   devient un seul rectangle plein posé sur le texte, et les barres de début et de fin (une ombre) deviennent un bloc
   foncé. Pendant l'export seulement, dans la copie : chaque ligne du passage reçoit son propre fond, et
   les barres deviennent un trait dessiné dans le fond, à la même place. Le souligné (un dessin en fond) reçoit sa taille exacte, ligne
   par ligne. Le PNG ressemble à l'écran (correctif du 03/11/2026, bug relevé par un élève). */
(function(){var H=window.html2canvas;if(!H||H._iaSurl)return;
var COPIE=['content','position','display','width','height','left','right','top','bottom','backgroundColor','backgroundImage','borderRadius','border','transform','zIndex'];
function ombres(v){var g=[],d=[],a=[];if(!v||v==='none')return{g:g,d:d,a:a};v.split(/,(?![^(]*\))/).forEach(function(s){s=s.trim();
var col=(s.match(/rgba?\([^)]*\)|#[0-9a-f]+/i)||[''])[0],n=s.replace(col,'').trim().split(/\s+/).map(parseFloat);
if(!/inset/.test(s)&&n.length>=2&&n[1]===0&&(n[2]||0)===0&&(n[3]||0)===0&&n[0]!==0)(n[0]<0?g:d).push({w:Math.abs(n[0]),c:col});else a.push(s);});return{g:g,d:d,a:a};}
function barre(cote,b,pad){return{img:'linear-gradient('+b.c+','+b.c+')',pos:cote+' top',taille:b.w+'px 100%',
css:'padding-'+cote+':'+(pad+b.w)+'px;margin-'+cote+':'+(-b.w)+'px;'};}
function habille(s,cs,debut,fin,om){var imgs=[],pos=[],tail=[],css='';
var pl=parseFloat(cs.paddingLeft)||0,pr=parseFloat(cs.paddingRight)||0;
if(debut){if(om.g[0]){var x=barre('left',om.g[0],pl);imgs.push(x.img);pos.push(x.pos);tail.push(x.taille);css+=x.css;}else css+='padding-left:'+pl+'px;';}else css+='padding-left:0;';
if(fin){if(om.d[0]){var y=barre('right',om.d[0],pr);imgs.push(y.img);pos.push(y.pos);tail.push(y.taille);css+=y.css;}else css+='padding-right:'+pr+'px;';}else css+='padding-right:0;';
if(cs.backgroundImage&&cs.backgroundImage!=='none'){imgs.push(cs.backgroundImage);pos.push(cs.backgroundPosition);tail.push(cs.backgroundSize);}
s.style.setProperty('background-color',cs.backgroundColor,'important');
s.style.setProperty('background-image',imgs.length?imgs.join(','):'none','important');
if(imgs.length){s.style.setProperty('background-position',pos.join(','),'important');s.style.setProperty('background-size',tail.join(','),'important');s.style.setProperty('background-repeat','no-repeat','important');}
s.style.setProperty('box-shadow',om.a.length?om.a.join(','):'none','important');
css.split(';').forEach(function(r){var k=r.split(':');if(k[1]!==undefined)s.style.setProperty(k[0],k.slice(1).join(':'),'important');});
s.style.setProperty('padding-top',cs.paddingTop,'important');s.style.setProperty('padding-bottom',cs.paddingBottom,'important');}
function trait(s,img,taille){var r=s.getBoundingClientRect(),t=(taille||'').split(/\s+/),
px=function(v,ref){return /%$/.test(v)?ref*parseFloat(v)/100:parseFloat(v);},W=px(t[0]||'100%',r.width),Hh=px(t[1]||t[0],r.height);
if(!(W>0&&Hh>0))return;var n=img.replace(/(%3Csvg|<svg)/i,"$1 width='"+W.toFixed(2)+"' height='"+Hh.toFixed(2)+"'");
s.style.setProperty('background-image',n,'important');s.style.setProperty('background-size',W.toFixed(2)+'px '+Hh.toFixed(2)+'px','important');s.style.setProperty('background-repeat','no-repeat','important');}
function pseudo(w,el,q){var c=w.getComputedStyle(el,q);if(!c||c.content==='none'||c.content==='normal'||c.display==='none')return'';
return COPIE.map(function(k){return k.replace(/[A-Z]/g,function(m){return'-'+m.toLowerCase();})+':'+c[k]+'!important';}).join(';');}
function surligne(doc){var w=doc.defaultView||window,n=0,regles=[];
Array.prototype.forEach.call(doc.querySelectorAll('mark,.rt-mk,u,s,span,b,i,em,strong'),function(el){
var cs=w.getComputedStyle(el);if(cs.display!=='inline')return;
var fond=cs.backgroundColor,img=cs.backgroundImage,sansFond=!fond||fond==='transparent'||/rgba\([^)]*,\s*0\)$/.test(fond);
var om=ombres(cs.boxShadow),svg=/svg/.test(img||'');if(sansFond&&!svg&&!om.g.length&&!om.d.length)return;
var lignes=el.getClientRects().length;
if(lignes<2){if(svg)trait(el,img,cs.backgroundSize);if(om.g.length||om.d.length){var c0={backgroundColor:fond,backgroundImage:img,backgroundPosition:cs.backgroundPosition,backgroundSize:cs.backgroundSize,paddingLeft:cs.paddingLeft,paddingRight:cs.paddingRight,paddingTop:cs.paddingTop,paddingBottom:cs.paddingBottom};habille(el,c0,true,true,om);}return;}
var txt=[],tw=doc.createTreeWalker(el,4,null,false),t;while((t=tw.nextNode()))txt.push(t);
var toks=[];txt.forEach(function(t){var parts=t.nodeValue.split(/(\s+)/),f=doc.createDocumentFragment(),der=null;
parts.forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){if(der)der.appendChild(doc.createTextNode(p));else f.appendChild(doc.createTextNode(p));return;}
var s=doc.createElement('span');s.textContent=p;f.appendChild(s);toks.push(s);der=s;});t.parentNode.replaceChild(f,t);});
if(toks.length<2)return;var id='ia-s'+(n++),av=pseudo(w,el,'::before'),ap=pseudo(w,el,'::after');
var c1={backgroundColor:fond,backgroundImage:img,backgroundPosition:cs.backgroundPosition,backgroundSize:cs.backgroundSize,paddingLeft:cs.paddingLeft,paddingRight:cs.paddingRight,paddingTop:cs.paddingTop,paddingBottom:cs.paddingBottom};
el.style.setProperty('background','none','important');el.style.setProperty('box-shadow','none','important');el.style.setProperty('padding','0','important');
var blocs=[],cur=null,haut=null;toks.forEach(function(s){var r=s.getBoundingClientRect();
if(cur&&Math.abs(r.top-haut)<r.height/2&&s.parentNode===cur[0].parentNode)cur.push(s);else{cur=[s];blocs.push(cur);haut=r.top;}});
var morceaux=blocs.map(function(g){if(g.length<2)return g[0];var l=doc.createElement('span');g[0].parentNode.insertBefore(l,g[0]);
var fin=g[g.length-1],x=g[0];while(x){var suiv=x.nextSibling;l.appendChild(x);if(x===fin)break;x=suiv;}return l;});
morceaux.forEach(function(s,i){s.style.position='relative';habille(s,c1,i===0,i===morceaux.length-1,om);if(svg&&!om.g.length&&!om.d.length)trait(s,img,c1.backgroundSize);});
morceaux[0].classList.add(id+'-a');morceaux[morceaux.length-1].classList.add(id+'-b');el.classList.add(id);
regles.push('.'+id+'::before,.'+id+'::after{display:none!important;content:none!important}');
if(av)regles.push('.'+id+'-a::before{'+av+'}');if(ap)regles.push('.'+id+'-b::after{'+ap+'}');});
if(regles.length){var st=doc.createElement('style');st.textContent=regles.join('\n');(doc.head||doc.documentElement).appendChild(st);}}
window.html2canvas=function(el,opts){opts=Object.assign({},opts||{});var avant=opts.onclone;
opts.onclone=function(doc,clone){try{surligne(doc);}catch(e){}return avant?avant(doc,clone):undefined;};return H(el,opts);};
window.html2canvas._iaSurl=true;})();
