/* Original, dependency-free motion inspired by the documented reference study.
   Controls remain usable without this file; no media, telemetry or remote assets. */
(()=>{'use strict';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
 const seen=new WeakSet(),bound=new WeakSet(),active=new Set(),tilts=new Set(),shadows=new Map();
 let queued=false;
 const allowed=()=>!reduce.matches&&document.documentElement.dataset.motion!=='off'&&!document.hidden&&!document.body.classList.contains('has-learning-dialog')&&(typeof recording==='undefined'||!recording);
 function clearTilt(node){node.style.removeProperty('transform');node.style.removeProperty('will-change');delete node.dataset.depthActive;tilts.delete(node)}
 function stop(){active.forEach(a=>a.cancel());active.clear();tilts.forEach(clearTilt)}
 function reveal(node){
  if(!node.isConnected||!allowed())return;
  const animation=node.animate([{opacity:.8,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'cubic-bezier(.16,1,.3,1)'});
  active.add(animation);animation.finished.catch(()=>{}).finally(()=>active.delete(animation));
 }
 const visibility='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){visibility.unobserve(e.target);reveal(e.target)}
 },{threshold:.08}):null;
 function bindDepth(node){
  if(bound.has(node))return;bound.add(node);node.dataset.depthReady='true';let box=null,frame=0,last=null;
  node.addEventListener('pointerenter',e=>{if(e.pointerType==='touch'||!fine.matches||!allowed())return;box=node.getBoundingClientRect()},{passive:true});
  node.addEventListener('pointermove',e=>{
   if(!box||e.pointerType==='touch'||!fine.matches||!allowed())return;
   last={x:Math.max(-.5,Math.min(.5,(e.clientX-box.left)/box.width-.5)),y:Math.max(-.5,Math.min(.5,(e.clientY-box.top)/box.height-.5))};
   if(frame)return;frame=requestAnimationFrame(()=>{frame=0;if(!allowed()||!node.isConnected)return;node.style.willChange='transform';node.style.setProperty('transform','perspective(1000px) rotateX('+(-last.y*3)+'deg) rotateY('+(last.x*3)+'deg) translate3d('+(last.x*4)+'px,'+(last.y*4)+'px,0)','important');node.dataset.depthActive='true';tilts.add(node)});
  },{passive:true});
  const reset=()=>{box=null;cancelAnimationFrame(frame);frame=0;clearTilt(node)};
  node.addEventListener('pointerleave',reset,{passive:true});node.addEventListener('pointercancel',reset,{passive:true});
 }
 function scan(root){
  root.querySelectorAll('.home-topic-tile,.learning-steps>li,.family-explainer article,.lms-module,.learning-journey>.journey-step').forEach(n=>{
   if(seen.has(n))return;seen.add(n);if(visibility)visibility.observe(n)
  });
  root.querySelectorAll('.welcome-storybook-hero,.clear-scene,.scene-artwork').forEach(bindDepth);
 }
 function mount(){
  for(const [host,o]of shadows)if(!host.isConnected){o.disconnect();shadows.delete(host)}
  for(const n of tilts)if(!n.isConnected)clearTilt(n);
  scan(document);
  document.querySelectorAll('#shadcn-dashboard').forEach(host=>{
   if(!host.shadowRoot)return;scan(host.shadowRoot);
   if(!shadows.has(host)){const o=new MutationObserver(schedule);o.observe(host.shadowRoot,{childList:true,subtree:true});shadows.set(host,o)}
  });
 }
 function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;mount()})}
 const app=document.getElementById('app');if(app)new MutationObserver(schedule).observe(app,{childList:true,subtree:true});
 new MutationObserver(()=>{if(!allowed())stop()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});
 new MutationObserver(()=>{if(!allowed())stop()}).observe(document.body,{attributes:true,attributeFilter:['class']});
 reduce.addEventListener('change',()=>{if(reduce.matches)stop()});fine.addEventListener('change',()=>{if(!fine.matches)stop()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});document.addEventListener('grayson-render',schedule);window.addEventListener('pagehide',()=>{stop();visibility?.disconnect();shadows.forEach(o=>o.disconnect())});schedule();
})();