'use strict';
// Original classroom motion: short, interruptible feedback; no learning data changes.
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),running=new Set();let lastPage='',lastWord='';
 const allowed=()=>!document.body.classList.contains('has-learning-dialog')&&motionEnabled&&!reduce.matches&&!document.hidden&&!recording;
 function stop(){running.forEach(a=>a.cancel());running.clear();document.querySelectorAll('.classroom-spark').forEach(x=>x.remove())}
 function play(el,frames,options={}){if(!el||!allowed())return;const a=el.animate(frames,{duration:240,easing:'cubic-bezier(.23,1,.32,1)',...options});running.add(a);a.finished.catch(()=>{}).finally(()=>running.delete(a));return a}
 function sparkle(el){if(!allowed())return;const box=el.getBoundingClientRect();for(let i=0;i<7;i++){const dot=document.createElement('span');dot.className='classroom-spark';dot.setAttribute('aria-hidden','true');dot.textContent=i%3?'✦':'●';dot.style.cssText=`left:${box.left+box.width/2}px;top:${box.top+box.height/2}px;color:${['#e4ab31','#4086cb','#d97466','#56a18b'][i%4]}`;document.body.append(dot);const angle=i/7*Math.PI*2;const a=play(dot,[{opacity:0,transform:'translate(-50%,-50%) scale(.9)'},{opacity:1,offset:.18,transform:`translate(calc(-50% + ${Math.cos(angle)*16}px),calc(-50% + ${Math.sin(angle)*16}px)) scale(1)`},{opacity:0,transform:`translate(calc(-50% + ${Math.cos(angle)*43}px),calc(-50% + ${Math.sin(angle)*43}px)) scale(.95)`}],{duration:550});if(a)a.finished.catch(()=>{}).finally(()=>dot.remove());else dot.remove()}}
 function setup(){
  if(!role){lastPage='';lastWord='';return}
  const toolbar=document.querySelector('.lx-tools');
  if(toolbar&&!toolbar.querySelector('[data-classroom-motion]')){const b=document.createElement('button');b.className='classroom-motion-toggle';b.dataset.classroomMotion='';b.type='button';b.setAttribute('aria-pressed',String(motionEnabled));b.textContent=L('动态效果：','Motion: ')+(motionEnabled?L('开','On'):L('关','Off'));b.addEventListener('click',()=>{motionEnabled=!motionEnabled;localStorage.setItem('nytc-motion',motionEnabled?'on':'off');document.documentElement.dataset.motion=motionEnabled?'on':'off';if(!motionEnabled)stop();b.setAttribute('aria-pressed',String(motionEnabled));b.textContent=L('动态效果：','Motion: ')+(motionEnabled?L('开','On'):L('关','Off'))});toolbar.append(b)}
  const key=role+':'+view;
  if(key!==lastPage){stop();lastPage=key;const nodes=[...document.querySelectorAll('main .studio-heading,main .studio-tabs,main .studio-main,main .lms-panel')].slice(0,4);nodes.forEach((el,i)=>play(el,[{opacity:.5,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{delay:i*35}));}
  const word=document.querySelector('.studio-expression h2');if(word&&word.textContent!==lastWord){lastWord=word.textContent;play(word,[{opacity:.45,transform:'translateY(8px) scale(.97)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:260})}
 }
 document.addEventListener('grayson-render',setup);
 document.addEventListener('change',e=>{if(e.target.matches('.u014-in')&&e.target.checked)sparkle(e.target.closest('label').querySelector('.u014-box'))});
 document.addEventListener('click',e=>{const b=e.target.closest('#lx-tools-toggle');if(b?.getAttribute('aria-expanded')==='true')document.querySelectorAll('#lx-learning-tools>div').forEach((el,i)=>play(el,[{opacity:.5,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{delay:i*40}));});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});reduce.addEventListener('change',()=>{if(reduce.matches)stop()});window.addEventListener('pagehide',stop);setup();
})();
