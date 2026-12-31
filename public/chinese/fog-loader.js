(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const url=new URL('grayson-clouds.mjs?v=drift3',document.currentScript.src).href;
 const sections=new Map();
 const selector='.public-home :is(.kids-hero,.public-film,.learning-explainer,.family-explainer,.public-curriculum)';
 const clouds=[
 ['M4 87Q35 85 47 61C56 42 75 42 83 50C78 5 141 -7 154 34C182 17 209 42 198 64Q226 69 256 48Q230 95 163 91Z','M32 80Q51 78 60 60C74 43 94 69 75 70M90 57C87 9 152 9 146 49C141 78 102 63 110 43Q119 31 130 43M157 54C188 25 207 90 164 75Q208 85 232 70'],
 ['M4 37C32 54 41 42 61 25C79 9 99 18 107 29C133 -4 180 16 175 48C199 36 206 61 228 54L257 41Q234 82 183 77C153 106 104 93 92 68Q45 80 4 37Z','M27 53C57 65 63 27 84 29C106 30 103 57 86 52M104 54C120 4 180 34 156 63C141 79 118 64 129 51Q136 45 142 52M112 67Q136 94 174 66Q212 72 232 60'],
 ['M3 89Q48 84 61 57Q73 39 96 47C91 16 125 4 143 27C178 -7 208 26 197 48C233 28 258 64 228 81Q211 92 158 83L60 88Q100 80 110 68Q74 95 3 89Z','M37 81Q67 73 76 58Q88 51 96 61M108 49Q119 34 130 48C146 1 207 28 176 56Q159 67 155 49Q154 40 165 40M123 66Q152 83 201 60C234 45 240 81 211 74']
 ];
 const colors=[['#1349ab','#008ba7','#46e4dc'],['#006778','#10b695','#ffdc78'],['#bd450e','#ff9825','#ffdc71'],['#12509c','#289fed','#9ce6ff']];
 function pattern(k){
 const [a,b,c]=colors[k], [body,spiral]=clouds[k%3];
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 100"><defs><linearGradient id="g" x2="1" y2=".4"><stop stop-color="${a}"/><stop offset=".54" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><g stroke-linecap="round" stroke-linejoin="round"><path d="${body}" fill="url(#g)" stroke="#fff3ce" stroke-width="3"/><path d="${spiral}" fill="none" stroke="#fff7dc" stroke-width="3.3"/></g></svg>`;
 return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")'
 }
 const art=colors.map((_,i)=>pattern(i));
 function decorate(el){
 const layer=document.createElement('div');
 layer.className='yun-stream';layer.setAttribute('aria-hidden','true');
 const k=['kids-hero','public-film','learning-explainer','family-explainer','public-curriculum'].findIndex(s=>el.classList.contains(s));
 for(let j=0;j<2;j++){
 const band=document.createElement('div');band.className='yun-band';
 band.style.cssText=j?'bottom:0;left:-25%;':'top:0;left:-25%;';
 for(let i=0;i<8;i++){
 const cloud=document.createElement('i');
 cloud.style.backgroundImage=art[(i+k+j*2)%4];
 cloud.style.animationDelay=-(i%4*1.7+j)+'s';
 cloud.style.width=[16,11,13,10][(i+j)%4]+'%';
 band.append(cloud)
 }
 layer.append(band)
 }
 el.append(layer);
 return layer
 }
 let frame=0;
 function scrollClouds(){
 if(frame)return;
 frame=requestAnimationFrame(()=>{
 frame=0;
 for(const [el,s] of sections)if(s.layer){
 const offset=(el.getBoundingClientRect().top-innerHeight/2)*.17;
 s.layer.style.setProperty('--roll',Math.max(-innerWidth*.19,Math.min(innerWidth*.19,offset))+'px')
 }
 })
 }
 addEventListener('scroll',scrollClouds,{passive:true});
 const style=document.createElement('style');
 style.textContent=`
 .public-home :is(.public-film,.learning-explainer,.family-explainer,.public-curriculum){position:relative;isolation:isolate}
 .public-home .public-film{--mist:.74;--hue:0deg}
 .public-home .learning-explainer{--mist:.51;--hue:-32deg}
 .public-home .family-explainer{--mist:.52;--hue:-160deg}
 .public-home .public-curriculum{--mist:.51;--hue:-12deg}
 .public-home :is(.public-film,.learning-explainer,.family-explainer,.public-curriculum)>[data-grayson-fog]{
 opacity:var(--mist)!important;filter:hue-rotate(var(--hue));mask-image:linear-gradient(0deg,transparent,#000 20%,#000 80%,transparent)!important}
 `;
 style.textContent+=`
 .public-home [data-grayson-fog]{filter:hue-rotate(var(--hue,0deg)) saturate(1.45) contrast(1.08)!important}
 .yun-stream{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:-1;mask-image:linear-gradient(90deg,#000 3%,#0003 24%,#0002 64%,#000 96%)}
 .yun-band{display:flex;position:absolute;align-items:center;justify-content:space-around;width:300%;height:clamp(74px,10vw,145px);translate:var(--roll) 0;animation:skyRoll 19s linear infinite}
 .yun-band:last-child{animation:skyRoll 25s linear infinite reverse;translate:calc(-1 * var(--roll)) 0}
 .yun-band i{display:block;flex-shrink:0;background:center/contain no-repeat;aspect-ratio:2.6;max-height:100%;animation:skyLift 5s ease-in-out infinite alternate;opacity:.87}
 @keyframes skyRoll{to{transform:translateX(-50%)}}
 @keyframes skyLift{from{transform:translateY(-12%) rotate(-5deg)}to{transform:translateY(15%) rotate(6deg)}}
 @media(max-width:700px){.yun-stream{mask-image:linear-gradient(90deg,#000b,#0002 24%,#0002 76%,#000b)}.yun-band{width:400%;animation-duration:17s}}
 `;
 style.textContent+=`
 html body .public-home.public-home.public-home.public-home.public-home{background-color:#eff6ff!important}
 .public-home>.pattern-lesson{position:relative;isolation:isolate;background:linear-gradient(#eff6ff,white 32%,white 68%,#eff6ff)!important}
 .public-home>.kids-hero{--start-sky:white} html body .public-home.public-home.public-home>.kids-hero::after{opacity:0!important}

 html body .public-home.public-home.public-home.public-home>.learning-explainer{background-color:#eff6ff!important}
 .public-home>.learning-explainer>:is([data-grayson-fog],.yun-stream){mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent),linear-gradient(90deg,#000,#0004 32%,#0004 70%,#000)!important;mask-composite:intersect}
 .public-home .sky-blend{
 position:absolute;inset:0;pointer-events:none;z-index:-1;display:block;
 --a:var(--start-sky,#eff6ff);--b:var(--end-sky,#eff6ff);
 background:linear-gradient(to bottom,var(--a),color-mix(in srgb,var(--a) 84%,transparent) 24%,color-mix(in srgb,var(--a) 28%,transparent) 64%,transparent) top/100% min(29%,148px) no-repeat,
 linear-gradient(to top,var(--b),color-mix(in srgb,var(--b) 84%,transparent) 24%,color-mix(in srgb,var(--b) 28%,transparent) 64%,transparent) bottom/100% min(29%,148px) no-repeat}
 .public-home .yun-band:first-child{top:clamp(30px,4vw,62px)!important}
 .public-home .yun-band:last-child{bottom:clamp(30px,4vw,62px)!important}

 `;
 document.head.append(style);
 let module,loading;
 function update(){
 for(const [el,state] of sections){
 if(!state.visible||document.hidden||motion.matches||navigator.connection?.saveData||!el.isConnected){
 state.stop?.();state.stop=null;continue
 }
 if(!module){loading??=import(url).then(m=>{module=m;update()}).catch(()=>{});return}
 if(!state.stop){
 const stopFog=module.start(el);
 state.layer=decorate(el);el.append(state.blend);scrollClouds();
 state.stop=()=>{state.layer.remove();state.layer=null;stopFog()}
 }
 }}
 const io=new IntersectionObserver(entries=>{
 for(const e of entries)if(sections.has(e.target))sections.get(e.target).visible=e.isIntersecting;
 update()
 });
 function scan(){
 for(const [el,state] of sections)if(!el.isConnected){io.unobserve(el);state.stop?.();sections.delete(el)}
 for(const el of document.querySelectorAll(selector))if(!sections.has(el)){const blend=document.createElement("div");blend.className="sky-blend";blend.setAttribute("aria-hidden","true");el.append(blend);sections.set(el,{visible:false,blend});io.observe(el)}
 }
 new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
 motion.addEventListener('change',update);document.addEventListener('visibilitychange',update);scan()
})();
