/* Original editorial illustrations: decorative, no learner information. */
(()=>{'use strict';const pageArt={home:0,modules:8,assignments:13,work:19,cooperation:16,schedule:17,portfolio:21,progress:22,gradebook:23,announcements:24,messages:25,library:26,syllabus:27,files:28,learninglab:29,capstone:30,manage:31,settings:12,inbox:11,quizzes:14,features:15,enrichment:20,studio:9,guide:10};
const topicArt={festival:0,story:1,ai:2,sat:3,early:4,exchange:5,garden:6,characters:7,moon:8,dragonboat:9,market:10,recycle:11};
function picture(index,kind=''){const local=index%16;const el=document.createElement('span');el.className='atlas-art '+kind;el.setAttribute('aria-hidden','true');el.dataset.atlas=String(Math.floor(index/16));el.style.setProperty('--art-x',((local%4)*100/3)+'%');el.style.setProperty('--art-y',(Math.floor(local/4)*100/3)+'%');return el}
function add(target,index,kind){if(!target||target.querySelector(':scope > .'+kind))return;target.prepend(picture(index,kind))}
function mount(){if(!role)return;const main=document.querySelector('.shell>main');if(!main)return;
main.querySelectorAll('.lms-module').forEach((card,i)=>add(card,i%8,'module-illustration'));
main.querySelectorAll('.curriculum-units>.card').forEach((card,i)=>add(card,i%8,'unit-illustration'));
main.querySelectorAll('.lms-shortcuts>button').forEach((card,i)=>add(card,8+i%4,'shortcut-illustration'));
main.querySelectorAll('.lms-metrics>div').forEach((card,i)=>add(card,12+i%4,'status-illustration'));
main.querySelectorAll('.lms-panel').forEach((card,i)=>{if(card.querySelector('.lms-module-grid')||card.closest('.lms-original'))return;add(card,[19,22,25,28][i%4],'panel-illustration')});
main.querySelectorAll('.lms-work-row').forEach((card,i)=>add(card,9+i%7,'work-illustration'));
for(const card of main.querySelectorAll('.proposal-grid>article')){const title=card.querySelector('h2')?.textContent,c=proposalCourses.find(c=>title===c.zh||title===c.en);if(!c||!(c.id in topicArt))continue;if(card.querySelector('.topic-illustration'))continue;card.querySelector('.paper-topic-art')?.remove();card.prepend(picture(32+topicArt[c.id],'topic-illustration'));}
const key=view==='home'&&typeof studioOverview!=='undefined'&&!studioOverview?'studio':view;
const index=pageArt[key];if(index===undefined)return;const old=main.querySelector('.storybook-children-scene');if(old){if(!old.querySelector('.page-illustration')){old.replaceChildren(picture(index,'page-illustration'));old.classList.add('illustrated-page-banner')}}else if(!main.querySelector('.illustrated-page-banner')){const anchor=main.querySelector('.lms-heading,.headline')||main.querySelector('h1')?.parentElement;if(anchor){const section=document.createElement('div');section.className='storybook-children-scene illustrated-page-banner';section.dataset.scene=key;section.setAttribute('aria-hidden','true');section.append(picture(index,'page-illustration'));anchor.after(section)}}}
let queued=false;function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;mount()})}document.addEventListener('grayson-render',schedule);const app=document.getElementById('app');if(app)new MutationObserver(schedule).observe(app,{childList:true,subtree:true});schedule();
})();
