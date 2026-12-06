/**
 * Grands titres (.t-display, .t-h1) : aucun mot coupé en deux.
 *
 * Ces titres sont très larges (Archivo étendu, capitales). Un mot long dans une
 * colonne étroite (« AUTHENTICITÉ », « RAYANE » à côté du portrait, « PROJET » sur
 * tablette) se coupait au milieu (« RAYAN / E »). Ce script mesure le mot le plus
 * large de chaque titre et, seulement s'il dépasse la colonne, réduit la taille du
 * titre juste assez pour qu'il tienne entier. Un trait d'union reste un point de
 * coupure possible (« PARLONS- / EN »). Les titres qui tiennent ne changent pas.
 *
 * Exécuté juste après le contenu (avant le premier affichage), puis quand les
 * polices sont prêtes, quand la largeur de la fenêtre change et à chaque page
 * chargée par navigation (RevealObserver appelle window.__rayvoFit).
 * Sans JavaScript, la règle CSS d'origine (coupure avec trait d'union) s'applique.
 * L'accroche de l'accueil (.t-hero) a déjà sa propre taille calculée : exclue.
 */
export const FIT_HEADINGS_SCRIPT = `(function(){
var SEL='.t-display:not(.t-hero),.t-h1';
var RE=/[^ \\t\\n\\r-]+-?/g;
function list(root){
  if(!root||root===document)return document.querySelectorAll(SEL);
  if(root.nodeType!==1)return [];
  var out=[].slice.call(root.querySelectorAll(SEL));
  if(root.matches(SEL))out.unshift(root);
  var up=root.parentElement&&root.parentElement.closest(SEL);
  if(up)out.unshift(up);
  return out;
}
function fit(root){
  var els=list(root),range=document.createRange();
  for(var i=0;i<els.length;i++){
    var el=els[i];
    el.style.removeProperty('font-size');
    var avail=el.clientWidth;
    if(!avail)continue;
    // Mesure sans coupure : un mot trop long dépasse alors sur une seule ligne.
    el.style.overflowWrap='normal';el.style.hyphens='manual';
    var max=0,walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n,m;
    while((n=walker.nextNode())){
      if(n.parentElement&&n.parentElement.closest('.sr-only'))continue;
      RE.lastIndex=0;
      while((m=RE.exec(n.data))){
        range.setStart(n,m.index);range.setEnd(n,m.index+m[0].length);
        var w=range.getBoundingClientRect().width;
        if(w>max)max=w;
      }
    }
    el.style.removeProperty('overflow-wrap');el.style.removeProperty('hyphens');
    if(max>avail){
      var fs=parseFloat(getComputedStyle(el).fontSize);
      el.style.fontSize=(Math.floor(fs*avail/max*0.97*100)/100)+'px';
    }
  }
}
window.__rayvoFit=fit;
fit();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){fit()});
var lastW=window.innerWidth,raf=0;
window.addEventListener('resize',function(){
  if(window.innerWidth===lastW)return;
  lastW=window.innerWidth;
  cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){fit()});
});
})();`;
