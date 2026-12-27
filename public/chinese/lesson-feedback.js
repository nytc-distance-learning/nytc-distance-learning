'use strict';
// Teacher voice and student questions belong to one attempt. Neither is copied into
// the public share card, the inbox, or the printable worksheet.
(() => {
  let dispose = () => {};
  const noteLabel = () => L('给老师的留言','Message for my teacher');
  const voiceLabel = () => L('老师的语音反馈','Teacher voice feedback');
  const voiceKey = item => /^review-[a-f0-9-]{36}$/.test(item?.teacherVoice?.audioKey || '') ? item.teacherVoice.audioKey : null;
  const limit = 10 * 1024 * 1024;

  // Both existing attachment confirmation controls use this same transaction.
  window.graysonSubmitFiles = () => {
    if(role !== 'student' || view !== 'work' || !currentId || tasks().find(t=>t.id===currentId)?.type !== 'text') return false;
    const files=(data.attachments||[]).filter(f=>f.task===currentId && f.status==='draft');
    if(!files.length) return false;
    const prev=data.submissions[currentId];
    const attempt={at:new Date().toISOString(),text:$('#answer')?.value.trim() || '',audioKey:null,
      studentNote:$('#lf-note')?.value.trim().slice(0,600) || '',fileIds:files.map(f=>f.id)};
    data.submissions[currentId]={...attempt,status:'submitted',versions:[...(prev?.versions||[]),attempt]};
    files.forEach(f=>f.status='submitted');
    if(!save()){
      files.forEach(f=>f.status='draft');
      if(prev)data.submissions[currentId]=prev; else delete data.submissions[currentId];
      return false;
    }
    document.dispatchEvent(new Event('grayson-attachments-updated'));
    cleanup();
    render();
    toast(L('作业与附件已提交到本机教师端。','Submitted with files in this browser.'));
    return true;
  };

  function worksheet(task){
    const page=document.createElement('article');
    page.id='lf-worksheet';
    page.innerHTML='<p>Grayson · '+L('中文练习','Mandarin practice')+'</p><h1>'+esc(title(task))+'</h1>'+
      '<h2 lang="zh-CN">'+esc(task.phrase)+'</h2><p>'+esc(task.pinyin)+'</p><p>'+esc(task.meaning)+'</p>'+
      '<p>'+esc(L(task.instructionZh,task.instructionEn))+'</p><h3>'+L('我的练习','My practice')+'</h3>'+
      '<div class="lf-lines"></div>';
    document.body.append(page);
    try { window.print(); } finally { page.remove(); }
  }

  async function removeBlob(key){
    const database=await db();
    await new Promise((resolve,reject)=>{
      const tx=database.transaction('audio','readwrite');
      tx.oncomplete=resolve;
      tx.onabort=()=>reject(tx.error);
      tx.objectStore('audio').delete(key);
    });
  }

  function mount(){
    const card=document.querySelector('#app main .lessonart')?.closest('section');
    if(view==='work' && card?.querySelector('.lf-print'))return;
    dispose();
    if(!card || view!=='work' || !['teacher','parent','student'].includes(role))return;
    const id=currentId, task=tasks().find(t=>t.id===id), submission=data.submissions[id];
    if(!task)return;
    const urls=new Set();
    const uri=b=>{const u=URL.createObjectURL(b);urls.add(u);return u};
    const release=u=>{if(urls.delete(u))URL.revokeObjectURL(u)};
    let cancel=()=>{};
    dispose=()=>{cancel();urls.forEach(release)};
    const print=document.createElement('button');
    print.type='button';
    print.className='btn secondary lf-print';
    print.textContent=L('打印空白练习单','Print worksheet');
    print.onclick=()=>worksheet(task);
    card.querySelector('.lessonart').nextElementSibling.after(print);

    if(role==='student'){
      const answer=card.querySelector('#answer');
      if(answer){
        answer.insertAdjacentHTML('afterend','<label class="lf-label" for="lf-note">'+noteLabel()+L('（选填）',' (optional)')+'</label>'+
          '<textarea id="lf-note" rows="2" maxlength="600" aria-describedby="lf-local"></textarea>'+
          '<p id="lf-local" class="meta">'+L('随本次作业一起提交，仅本机可见。请勿填写真实姓名或联系方式。','Saved with this attempt in this browser. Leave out names and contact details.')+'</p>');
        if(task.type==='text')card.querySelector('label[for="answer"]').textContent=L('写下中文句子，或在下方提交作业附件','Write your sentence or submit a file below');
        else card.querySelector('label[for="answer"]').textContent=L('录音文字稿（选填）','Recording transcript (optional)');
      }
    }
    if(!submission)return;
    const versions=submission.versions||[];
    const sameAttempt=()=>card.isConnected && role==='teacher' && view==='work' && id===currentId && data.submissions[id]===submission;
    const failure=()=>L('未能保存，请检查浏览器存储空间。','Could not save. Check browser storage.');
    const changes=(item,value)=>{
      if(value)item.teacherVoice=value;else delete item.teacherVoice;
      if(item===submission && versions.length){
        const latest=versions[versions.length-1];
        if(value)latest.teacherVoice=value;else delete latest.teacherVoice;
      }
    };
    let busy=false;
    function showAttempt(item,holder){
      holder.replaceChildren();
      if(typeof item.studentNote==='string' && item.studentNote){
        const msg=document.createElement('div');
        msg.className='lf-message';
        msg.innerHTML='<b>'+noteLabel()+'</b><p></p>';
        msg.lastElementChild.textContent=item.studentNote.slice(0,600);
        holder.append(msg);
      }
      const key=voiceKey(item);
      if(!key)return;
      const saved=document.createElement('div');
      saved.className='lf-saved';
      saved.innerHTML='<b>'+voiceLabel()+'</b><audio controls preload="metadata" aria-label="'+voiceLabel()+'"></audio><small role="status"></small>';
      holder.append(saved);
      const player=saved.querySelector('audio'), status=saved.querySelector('small');
      const missing=()=>status.textContent=L('无法播放这段录音，请恢复备份或重新录制。','Cannot play feedback. Restore a backup or record again.');
      player.onerror=missing;
      getAudio(key).then(blob=>{
        if(!saved.isConnected)return;
        if(!blob?.size || !blob.type.startsWith('audio/'))return missing();
        player.src=uri(blob);
      }).catch(missing);
      if(role==='teacher'){
        const del=document.createElement('button');
        del.type='button';
        del.className='btn secondary lf-delete';
        del.textContent=L('删除语音反馈','Delete voice feedback');
        saved.append(del);
        del.onclick=async()=>{
          if(busy || !sameAttempt() || !confirm(L('删除本次语音反馈？文字评语会保留。','Delete this voice feedback? Written comments will stay.')))return;
          busy=true;
          const previous=item.teacherVoice;
          changes(item,null);
          if(!save()){changes(item,previous);busy=false;return}
          try{
            await removeBlob(key);
            player.pause();release(player.src);
            showAttempt(item,holder);
            toast(L('语音反馈已删除。','Voice feedback deleted.'));
          }catch{
            if(sameAttempt()){changes(item,previous);save()}
            toast(L('删除失败，请重试。','Could not delete. Try again.'));
          }finally{busy=false}
        };
      }
    }
    const current=document.createElement('div');
    current.className='lf-current';
    const feedback=card.querySelector('.feedback');
    if(feedback)feedback.after(current);
    else card.querySelector('h3').nextElementSibling.after(current);
    showAttempt(submission,current);
    const previous=card.querySelectorAll('details .choice');
    previous.forEach((entry,i)=>{
      if(!versions[i])return;
      const box=document.createElement('div');
      entry.append(box);showAttempt(versions[i],box);
    });
    if(role!=='teacher')return;
    const review=card.querySelector('#review');
    if(!review)return;
    const panel=document.createElement('section');
    panel.className='lf-voice';
    panel.innerHTML='<h3>'+voiceLabel()+'</h3>'+
      '<p class="meta">'+L('录音最多 3 分钟，或选择 10 MB 以内的音频。保存后，学生与家长可在此浏览器播放。文字批改另行确认。','Record up to 3 minutes or choose audio up to 10 MB. Once saved, students and families can listen in this browser. Confirm the written review separately.')+'</p>'+
      '<div class="lf-tools"><button type="button" class="btn secondary" id="lf-record"></button>'+
      '<label for="lf-voice-file">'+L('上传音频','Choose audio')+'</label><input id="lf-voice-file" type="file" accept="audio/*"></div>'+
      '<audio id="lf-preview" controls hidden aria-label="'+L('语音预览','Preview voice feedback')+'"></audio>'+
      '<div class="lf-tools"><button type="button" id="lf-save" class="btn" disabled>'+L('保存语音反馈','Save voice feedback')+'</button>'+
      '<button type="button" id="lf-discard" class="btn secondary" disabled>'+L('取消草稿','Discard draft')+'</button></div><p role="status" class="meta"></p>';
    card.querySelector('label[for="review"]').before(panel);
    const record=panel.querySelector('#lf-record'), file=panel.querySelector('input'), preview=panel.querySelector('audio'),
      keep=panel.querySelector('#lf-save'), discard=panel.querySelector('#lf-discard'), status=panel.querySelector('[role="status"]');
    let mic, media, timeout, draft, aborted=false;
    const ready=()=>{record.textContent=L('录制反馈','Record feedback');file.disabled=false;record.disabled=false};
    const stopMic=()=>{clearTimeout(timeout);mic?.getTracks().forEach(t=>t.stop())};
    const clear=()=>{
      draft=null;keep.disabled=true;discard.disabled=true;
      preview.pause();release(preview.src);preview.removeAttribute('src');preview.hidden=true;file.value='';
    };
    cancel=()=>{aborted=true;stopMic();clear()};
    ready();
    const stage=blob=>{
      clear();
      if(!blob?.size || !blob.type.startsWith('audio/') || blob.size>limit){
        status.textContent=L('请选择 10 MB 以内的非空音频。','Choose a nonempty audio file up to 10 MB.');return;
      }
      draft=blob;preview.hidden=false;discard.disabled=false;
      preview.onloadedmetadata=()=>{if(draft===blob){keep.disabled=false;status.textContent=L('请试听，确认后保存。','Listen first, then save.')}};
      preview.onerror=()=>{if(draft===blob){clear();status.textContent=L('无法播放，请重录或选择其他音频。','Audio cannot play. Try another recording.')}};
      preview.src=uri(blob);
    };
    file.onchange=()=>{if(file.files[0])stage(file.files[0])};
    discard.onclick=()=>{clear();status.textContent=L('未保存的录音已清除。','Draft discarded.')};
    record.onclick=async()=>{
      if(media?.state==='recording'){record.disabled=true;media.stop();return}
      if(!sameAttempt()||busy)return;
      record.disabled=true;file.disabled=true;
      try{
        if(!window.MediaRecorder || !navigator.mediaDevices?.getUserMedia)throw Error();
        mic=await navigator.mediaDevices.getUserMedia({audio:true});
        if(aborted||!sameAttempt()){stopMic();return}
        clear();
        const parts=[];
        media=new MediaRecorder(mic);
        media.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
        media.onerror=()=>{
          media.onstop=null;stopMic();ready();
          status.textContent=L('录音中断，请重试或选择音频。','Recording interrupted. Try again or choose audio.');
        };
        media.onstop=()=>{
          stopMic();
          if(aborted||!sameAttempt())return;
          ready();stage(new Blob(parts,{type:media.mimeType||parts[0]?.type}));
        };
        media.start();
        record.disabled=false;record.textContent=L('停止录音','Stop recording');
        status.textContent=L('正在录音，3 分钟后自动停止。','Recording. Stops automatically after 3 minutes.');
        timeout=setTimeout(()=>{if(media.state==='recording')media.stop()},180000);
      }catch{
        stopMic();ready();
        status.textContent=L('麦克风不可用，请检查权限或选择音频。','Microphone unavailable. Check permissions or choose audio.');
      }
    };
    keep.onclick=async()=>{
      if(!draft||busy||!sameAttempt())return;
      const old=voiceKey(submission);
      if(old&&!confirm(L('替换这份作业原有的语音反馈？','Replace the saved voice feedback for this attempt?')))return;
      busy=true;keep.disabled=discard.disabled=record.disabled=file.disabled=true;
      const prior=submission.teacherVoice;
      try{
        const key='review-'+crypto.randomUUID();
        await audioStore(key,draft);
        if(!sameAttempt()){await removeBlob(key);return}
        changes(submission,{audioKey:key});
        if(!save()){changes(submission,prior);await removeBlob(key);throw Error()}
        current.querySelectorAll('audio').forEach(a=>{a.pause();release(a.src)});
        showAttempt(submission,current);clear();
        status.textContent=L('语音已保存在本机。','Voice feedback saved in this browser.');
        if(old)await removeBlob(old).catch(()=>{status.textContent=L('新录音已保存，但旧文件未能清理。','Saved. Previous file could not be removed.')});
      }catch{status.textContent=failure()}
      finally{busy=false;ready();keep.disabled=discard.disabled=!draft}
    };
    card.addEventListener('click',e=>{
      if(e.target.closest('[data-act="review"]') && (busy||draft||file.disabled)){
        e.preventDefault();e.stopPropagation();
        status.textContent=L('先保存或取消语音草稿。','Save or discard the voice draft first.');
        (file.disabled?record:keep).focus();
      }
    },true);
  }
  document.addEventListener('grayson-render',mount);
  window.addEventListener('pagehide',()=>dispose());
  window.addEventListener('pageshow',event=>{if(event.persisted && view==='work')render()});
  mount();
})();
