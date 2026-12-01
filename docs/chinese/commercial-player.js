"use strict";
document.addEventListener('click',event=>{if(!event.target.closest('.public-film-play'))return;const video=document.querySelector('.public-film-player');if(!video)return;video.muted=false;video.volume=1;video.play().catch(()=>{if(typeof toast==='function')toast(typeof L==='function'?L('请点击视频播放按钮开启声音。','Please press play in the video controls.'):'Please press play.');});video.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});});

function setupCommercialAutoplay(){const video=document.querySelector('.public-film-player');if(!video)return;video.muted=true;video.defaultMuted=true;video.loop=true;if(matchMedia('(prefers-reduced-motion: reduce)').matches){video.autoplay=false;video.pause();return;}video.autoplay=true;video.play().catch(()=>{});}
document.addEventListener('grayson-render',setupCommercialAutoplay);setupCommercialAutoplay();
