'use strict';
// Grayson: one focal task, optional topic selection and secondary learning records.
const ulmPreviousPractice=practiceStudio;
practiceStudio=function(){
 const t=document.createElement('template');t.innerHTML=ulmPreviousPractice();const root=t.content.querySelector('.studio');root.classList.add('ulm-focus');
 const progress=root.querySelector('.studio-progress'),support=document.createElement('details');support.className='ulm-support';const st=studioState(),count=Object.keys(st.words).length;support.innerHTML=`<summary><span>${I('chart')}<b>${L('练习记录与学习建议','Practice record & learning tips')}</b></span><span>${count} / ${studioWords.length} ${L('词卡','word cards')}<i aria-hidden="true"></i></span></summary>`;progress.replaceWith(support);support.append(progress);
 const example=root.querySelector('.studio-example');if(example){const detail=document.createElement('details');detail.className='ulm-example';detail.innerHTML=`<summary>${L('看看例句与用法','Explore an example')}<i aria-hidden="true"></i></summary>`;example.replaceWith(detail);detail.append(example)}
 root.querySelector('.studio-heading>div>span').textContent=L('一次专注一个任务。听清、练习，再表达。','One task at a time. Listen, practise, then express.');
 return t.innerHTML;
};
render();
function ulmSyncMotion(){document.documentElement.dataset.ulmPaused=String(document.hidden||!motionEnabled||(typeof companionPaused!=='undefined'&&companionPaused))}
document.addEventListener('grayson-render',ulmSyncMotion);document.addEventListener('visibilitychange',ulmSyncMotion);document.addEventListener('click',e=>{if(e.target.closest('[data-buddy="motion"]'))ulmSyncMotion()});ulmSyncMotion();
