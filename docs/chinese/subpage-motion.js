/* Shared motion enhancement. No learner data, layout or teaching state is changed. */
(()=>{'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover: hover) and (pointer: fine)'),active=new Set(),seen=new WeakSet(),entered=new Set();let input='pointer',queued=false,lastMain=null,lastKey='';
const permitted=()=>!!role&&motionEnabled&&!reduce.matches&&!document.hidden&&!recording&&!document.body.classList.contains('has-learning-dialog')&&!document.querySelector('dialog[open]');
function stop(){for(const a of active)a.cancel();active.clear()}
function play(el,frames,duration=200,delay=0){if(!el||!el.isConnected||el.closest('.culture-paused')||!permitted()||input==='keyboard'||!el.animate)return;const existing=el.getAnimations().filter(a=>active.has(a));existing.forEach(a=>a.cancel());const a=el.animate(frames,{duration,delay,easing:'cubic-bezier(0.23, 1, 0.32, 1)'});active.add(a);a.finished.catch(()=>{}).finally(()=>active.delete(a));}
function sync(){const enabled=permitted();document.body.classList.toggle('subpage-motion-active',enabled);document.body.classList.toggle('subpage-pointer-input',input==='pointer');if(!enabled)stop();if(!role)return;
const main=document.querySelector('.shell>main');if(!main)return;main.dataset.motionView=view;
main.querySelectorAll('.atlas-art,.culture-art,img.culture-age-hero').forEach(el=>{if(seen.has(el))return;seen.add(el);const host=el.closest('button,article,.lms-panel,.illustrated-page-banner')||el.parentElement;host.addEventListener('pointerdown',()=>{if(fine.matches)return;play(el,[{transform:'scale(1)'},{transform:'scale(.985)',offset:.4},{transform:'scale(1)'}],160)},{passive:true});host.addEventListener('pointerenter',()=>{if(!fine.matches)return;play(el,[{transform:'translateY(0) rotate(0deg)'},{transform:'translateY(-2px) rotate(.6deg)',offset:.45},{transform:'translateY(0) rotate(0deg)'}],240)});});
const key=role+':'+view+':'+(typeof studioOverview==='undefined'?'':studioOverview);if(main===lastMain&&key===lastKey)return;stop();lastMain=main;lastKey=key;if(entered.has(key)||!enabled||input==='keyboard')return;entered.add(key);
const heading=main.querySelector('.headline,.lms-heading')||main.querySelector('h1')?.parentElement;if(heading&&heading!==main)play(heading,[{opacity:.7,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],160);
const cards=[...main.querySelectorAll('.card,.lms-work-row')].filter(el=>el.getBoundingClientRect().width>0&&!el.parentElement.closest('.card')&&!el.closest('.lms-original')).slice(0,4);cards.forEach((el,i)=>play(el,[{opacity:.65,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],200,i*22));
const art=main.querySelector('.page-illustration');if(art)play(art,[{opacity:.8,transform:'translateY(3px) scale(.98)'},{opacity:1,transform:'translateY(0) scale(1)'}],240);
}
function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync()})}
document.addEventListener('keydown',e=>{if(['Shift','Control','Alt','Meta'].includes(e.key))return;input='keyboard';document.body.classList.remove('subpage-pointer-input');stop()},true);
document.addEventListener('pointerdown',()=>{input='pointer';schedule()},true);
document.addEventListener('pointermove',()=>{if(input!=='pointer'){input='pointer';document.body.classList.add('subpage-pointer-input')}},{passive:true});
document.addEventListener('toggle',e=>{const detail=e.target;if(!(detail instanceof HTMLDetailsElement)||!detail.open||!detail.closest('.shell>main'))return;[...detail.children].filter(x=>x.tagName!=='SUMMARY').slice(0,2).forEach(el=>play(el,[{opacity:.65,transform:'translateY(-2px)'},{opacity:1,transform:'translateY(0)'}],160))},true);
document.addEventListener('grayson-render',schedule);document.addEventListener('visibilitychange',schedule);reduce.addEventListener('change',schedule);window.addEventListener('pagehide',stop);
new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['class']});const app=document.getElementById('app');if(app)new MutationObserver(schedule).observe(app,{childList:true,subtree:true});schedule();
})();
