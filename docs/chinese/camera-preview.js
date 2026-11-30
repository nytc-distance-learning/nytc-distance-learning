'use strict';
// Camera-only preview with cancellable startup and visible, actionable failures.
(function(root){
 let promptTimer=null;
 let request=0,stream=null,video=null,button=null,status=null,onStop=null;
 const tell=(zh,en)=>{if(status)status.textContent=document.documentElement.lang==='zh-CN'?zh:en};
 function release(){clearTimeout(promptTimer);promptTimer=null;if(onStop){onStop();onStop=null}if(stream){stream.getTracks().forEach(track=>track.stop());stream=null}if(video){video.pause();video.srcObject=null;video.style.display='';video.hidden=true}if(button)button.disabled=false}
 function stop(){request++;release();tell('摄像头已关闭。','Camera stopped.')}
 async function start(options){
  const attempt=++request;release();video=options.video;button=options.button;status=options.status;onStop=options.onStop;
  if(!video)return;
  video.style.display='';video.hidden=true;
  if(!root.isSecureContext){tell('请用 HTTPS 网站地址或 localhost 打开摄像头预览。','Use the HTTPS website or localhost for camera access.');return}
  if(!root.navigator.mediaDevices?.getUserMedia){tell('当前浏览器未提供摄像头接口。请在 Chrome、Edge 或 Safari 中打开网站。','This browser does not expose camera access. Open the website in Chrome, Edge or Safari.');return}
  if(button)button.disabled=true;
  tell('请在浏览器提示中允许摄像头。此次不申请麦克风权限；可点击“关闭预览”取消。','Allow the camera in the browser prompt. No microphone access is requested. Stop preview to cancel.');
  try{
   promptTimer=setTimeout(()=>{if(attempt===request)tell('浏览器尚未返回摄像头权限结果。请检查地址栏摄像头权限；若在内置浏览器中，请改用 Chrome、Edge 或 Safari 打开本站。','The camera prompt has not returned. Check site camera permission; in an embedded browser, open this site in Chrome, Edge or Safari.')},12000);
   const incoming=await root.navigator.mediaDevices.getUserMedia({video:true,audio:false});
   clearTimeout(promptTimer);promptTimer=null;
   if(attempt!==request||!video.isConnected){incoming.getTracks().forEach(track=>track.stop());return}
   stream=incoming;const target=video;target.muted=true;target.playsInline=true;target.srcObject=incoming;target.style.display='';target.hidden=false;
   await target.play();
   if(attempt!==request)return;
   if(button)button.disabled=false;
   tell('摄像头已开启：画面仅在本机预览。','Camera started: preview stays on this device.');
   for(const track of incoming.getVideoTracks())track.addEventListener('ended',()=>{if(attempt===request){request++;release();tell('摄像头连接已中断。请重新连接设备并重试。','Camera disconnected. Reconnect it and retry.')}},{once:true});
   if(options.onReady)Promise.resolve(options.onReady()).catch(()=>{target.style.display='';tell('摄像头已开启，滤镜不可用，显示原始画面。','Camera started; filter unavailable, showing original video.')});
  }catch(error){
   if(attempt!==request)return;
   release();
   const messages={
    NotAllowedError:['摄像头权限被拒绝。请在地址栏的网站权限中允许摄像头；同时检查系统隐私设置是否允许当前浏览器使用摄像头。','Camera permission denied. Allow it in site permissions and in your system privacy settings for this browser.'],
    NotFoundError:['没有检测到摄像头。请连接或启用摄像头，再重试。','No camera found. Connect or enable a camera and retry.'],
    NotReadableError:['摄像头无法读取。请关闭可能占用摄像头的 Zoom、Teams、其他网页或设备预览，再重试。','Camera cannot be read. Close Zoom, Teams, other camera tabs or previews and retry.'],
    OverconstrainedError:['设备不支持请求的摄像头设置。请换一个浏览器或摄像头后重试。','Camera settings are unsupported. Try another browser or camera.'],
    SecurityError:['浏览器或系统策略禁止摄像头。请在外部浏览器中打开并检查权限。','Camera access is blocked by browser or system policy. Open in an external browser and check permissions.'],
    AbortError:['摄像头启动被中断，请重试。','Camera startup was interrupted. Please retry.']
   };
   const message=messages[error?.name]||['摄像头未能启动。请在 Chrome、Edge 或 Safari 中打开，检查设备与权限后重试。','Camera could not start. Open in Chrome, Edge or Safari, check devices and permissions, then retry.'];tell(...message);
  }
 }
 root.GraysonCamera={start,stop};
})(window);
