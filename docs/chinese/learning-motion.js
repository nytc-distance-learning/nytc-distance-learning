/* Runs locally. No motion service, API, tracking or network dependency. */
(()=>{'use strict';if(!('IntersectionObserver' in window)||!Element.prototype.animate)return;const reduce=matchMedia('(prefers-reduced-motion:reduce)'),active=new Set(),seen=new WeakSet();let queued=false;
const enabled=()=>document.documentElement.dataset.motion!=='off'&&!reduce.matches&&!document.hidden&&!document.body.classList.contains('has-learning-dialog')&&!document.querySelector('dialog[open]');
function stop(){active.forEach(a=>a.cancel());active.clear()}
function reveal(node){if(!enabled()||!node.isConnected||node.getBoundingClientRect().height===0)return;const a=node.animate([{opacity:.78},{opacity:1}],{duration:180,easing:'cubic-bezier(.16,1,.3,1)'});active.add(a);a.finished.then(()=>active.delete(a)).catch(()=>active.delete(a))}
const observer=new IntersectionObserver(items=>{const ready=items.filter(i=>i.isIntersecting).map(i=>i.target);ready.forEach(n=>observer.unobserve(n));ready.slice(0,4).forEach(reveal)},{threshold:.15});
function sync(){if(!enabled())stop();document.querySelectorAll('.clear-scene').forEach(n=>{if(seen.has(n))return;seen.add(n);observer.observe(n)})}
function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync()})}
document.addEventListener('grayson-render',schedule);reduce.addEventListener('change',sync);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
new MutationObserver(schedule).observe(document.getElementById('app'),{childList:true,subtree:true});new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});window.addEventListener('pagehide',()=>{stop();observer.disconnect()});schedule();
})();