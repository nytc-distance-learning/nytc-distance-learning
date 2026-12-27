(()=>{
 function renameEagle(){document.querySelectorAll('.compact-eagle-logo').forEach(img=>{const span=img.parentElement.querySelector('span');if(span)span.innerHTML='Eagle Foundation Academy'});document.querySelectorAll('.joint-brand-eagle').forEach(a=>{a.title='Eagle Foundation Academy';a.setAttribute('aria-label','Eagle Foundation Academy')})}
 const eagle='https://img1.wsimg.com/isteam/ip/abc5ac31-c089-426a-9389-a82604f17e37/new%20logo%20august-0005.JPG/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:400,cg:true';
 function chrome(){
  document.querySelectorAll('footer.public-footer,footer.class-partner-footer').forEach(footer=>{
   if(footer.dataset.compactFooter)return;
   footer.dataset.compactFooter='true'; const credits=footer.querySelector('.companion-credits'); footer.replaceChildren();
   const nav=document.createElement('nav'); nav.className='compact-footer-brands'; nav.setAttribute('aria-label',L('机构与合作单位','Foundation and partners'));
   nav.innerHTML='<a href="https://gcyf.info/" target="_blank" rel="noopener noreferrer"><img src="logo.jpg" alt="" width="30" height="30"><span>格行文化教育基金会<small>Grayson Culture &amp; Youth Foundation</small></span></a><span class="compact-footer-x" aria-hidden="true">×</span><a href="https://www.jxnu.edu.cn/" target="_blank" rel="noopener noreferrer"><img class="compact-university-logo" src="jxnu-logo.svg" alt="" width="96" height="22"><span>江西师范大学<small>Jiangxi Normal University</small></span></a><span class="compact-footer-x" aria-hidden="true">×</span><a href="https://eagleacademybk.org/history-of-eagle" target="_blank" rel="noopener noreferrer"><img class="compact-eagle-logo" src="'+eagle+'" alt="Eagle Academy logo" width="30" height="30"><span>Eagle Academy<small>Ocean Hill · educational reference</small></span></a>';
   footer.append(nav); if(credits)footer.append(credits);
  });
 }
 document.addEventListener('grayson-render',()=>{chrome();renameEagle()}); chrome(); renameEagle();
})();
