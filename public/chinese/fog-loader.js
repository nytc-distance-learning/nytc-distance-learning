(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const url=new URL('grayson-clouds.mjs?v=drift3',document.currentScript.src).href;
 let hero,visible=false,stop,mod,loading;
 function update(){
 if(!hero||!visible||document.hidden||motion.matches||navigator.connection?.saveData){
 stop?.();stop=null;return
 }
 if(!mod){loading??=import(url).then(m=>{mod=m;update()}).catch(()=>{});return}
 if(!stop)stop=mod.start(hero)
 }
 const io=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.target===hero){visible=entry.isIntersecting;update()}});
 function scan(){
 const next=document.querySelector('.public-home .kids-hero');
 if(next===hero)return;
 io.disconnect();visible=false;update();hero=next;if(hero)io.observe(hero)
 }
 new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
 motion.addEventListener('change',update);document.addEventListener('visibilitychange',update);scan()
})();
