/* Portable original artwork: each crop is 768 x 512, rendered at <= 360 CSS px. */
(()=>{'use strict';
const pages={cooperation:['a',0],schedule:['a',1],manage:['a',2],work:['a',3],teacher:['r',0],student:['r',1],parent:['r',2],studio:['r',3],modules:['c',0],assignments:['c',1],portfolio:['c',2],progress:['c',3],gradebook:['d',0],announcements:['d',1],messages:['d',2],inbox:['d',3],library:['e',0],syllabus:['e',1],files:['e',2],settings:['e',3],learninglab:['f',0],quizzes:['f',1],capstone:['f',2],features:['f',3],enrichment:['g',0],guide:['g',1]};
const courses={papercut:['i',1],shadowplay:['i',2],newyearart:['i',3],kitewind:['j',0],indigo:['j',1],tiedye:['j',2],inkpaint:['j',3],calligraphy:['k',0],operamask:['k',1],knotart:['k',2],lanternart:['k',3],clayart:['l',0],porcelainart:['l',1],festival:['l',2],story:['l',3],ai:['m',0],sat:['m',1],early:['m',2],exchange:['m',3],garden:['n',0],characters:['n',1],moon:['n',2],dragonboat:['n',3],market:['o',0],recycle:['o',1]};
const pillars=[['g',2],['g',3],['h',0],['h',1],['h',2],['h',3],['i',0]];
const units=[['p',0],['p',1],['p',2],['p',3],['q',0],['q',1],['q',2],['q',3]];
// One original picture-book crop for each week of the six-month Stage 1 plan.
// Keep crop order unique so the week map does not repeat a scene.
const weekScenes=[['p',0],['r',1],['m',1],['j',3],['k',1],['a',2],['m',2],['r',0],['i',2],['n',2],['p',1],['g',1],['q',1],['o',0],['j',1],['a',1],['n',3],['b',2],['d',3],['q',0],['l',2],['r',3],['a',3],['g',3]];
function entry(pair){return pair?{sheet:pair[0],index:pair[1],src:'illustrations/guide-storybook-'+pair[0]+'.webp?v=stories1',width:768,height:512}:null}
// Apply the URL immediately to page leads and unit cards. Browsers cache each
// four-panel sheet. Larger secondary galleries still load near the viewport.
const pending=new Set();
function loadArt(node){
  node.style.backgroundImage='url("'+node.dataset.storySrc+'")';
  pending.delete(node);
}
const observer='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    observer.unobserve(entry.target);
    loadArt(entry.target);
  }
},{rootMargin:'400px'}) : null;
document.addEventListener('grayson-render',()=>{
  for(const n of pending)if(!n.isConnected){observer?.unobserve(n);pending.delete(n)}
});
function apply(node,pair,key){
 const art=entry(pair);
 if(!art||node.dataset.illustration===key)return;
 node.classList.add('clear-scene');
 node.dataset.illustration=key;
 node.dataset.sceneSheet=art.sheet;
 node.dataset.sceneIndex=String(art.index);
 node.dataset.storySrc=art.src;
 node.style.setProperty('--scene-x',art.index%2?'100%':'0%');
 node.style.setProperty('--scene-y',art.index>1?'100%':'0%');
 node.removeAttribute('data-atlas');
 if(!observer||/^(page|unit)-/.test(key)||node.closest('.culture-feature'))loadArt(node);
 else {
   node.style.backgroundImage='none';
   pending.add(node);
   observer.observe(node);
 }
}
window.GraysonIllustrations={pages,courses,pillars,units,weekScenes,week:n=>entry(weekScenes[n-1]),entry,apply};
})();
