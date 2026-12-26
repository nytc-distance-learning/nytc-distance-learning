/* Compact tools while keeping every existing control and handler available. */
(()=>{'use strict';let queued=false;
function studentPreviewUrl(){
 const base=new URL(document.baseURI);
 const target=base.pathname.includes('/chinese/')?new URL('homepage/test/',base):new URL(location.pathname,location.origin);
 target.search='?demo=student&v=courtyard1';
 return target.href;
}
window.graysonStudentPreview=studentPreviewUrl;
function freeEntry(){
 const links=document.querySelector('.public-home .public-links');if(!links)return;
 let a=links.querySelector('.public-demo-tab');if(!a){a=document.createElement('a');a.className='public-demo-tab';const enter=links.querySelector('.public-enter');enter?links.insertBefore(a,enter):links.append(a)}
 a.href=studentPreviewUrl();
 const form=document.getElementById('loginform');
 if(form && !form.querySelector('.preview-fallback')){
  const direct=document.createElement('a');
  direct.className='preview-fallback';direct.href=a.href;
  direct.textContent=L('免代码直接进入','Enter without a code');
  form.append(direct);
 }
 const text=typeof L==='function'?L('免代码体验','Try without a code'):'Try without a code';if(a.textContent!==text)a.textContent=text;
}
function mount(){
 freeEntry();
 const main=document.querySelector('.shell>main');
 if(!main)return;
 const toolbar=main.querySelector('.lx-tools');if(!toolbar)return;
 let details=toolbar.closest('.learning-tools-disclosure');
 if(!details){
  details=document.createElement('details');details.className='learning-tools-disclosure';
  const summary=document.createElement('summary');details.append(summary);
  toolbar.before(details);details.append(toolbar);
  toolbar.addEventListener('focusin',()=>{details.open=true});
 }
 const shortcuts=main.querySelector('.ux.u076');if(shortcuts&&!details.contains(shortcuts))details.append(shortcuts);
 const text=typeof L==='function'?L('搜索与学习工具','Search & learning tools'):'Search & learning tools';
 const summary=details.querySelector('summary');if(summary.textContent!==text)summary.textContent=text;
}
function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;mount()})}
document.addEventListener('keydown',e=>{if(!(e.metaKey||e.ctrlKey)||e.key.toLowerCase()!=='k'||e.altKey||e.shiftKey)return;const active=document.activeElement;if(active?.matches('textarea,input,[contenteditable=true]'))return;const details=document.querySelector('.learning-tools-disclosure');if(details&&!details.open){details.open=true;details.querySelector('#lx-search-slot input')?.focus({preventScroll:true})}},true);
document.addEventListener('grayson-render',schedule);
const app=document.getElementById('app');if(app)new MutationObserver(schedule).observe(app,{childList:true,subtree:true});schedule();
})();
