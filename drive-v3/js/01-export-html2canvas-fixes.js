/* Export PNG : html2canvas plante (« createPattern … width or height of 0 ») quand un élément de la slide
   a un fond (dégradé, image, motif) de taille nulle, ou « addColorStop … non-finite » sur un dégradé de largeur nulle.
   Le motif vide est alors remplacé par un motif transparent, la position du dégradé est ramenée entre 0 et 1 :
   l'élément invisible reste invisible, et l'export continue (correctif du 16/10/2026, bug relevé en live). */
(function(){var P=CanvasRenderingContext2D.prototype,o=P.createPattern;if(!o||o._iaSafe)return;var vide=null;
P.createPattern=function(img,rep){try{if(img&&('width' in img)&&(!img.width||!img.height))throw 0;return o.call(this,img,rep);}
catch(e){if(!vide){vide=document.createElement('canvas');vide.width=vide.height=1;}return o.call(this,vide,rep||'repeat');}};
P.createPattern._iaSafe=true;
var G=window.CanvasGradient&&CanvasGradient.prototype,s=G&&G.addColorStop;if(s&&!s._iaSafe){G.addColorStop=function(off,col){off=+off;if(!isFinite(off))off=0;return s.call(this,Math.min(1,Math.max(0,off)),col);};G.addColorStop._iaSafe=true;}
})();
