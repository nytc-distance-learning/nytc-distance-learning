(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const url=new URL('grayson-clouds.mjs?v=drift3',document.currentScript.src).href;
 const sections=new Map();
 const selector='.public-home :is(.kids-hero,.public-film,.learning-explainer,.family-explainer,.public-curriculum)';
 const style=document.createElement('style');
 style.textContent=`
 .public-home :is(.public-film,.learning-explainer,.family-explainer,.public-curriculum){position:relative;isolation:isolate}
 .public-home .public-film{--mist:.48;--hue:0deg}
 .public-home .learning-explainer{--mist:.32;--hue:-32deg}
 .public-home .family-explainer{--mist:.36;--hue:-160deg}
 .public-home .public-curriculum{--mist:.32;--hue:-12deg}
 .public-home :is(.public-film,.learning-explainer,.family-explainer,.public-curriculum)>[data-grayson-fog]{
 opacity:var(--mist)!important;filter:hue-rotate(var(--hue));mask-image:linear-gradient(0deg,transparent,#000 20%,#000 80%,transparent)!important}
 `;
 document.head.append(style);
 let module,loading;
 function update(){
 for(const [el,state] of sections){
 if(!state.visible||document.hidden||motion.matches||navigator.connection?.saveData||!el.isConnected){
 state.stop?.();state.stop=null;continue
 }
 if(!module){loading??=import(url).then(m=>{module=m;update()}).catch(()=>{});return}
 if(!state.stop)state.stop=module.start(el)
 }}
 const io=new IntersectionObserver(entries=>{
 for(const e of entries)if(sections.has(e.target))sections.get(e.target).visible=e.isIntersecting;
 update()
 });
 function scan(){
 for(const [el,state] of sections)if(!el.isConnected){io.unobserve(el);state.stop?.();sections.delete(el)}
 for(const el of document.querySelectorAll(selector))if(!sections.has(el)){sections.set(el,{visible:false});io.observe(el)}
 }
 new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
 motion.addEventListener('change',update);document.addEventListener('visibilitychange',update);scan()
})();
