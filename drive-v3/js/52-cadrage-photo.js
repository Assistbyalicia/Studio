/* Cadrage de la photo « Photo haute » : glisser pour déplacer, molette pour zoomer. */
(function(){
  let pan=null, zt=null;
  stage.addEventListener('pointerdown',e=>{
    const tg=e.target.closest&&e.target.closest('.tb[data-blk="photo"]'); if(!tg||e.target.closest('.tb-grip,.tb-rs,.tb-rb')) return;
    const im=tg.querySelector('img[data-pan]'); if(!im) return;
    e.preventDefault(); e.stopPropagation();
    const si=+tg.closest('.slide').dataset.si; const d=SLIDES[si]; pan={d,im,sx:e.clientX,sy:e.clientY,x:d.bgX??50,y:d.bgY??50,w:im.getBoundingClientRect().width,h:im.getBoundingClientRect().height};
    try{im.setPointerCapture(e.pointerId);}catch(_){}
  },true);
  stage.addEventListener('pointermove',e=>{
    if(!pan) return;
    pan.d.bgX=Math.max(0,Math.min(100,pan.x-(e.clientX-pan.sx)/pan.w*100));
    pan.d.bgY=Math.max(0,Math.min(100,pan.y-(e.clientY-pan.sy)/pan.h*100));
    pan.im.style.setProperty('object-position',pan.d.bgX+'% '+pan.d.bgY+'%','important'); pan.im.style.transformOrigin=pan.d.bgX+'% '+pan.d.bgY+'%';
  });
  stage.addEventListener('pointerup',()=>{ if(!pan) return; pan=null; save(); });
  stage.addEventListener('wheel',e=>{
    const tg=e.target.closest&&e.target.closest('.tb[data-blk="photo"]'); if(!tg) return;
    const im=tg.querySelector('img[data-pan]'); if(!im) return;
    e.preventDefault();
    const d=SLIDES[+tg.closest('.slide').dataset.si]; d.bgZ=Math.max(1,Math.min(4,(d.bgZ||1)*(e.deltaY<0?1.05:0.95)));
    im.style.transform='scale('+d.bgZ+')';
    clearTimeout(zt); zt=setTimeout(()=>{save(); buildSlides();},400);
  },{passive:false});
})();
