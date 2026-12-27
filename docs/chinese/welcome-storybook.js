/* Illustrated welcome surface only; the authenticated classroom keeps its artwork. */
(()=>{'use strict';
function art(i){
 const {src,x,y}=GraysonIllustrations.entry(GraysonIllustrations.welcome[i]);
 return '<span class="welcome-story-art" aria-hidden="true" style="background-image:url('+src+');background-size:309% auto!important;--story-x:'+x+';--story-y:'+y+'"></span>';
}
function mount(){if(role)return;const root=document.querySelector('.public-home');if(!root)return;root.classList.add('welcome-storybook');const scene=root.querySelector('.kids-zoom-scene');if(scene&&!scene.querySelector('.welcome-storybook-hero'))scene.innerHTML=welcomeChildren();const status=root.querySelector('#buddy-world-status');if(status&&/说话动作|Characters respond/.test(status.textContent))status.textContent=L('点选主题，先听一句，再试着跟读。','Choose a topic, listen, then try saying it yourself.');
root.querySelectorAll('.learning-steps>li').forEach((li,i)=>{if(!li.querySelector('.welcome-story-art'))li.insertAdjacentHTML('afterbegin',art(i))});root.querySelectorAll('.family-explainer article').forEach((card,i)=>{if(!card.querySelector('.welcome-story-art'))card.insertAdjacentHTML('afterbegin',art(i+3))});}
let queued=false;function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;mount()})}document.addEventListener('grayson-render',schedule);const app=document.getElementById('app');if(app)new MutationObserver(schedule).observe(app,{childList:true,subtree:true});if(!role)render();else schedule();
})();
