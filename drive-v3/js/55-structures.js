// Structures complètes : charge un squelette de carrousel en un clic.
(function(){
  var STRUCTURES = {
    storytelling: [
      {type:'cover', variant:'m01'},
      {type:'page', variant:'2f'},
      {type:'page', variant:'1b'},
      {type:'page', variant:'1e'},
      {type:'page', variant:'1d'},
      {type:'page', variant:'1s'},
      {type:'page', variant:'1t'}
    ],
    expertise: [
      {type:'cover', variant:'m09'},
      {type:'liste'},
      {type:'process'},
      {type:'avap'},
      {type:'page', variant:'1j'},
      {type:'page', variant:'2g'}
    ],
    vente: [
      {type:'cover', variant:'m10'},
      {type:'page', variant:'1b'},
      {type:'page', variant:'1e'},
      {type:'avap'},
      {type:'resultat'},
      {type:'page', variant:'1t'}
    ]
  };

  document.querySelectorAll('.str-card').forEach(function(card){
    card.addEventListener('click', function(){
      var key = card.dataset.str;
      var def = STRUCTURES[key];
      if (!def) return;
      var label = card.querySelector('.str-name').textContent;
      var empty = SLIDES.length === 0 || (SLIDES.length === 1 && !SLIDES[0].titre && !SLIDES[0].title);
      if (!empty && !confirm('Remplacer les ' + SLIDES.length + ' slides existantes par la structure "' + label + '" ?')) return;
      SLIDES.length = 0;
      def.forEach(function(s){ SLIDES.push(Object.assign({}, s)); });
      cur = 0;
      buildSlides();
      save();
      var mt = document.querySelector('.ptab[data-ptab="modeles"]');
      if (mt) mt.click();
    });
  });
})();
