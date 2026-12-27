'use strict';
// Jitsi connection and same-origin Emoji Mart / glfx dependencies.
let graysonActiveRoom=null,graysonMeeting=null,graysonMeetingJoined=false,graysonEmojiData=null,graysonFx=null,graysonFxTexture=null,graysonFxFrame=0;
const graysonClassroomHost='meet.jit.si';
function graysonLoadScript(path){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=path;s.onload=resolve;s.onerror=()=>reject(Error('Script unavailable'));document.head.append(s)})}
let graysonEmojiLibrary=null;
async function graysonPicker(target,reaction=false){
 try{
  graysonEmojiLibrary??=graysonLoadScript('vendor/emoji-mart.js').catch(e=>{graysonEmojiLibrary=null;throw e});
  await graysonEmojiLibrary;
  graysonEmojiData??=fetch('vendor/emoji-data.json').then(r=>{if(!r.ok)throw Error('Data unavailable');return r.json()}).catch(e=>{graysonEmojiData=null;throw e});
  const emojiData=await graysonEmojiData;const translations=lang==='zh'?await fetch('vendor/emoji-zh.json').then(r=>r.json()):{};
  const dialog=document.createElement('dialog');dialog.className='emoji-dialog';dialog.setAttribute('aria-label',L('选择表情','Choose an emoji'));
  const close=document.createElement('button');close.type='button';close.className='btn secondary';close.textContent=L('关闭','Close');close.onclick=()=>dialog.close();dialog.append(close);
  const picker=new EmojiMart.Picker({data:emojiData,set:'native',theme:'light',locale:lang==='zh'?'zh':'en',i18n:translations,categories:['people','nature','foods','activity','objects','symbols','places'],perLine:7,previewPosition:'none',maxFrequentRows:0,onEmojiSelect:emoji=>{
   if(reaction){
    if(graysonMeeting&&graysonMeetingJoined){graysonMeeting.executeCommand('sendChatMessage',emoji.native);graysonMeetingStatus(L('表情已交给课堂聊天。','Emoji handed to classroom chat.'))}
    else toast(L('请先加入会议，再发送课堂表情。','Join the meeting before sending a classroom emoji.'));
   }else if(target?.isConnected){
    const start=target.selectionStart??target.value.length,end=target.selectionEnd??start;
    if(target.maxLength>0&&target.value.length-(end-start)+emoji.native.length>target.maxLength){toast(L('文字已达长度限制。','Text limit reached.'));return}
    target.setRangeText(emoji.native,start,end,'end');target.dispatchEvent(new Event('input',{bubbles:true}));
   }
   dialog.close();if(target?.isConnected)target.focus();
  }});dialog.append(picker);dialog.addEventListener('close',()=>dialog.remove(),{once:true});document.body.append(dialog);dialog.showModal();
 }catch{toast(L('表情工具未能加载，请稍后重试。','Emoji picker could not load. Please retry.'))}
}
function graysonMeetingStatus(message){const el=document.querySelector('#meeting-status');if(el)el.textContent=message;const dock=document.querySelector('#meeting-dock-status');if(dock)dock.textContent=message}
function graysonMeetingRoom(){const saved=localStorage.getItem('grayson-meeting-room');return !saved||saved.startsWith('grayson-test-')?'2026':saved}
function graysonMeetingTools(){return `<section class="card pad meeting-card"><span class="tag">Jitsi Meet · ${L('公共服务测试','Public-service test')}</span><h2>${L('Grayson 在线课堂','Grayson live classroom')}</h2><p>${L('老师和学生输入相同的课堂房间 code。此 code 是房间地址，不是身份验证。公共服务创建者可能需要登录；正式教学请部署专用服务。','Teacher and learners enter the same room code. This code is a room address, not authentication. Public-service room creators may need to sign in; use a dedicated deployment for production.')}</p><label for="meeting-room">${L('课堂房间 code','Classroom room code')}</label><input id="meeting-room" maxlength="80" autocomplete="off" value="${esc(graysonMeetingRoom())}" placeholder="2026"><div class="actions">${role==='teacher'?`<button class="btn secondary" data-act="meeting-new">${L('生成测试房间 code','Generate test room code')}</button>`:''}<button class="btn" data-act="meeting-join">${L('打开视频课堂','Open video classroom')}</button><button class="btn secondary" data-act="meeting-copy">${L('复制房间 code','Copy room code')}</button></div><label class="sharechoice"><input type="checkbox" id="meeting-consent">${L('我了解将连接 Jitsi 公共服务；只使用测试代号，开启摄像头／麦克风由我决定。','I understand this connects to the public Jitsi service. I will use a test nickname and choose whether to enable my camera or microphone.')}</label><p id="meeting-status" role="status">${L('尚未连接。中国大陆与美国的实际通话尚未验证。','Not connected. Mainland China–US calling is not verified.')}</p><div class="actions"><button class="btn secondary" data-act="nav" data-id="assignments">${L('课堂作业','Class assignments')}</button><button class="btn secondary" data-act="nav" data-id="progress">${L('学习进度','Learning progress')}</button></div><p class="small muted">${L('会议不会上传这里的作业、评语或成绩。作业与学习进度仍保存在本机；会议连接不代表出勤或作业完成。','Assignments, feedback and grades are not sent to the meeting. Work and progress remain local; connecting does not mark attendance or completion.')}</p></section>`}
const graysonOldSchedule=schedule;
schedule=function(){return (window.GraysonCalendar?.panel()||'')+(typeof stageOne==='undefined'?'':stageOne.schedulePanel())+graysonMeetingTools()+graysonOldSchedule()};
function graysonEndMeeting(){graysonActiveRoom=null;if(graysonMeeting){graysonMeeting.dispose();graysonMeeting=null}graysonMeetingJoined=false;document.querySelector('#grayson-meeting-dock')?.remove();graysonMeetingStatus(L('已关闭会议窗口。','Meeting window closed.'))}
async function graysonJoinMeeting(){
 const room=document.querySelector('#meeting-room')?.value.trim();
 if(room!=='2026'&&!/^[a-zA-Z0-9][a-zA-Z0-9_-]{11,79}$/.test(room||'')){graysonMeetingStatus(L('测试请用2026；其他房间请用12–80位字母、数字、横线或下划线，请勿用姓名。','Use 2026 for testing, or a 12–80 character room code with letters, digits, dashes or underscores; no real names.'));return}
 if(!document.querySelector('#meeting-consent')?.checked){graysonMeetingStatus(L('请先确认连接公共测试服务。','Please acknowledge the public test connection first.'));return}
 if(graysonMeeting&&graysonActiveRoom===room){document.querySelector('#grayson-meeting-dock')?.classList.remove('collapsed');return}
 if(graysonMeeting)graysonEndMeeting();
 localStorage.setItem('grayson-meeting-room',room);
 const panel=document.createElement('section');panel.id='grayson-meeting-dock';panel.setAttribute('aria-label',L('视频课堂窗口','Live classroom window'));
 panel.innerHTML=`<div class="meeting-dock-bar"><b>Grayson · Jitsi</b><span id="meeting-dock-status" role="status">${L('正在加载…','Loading…')}</span><button class="btn secondary" data-act="meeting-collapse">${L('收起／展开','Collapse / expand')}</button><button class="btn secondary" data-act="meeting-emoji">😊 ${L('课堂表情','Emoji')}</button><button class="btn secondary" data-act="meeting-work">${L('作业','Assignments')}</button><button class="btn secondary" data-act="meeting-progress">${L('进度','Progress')}</button><button class="btn danger" data-act="meeting-end">${L('离开','Leave')}</button></div><div id="grayson-jitsi-frame"></div>`;document.body.append(panel);
 try{
  if(!window.JitsiMeetExternalAPI)await graysonLoadScript('https://'+graysonClassroomHost+'/external_api.js');
  if(!panel.isConnected)return;
  const api=new JitsiMeetExternalAPI(graysonClassroomHost,{roomName:room==='2026'?'grayson-classroom-test-2026':room,parentNode:panel.querySelector('#grayson-jitsi-frame'),width:'100%',height:'100%',lang:lang==='zh'?'zhCN':'en',userInfo:{displayName:role==='teacher'?'Teacher':role==='parent'?'Guardian':'Learner'},configOverwrite:{startWithAudioMuted:true,startWithVideoMuted:true,prejoinConfig:{enabled:true},disableDeepLinking:true},onload:()=>graysonMeetingStatus(L('会议窗口已加载，请完成会前检查。','Meeting window loaded. Complete the pre-join check.'))});graysonMeeting=api;graysonActiveRoom=room;
  api.addEventListener('videoConferenceJoined',()=>{graysonMeetingJoined=true;graysonMeetingStatus(L('已加入独立房间：','Joined separate room: ')+room)});
  api.addEventListener('videoConferenceLeft',()=>{graysonMeetingJoined=false;graysonMeetingStatus(L('已离开会议，可关闭窗口。','Left the meeting. You can close this window.'))});
  api.addEventListener('readyToClose',graysonEndMeeting);
 }catch{graysonEndMeeting();graysonMeetingStatus(L('会议服务未能加载。请检查网络；大陆访问尚未验证。','Meeting service could not load. Check the network; mainland access is not verified.'))}
}
// glfx canvas is for local preview only. It does not alter Jitsi's outbound track.
function graysonStopFx(){const original=document.querySelector('#localvideo');if(original)original.style.display='';cancelAnimationFrame(graysonFxFrame);graysonFxFrame=0;if(graysonFxTexture){graysonFxTexture.destroy();graysonFxTexture=null}if(graysonFx){graysonFx.width=1;graysonFx.height=1;graysonFx.remove();graysonFx=null}}
async function graysonStartFx(){
 graysonStopFx();const video=document.querySelector('#localvideo');if(!video?.srcObject)return;if((document.querySelector('#camera-filter')?.value||'natural')==='natural')return;
 try{if(!window.fx)await graysonLoadScript('vendor/glfx.js');if(!video.isConnected||!video.srcObject)return;
  const canvas=fx.canvas();graysonFx=canvas;canvas.className='filtered-preview';video.after(canvas);let last=0;
  function draw(now){if(!video.isConnected||!video.srcObject){graysonStopFx();return}if(video.readyState>=2&&now-last>66){last=now;try{
    if(!graysonFxTexture)graysonFxTexture=canvas.texture(video);else graysonFxTexture.loadContentsOf(video);
    const mode=document.querySelector('#camera-filter')?.value||'natural',level=Number(document.querySelector('#camera-strength')?.value||0)/100;
    const width=Math.min(video.videoWidth,640),height=Math.round(width*video.videoHeight/video.videoWidth);canvas.draw(graysonFxTexture,width,height);
    if(mode==='bright')canvas.brightnessContrast(level*.18,level*.04);if(mode==='warm')canvas.brightnessContrast(level*.07,0).hueSaturation(level*.025,level*.15);if(mode==='soft'&&level>0)canvas.denoise(15+level*20).brightnessContrast(level*.06,0);canvas.update();video.style.display='none';
   }catch{video.style.display='';graysonStopFx();toast(L('滤镜不可用，已恢复原始预览。','Filters unavailable; restored the original preview.'));return}}
   graysonFxFrame=requestAnimationFrame(draw);
  }graysonFxFrame=requestAnimationFrame(draw);
 }catch{video.style.display='';toast(L('设备不支持 WebGL 滤镜，保留原始预览。','WebGL filters unavailable. Original preview retained.'))}
}
function graysonEnhance(){
 document.querySelectorAll('#app textarea').forEach(target=>{if(target.dataset.emojiReady)return;target.dataset.emojiReady='1';const button=document.createElement('button');button.type='button';button.className='btn secondary emoji-open';button.textContent='😊 '+L('添加表情','Add emoji');button.onclick=()=>graysonPicker(target);target.after(button)});
 const video=document.querySelector('#localvideo');if(video&&!document.querySelector('#camera-filter')){video.insertAdjacentHTML('beforebegin',`<div class="camera-filter-tools"><label for="camera-filter">${L('本机预览滤镜','Local preview filter')}</label><select id="camera-filter"><option value="natural">${L('原始画面','Original')}</option><option value="bright">${L('自然提亮','Brighten')}</option><option value="warm">${L('温暖色调','Warm')}</option><option value="soft">${L('轻柔平滑','Soft smoothing')}</option></select><label for="camera-strength">${L('滤镜强度','Filter strength')}</label><input id="camera-strength" type="range" min="0" max="100" value="40"><p class="small muted">${L('仅调整本机预览，不是人脸整形，也不影响 Jitsi 会议画面。','Local preview only; no facial reshaping and no effect on Jitsi video.')}</p></div>`)}
}
document.addEventListener('grayson-render',graysonEnhance);graysonEnhance();
document.addEventListener('click',async event=>{const button=event.target.closest('[data-act]');if(!button)return;switch(button.dataset.act){
 case'meeting-new':document.querySelector('#meeting-room').value='grayson-'+crypto.randomUUID().replaceAll('-','');break;
 case'meeting-copy':try{const code=document.querySelector('#meeting-room').value.trim();if(!code)throw Error();await navigator.clipboard.writeText(code);graysonMeetingStatus(L('房间 code 已复制。请私下发给参与者，不要公开。','Room code copied. Share privately with participants.'))}catch{graysonMeetingStatus(L('请选择并手动复制房间 code。','Select and copy the room code manually.'))}break;
 case'meeting-join':graysonJoinMeeting();break;
 case'meeting-collapse':document.querySelector('#grayson-meeting-dock')?.classList.toggle('collapsed');break;
 case'meeting-end':graysonEndMeeting();break;
 case'meeting-emoji':graysonPicker(null,true);break;
 case'meeting-work':case'meeting-progress':document.querySelector('#grayson-meeting-dock')?.classList.add('collapsed');go(button.dataset.act==='meeting-work'?'assignments':'progress');break;
 case'logout':graysonEndMeeting();break;
}});
window.addEventListener('pagehide',()=>{graysonStopFx();graysonEndMeeting()});

document.addEventListener('change',event=>{if(event.target.id==='camera-filter'&&document.querySelector('#localvideo')?.srcObject)graysonStartFx()});
