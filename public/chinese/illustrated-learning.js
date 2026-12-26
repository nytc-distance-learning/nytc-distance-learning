/* Page leads have exclusive scenes. Course thumbnails follow their course identity. */
(()=>{'use strict';let queued=false;
function picture(pair,key,kind){const el=document.createElement('span');el.className=kind;el.setAttribute('aria-hidden','true');GraysonIllustrations.apply(el,pair,key);return el}
function mount(){if(!role||!window.GraysonIllustrations)return;const A=GraysonIllustrations,main=document.querySelector('.shell>main');if(!main)return;
const cultureIds=['papercut','shadowplay','newyearart','kitewind','indigo','tiedye','inkpaint','calligraphy','operamask','knotart','lanternart','clayart','porcelainart'],rawCulture=main.querySelector('#culture-select')?.value,featuredId=/^\d+$/.test(rawCulture||'')?cultureIds[Number(rawCulture)]:rawCulture;
// Remove the old modulo-based filler images; keep teaching controls and their icons.
main.querySelectorAll('.panel-illustration,.work-illustration,.shortcut-illustration,.status-illustration').forEach(n=>n.remove());
main.querySelectorAll('.lms-module,.curriculum-units>.card').forEach((card,i)=>{const isUnit=card.matches('.curriculum-units>.card'),siblings=[...card.parentElement.children].filter(n=>n.matches(isUnit?'.card':'.lms-module')),index=siblings.indexOf(card),pair=A.units[index];if(!pair)return;let art=card.querySelector(':scope > .unit-illustration,:scope > .module-illustration');if(!art){art=picture(pair,'unit-'+(index+1),isUnit?'unit-illustration':'module-illustration');card.prepend(art)}else A.apply(art,pair,'unit-'+(index+1))});
for(const tile of main.querySelectorAll('.home-topic-tile')){const id=tile.dataset.topicCourse,pair=A.courses[id];if(!pair)continue;let art=tile.querySelector('.culture-art,.atlas-art,.clear-scene');if(!art){art=picture(pair,'course-'+id,'culture-art');tile.prepend(art)}else A.apply(art,pair,'course-'+id)}
const feature=main.querySelector('.culture-feature .culture-art');if(feature){const id=featuredId;if(A.courses[id])A.apply(feature,A.courses[id],'course-'+id)}
for(const card of main.querySelectorAll('.proposal-grid>article')){const title=card.querySelector('h2')?.textContent,c=proposalCourses.find(c=>title===c.zh||title===c.en);if(!c||!A.courses[c.id])continue;card.querySelectorAll(':scope>.paper-topic-art,:scope>.topic-illustration,:scope>.culture-art').forEach(n=>{if(n.dataset.illustration!=='course-'+c.id)n.remove()});if(!card.querySelector(':scope>[data-illustration="course-'+c.id+'"]'))card.prepend(picture(A.courses[c.id],'course-'+c.id,'culture-art topic-illustration'))}
if(view==='cooperation'){const card=[...main.querySelectorAll('.proposal-grid>section')].find(n=>n.querySelector('h2')?.textContent===L('合作方向','Cooperation areas'));if(card&&!card.querySelector('.cooperation-illustrated-directions')){const labels=[['海外中文与文化推广','Overseas Chinese & cultural outreach'],['学生交流与国际教育','Student exchange & international education'],['AI教育与智慧教学','AI education & smart teaching'],['SAT原创课程与题库研发','Original SAT curriculum & question-bank development'],['在线教育平台与数字课程','Online education & digital courses'],['幼儿教育与师资培养','Early childhood education & teacher development'],['产学研协作与成果共享','Industry–university–research collaboration']];card.querySelectorAll(':scope>p').forEach(p=>{if(p.textContent.trim().startsWith('•'))p.remove()});const gallery=document.createElement('div');gallery.className='cooperation-illustrated-directions';labels.forEach(([z,en],i)=>{const item=document.createElement('article'),h=document.createElement('h3');h.textContent=L(z,en);item.append(picture(A.pillars[i],'pillar-'+i,'pillar-illustration'),h);gallery.append(item)});card.querySelector('h2').after(gallery)}}
const key=view==='home'?(typeof studioOverview!=='undefined'&&!studioOverview?'studio':role):view,pair=A.pages[key];if(!pair)return;
let banner=main.querySelector('.storybook-children-scene,.illustrated-page-banner');if(!banner){const anchor=main.querySelector('.lms-heading,.headline,.studio-heading')||main.querySelector('h1')?.parentElement;if(!anchor)return;banner=document.createElement('div');banner.className='storybook-children-scene';banner.setAttribute('aria-hidden','true');anchor.after(banner)}
const heading=main.querySelector(':scope > .headline');
if(view!=='home' && heading && banner.previousElementSibling===heading){
 const label=heading.querySelector(':scope > .tag');
 if(label && heading.firstElementChild?.querySelector('h1')) heading.firstElementChild.prepend(label);
 heading.classList.add('chapter-heading');
 heading.append(banner);
}
if(banner.dataset.illustrationPage!==key){banner.replaceChildren(picture(pair,'page-'+key,'page-illustration'));banner.dataset.illustrationPage=key;banner.classList.add('illustrated-page-banner')}
}
function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;mount()})}document.addEventListener('grayson-render',schedule);new MutationObserver(schedule).observe(document.getElementById('app'),{childList:true,subtree:true});schedule();
})();
