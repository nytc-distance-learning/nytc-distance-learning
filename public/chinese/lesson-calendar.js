'use strict';
// Stage 1 has two 75-minute sessions per week. Only a teacher-entered date is a booking.
window.GraysonCalendar = (() => {
  const NY = 'America/New_York', CN = 'Asia/Shanghai', length = 75 * 60000;
  const locale = () => L('zh-CN', 'en-US');
  const teacher = () => role === 'teacher';
  const family = () => role === 'student' || role === 'parent';
  const nyClock = new Intl.DateTimeFormat('sv-SE', {timeZone:NY,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const wall = ms => nyClock.format(ms).replace(' ', 'T');
  const day = ms => wall(ms).slice(0,10);
  const valid = ms => Number.isSafeInteger(ms) && ms >= Date.UTC(2000,0,1) && ms < Date.UTC(2100,0,1,5);
  const keyOf = row => row.week + row.slot;
  const short = row => {
    const num=row.week*2-(row.slot==='A'?1:0);
    return stageOne.weekLabel(row.week)+' · '+L('第 '+num+' 课','Class '+num)+' · '+row.slot;
  };
  const time = (ms, zone=NY) => new Intl.DateTimeFormat(locale(), {
    timeZone:zone,year:'numeric',month:'short',day:'numeric',weekday:'short',hour:'numeric',minute:'2-digit'
  }).format(ms) + L(zone===NY?' 纽约时间':' 北京时间',zone===NY?' NY':' Beijing');
  const clock = (ms,zone) => '<time datetime="'+new Date(ms).toISOString()+'">'+esc(time(ms,zone))+'</time>';
  function parseNY(value) {
    // Round trip both modern New York offsets. Reject the spring gap and ambiguous fall hour.
    const at = Date.parse(value+'Z');
    const matches = [4,5].map(h=>at+h*3600000).filter(ms=>valid(ms) && wall(ms)===value);
    return matches.length===1 ? matches[0] : null;
  }
  function safeLink(raw) {
    if (typeof raw !== 'string' || !/^https:\/\//i.test(raw) || raw.length>2048) return '';
    try {
      const u = new URL(raw);
      return u.protocol==='https:' && !u.username && !u.password ? u.href : '';
    } catch { return ''; }
  }
  function read() {
    const rows = Array.isArray(data?.lessonCalendar) ? data.lessonCalendar : [];
    const byKey = new Map();
    for(const r of rows) {
      if(!Number.isInteger(r?.week) || !stageOne.weeks[r.week-1] || !['A','B'].includes(r.slot) || !valid(r.at)) continue;
      const row = {week:r.week,slot:r.slot,at:r.at,url:safeLink(r.url)};
      if(valid(r.request) && ['pending','accepted','declined'].includes(r.status)) {
        row.request=r.request; row.status=r.status;
      }
      byKey.set(keyOf(row),row);
    }
    return [...byKey.values()].sort((a,b)=>a.at-b.at);
  }
  function next() {
    const now=Date.now(), row=read().find(r=>r.at+length>now);
    return row ? {week:row.week,slot:row.slot,time:time(row.at),live:row.at<=now} : null;
  }
  function watch(r) {
    return r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" class="gc-watch">${L(r.slot+' 课回放','Class '+r.slot+' replay')} ↗</a>` : '';
  }
  function replay(week) {
    const links=read().filter(r=>r.week===Number(week)).map(watch).join('');
    return links ? `<div class="gc-links">${links}</div>` : '';
  }
  const button = (action,label,key='',attrs='') => `<button type="button" data-gc="${action}" data-key="${key}" ${attrs}>${esc(label)}</button>`;
  function editor(rows) {
    const n=stageOne.selected(), slot=rows.some(r=>r.week===n&&r.slot==='A')?'B':'A';
    const at=rows.find(r=>r.week===n&&r.slot===slot);
    return `<details class="gc-editor" ${rows.length?'':'open'}><summary>${L('安排或更新课程','Schedule or edit a class')}</summary>
      <form data-gc-form="schedule"><label>${L('教学周','Week')}<select name="week">${stageOne.weeks.map((w,i)=>
        `<option value="${i+1}" ${i+1===n?'selected':''}>${stageOne.weekLabel(i+1)} · ${esc(L(...w.title))}</option>`).join('')}</select></label>
      <label>${L('课次','Session')}<select name="slot">${['A','B'].map(s=>`<option ${s===slot?'selected':''} value="${s}">${L(s+' 课','Class '+s)}</option>`).join('')}</select></label>
      <label>${L('纽约日期与时间','New York date & time')}${dateInput(at)}</label>
      <label>${L('回放链接（可选）','Replay link (optional)')}<input type="url" name="replay" placeholder="https://" maxlength="2048" value="${esc(at?.url||'')}"></label>
      <small>${L('已有课次会更新。请只填写可向全班分享的 HTTPS 回放链接。','Saving replaces the selected session. Only add an HTTPS replay approved for class sharing.')}</small>
      <button type="submit">${L('保存课次','Save class')}</button><span class="gc-error" role="alert"></span></form></details>`;
  }
  function dateInput(r) {
    return `<input type="datetime-local" required name="date" min="2000-01-01T00:00" max="2099-12-31T23:59" value="${r?wall(r.at):''}">`;
  }
  function rescheduling(r) {
    const key=keyOf(r), future=r.at>Date.now();
    let result='';
    if(r.status==='pending') {
      result=`<div class="gc-request">${L('待处理的调课申请','Time change requested')} · ${clock(r.request)}<br>${clock(r.request,CN)}
        ${teacher()?`<div class="gc-line">${button('approve',L('同意调课','Approve change'),key)}${button('decline',L('保留原时间','Decline'),key)}</div>`:''}</div>`;
    } else {
      if(r.status)result=`<p>${r.status==='accepted'?L('调课已同意，时间已更新。','Change accepted. The new time is shown above.'):L('调课未通过，保留原时间。','Change declined. Original time retained.')}</p>`;
      if(future && family())result+=`<details><summary>${L('申请调课','Request a time change')}</summary><form data-gc-form="request" data-key="${key}"><label>${L('建议的纽约日期与时间','Suggested date & time in New York')}${dateInput()}</label><button type="submit">${L('在本机保存申请','Save request locally')}</button><span class="gc-error" role="alert"></span></form></details>`;
    }
    return result;
  }
  function rowHtml(r,first) {
    const key=keyOf(r), now=Date.now(), done=r.at+length<=now, active=!done&&r.at<=now;
    const state=active?L('上课时段','Class time'):done?L('已过上课时间','Past'):r===first?L('下一节','Next class'):L('已排课','Scheduled');
    return `<article class="gc-row"><div class="gc-line"><strong>${short(r)}</strong><span class="gc-badge">${state}</span></div>
      <h3>${esc(L(...stageOne.weeks[r.week-1].title))}</h3>
      <div>${clock(r.at)} · ${L('75 分钟','75 min')}</div><div class="gc-note">${clock(r.at,CN)}</div>
      <div class="gc-line">${stageOne.openButton(r.week,L('查看周计划','Weekly plan'))}
      ${watch(r)}${teacher()?button('edit',L('编辑','Edit'),key)+button('remove',L('移除课次','Remove class'),key):''}</div>
      ${rescheduling(r)}</article>`;
  }
  let grid=false, selectedDay='';
  function monthGrid(rows) {
    const month=selectedDay.slice(0,7), start=new Date(month+'-01T12:00:00Z');
    const format=new Intl.DateTimeFormat(locale(),{month:'long',year:'numeric',timeZone:'UTC'});
    const last=new Date(Date.UTC(start.getUTCFullYear(),start.getUTCMonth()+1,0)).getUTCDate();
    const weekdays=L(['日','一','二','三','四','五','六'],['Su','Mo','Tu','We','Th','Fr','Sa']);
    const booked=new Set(rows.map(r=>day(r.at)));
    return `<div class="gc-month"><div class="gc-line">${button('prev',L('上月','Prev'))}<strong>${format.format(start)}</strong>${button('next',L('下月','Next'))}</div>
      <div class="gc-days">${weekdays.map(w=>'<span>'+w+'</span>').join('')}${'<span></span>'.repeat(start.getUTCDay())}
      ${Array.from({length:last},(_,i)=>{
        const d=month+'-'+String(i+1).padStart(2,'0');
        return booked.has(d)?button('day',i+1,d,`aria-pressed="${selectedDay===d}" aria-label="${d} · ${L('有课','Classes scheduled')}"`):`<span>${i+1}</span>`;
      }).join('')}</div></div>`;
  }
  function body() {
    const now=Date.now(), rows=read(), first=rows.find(r=>r.at+length>now);
    if(!selectedDay)selectedDay=day(first?.at||rows.at(-1)?.at||now);
    const past=rows.filter(r=>r.at+length<=now);
    const visible=rows.filter(r=>grid?day(r.at)===selectedDay:r.at+length>now);
    return `<div class="gc-line"><h2>${L('班级课表','Class schedule')}</h2>${typeof graysonMeetingTools==='function'?button('room',L('前往直播设置','Go to live room controls')):''}</div>
      <p class="gc-note">${L('按纽约时间排课，自动换算北京时间。课表、回放链接与调课仅保存在此浏览器，切换身份可查看，不会发送通知。','Dates follow New York time, with Beijing time shown below. Classes, replay links and requests stay in this browser across roles. No notifications are sent.')}</p>
      ${teacher()?editor(rows):''}
      <div class="gc-line">${button('list',L('列表','List'),'','aria-pressed="'+!grid+'"')}${button('calendar',L('日历','Calendar'),'','aria-pressed="'+grid+'"')}</div>
      ${grid?monthGrid(rows):''}
      <div aria-live="polite">${visible.map(r=>rowHtml(r,first)).join('') || `<p>${grid?L('此日没有排课。选择标出的日期查看课次。','No class on this day. Choose a highlighted date to see classes.'):L('尚无即将开始的课，时间由老师安排。','No upcoming classes. A teacher can set the next date.')}</p>`}
      ${!grid&&past.length?`<details ${!first||past.some(r=>r.status==='pending')?'open':''}><summary>${L('往期课程与回放','Past classes & replays')} (${past.length})</summary>${past.reverse().map(r=>rowHtml(r,first)).join('')}</details>`:''}</div>
      <p role="status" class="gc-status" tabindex="-1"></p>`;
  }
  const panel=()=>`<section class="card pad gc-schedule" id="lesson-calendar">${body()}</section>`;
  function refresh(target='',message='') {
    const el=document.getElementById('lesson-calendar');
    el.innerHTML=body();
    const status=el.querySelector('.gc-status');
    status.textContent=message;
    if(message)toast(message);
    (el.querySelector(target||'.gc-status')||status).focus({preventScroll:true});
  }
  function write(rows,r) {
    const prev=data.lessonCalendar;
    data.lessonCalendar=rows;
    if(!save()){data.lessonCalendar=prev;return;}
    if(r)selectedDay=day(r.at);
    refresh('',L('已保存到此浏览器。','Saved in this browser.'));
  }
  function fill(form) {
    const f=form.elements, row=read().find(r=>keyOf(r)===f.week.value+f.slot.value);
    f.date.value=row?wall(row.at):'';
    f.replay.value=row?.url||'';
    form.querySelector('.gc-error').textContent='';
  }
  const overlap=(rows,row,at)=>rows.some(r=>r!==row && Math.abs(r.at-at)<length);
  const conflict=()=>L('此时间与另一节课重叠。','This time overlaps another class.');
  document.addEventListener('change',e=>{
    if(e.target.matches('#lesson-calendar select') && teacher())fill(e.target.form);
  });
  document.addEventListener('submit',e=>{
    const form=e.target;
    if(!form.matches('#lesson-calendar form[data-gc-form]'))return;
    e.preventDefault();
    const f=form.elements, rows=read(), at=parseNY(f.date.value);
    const fail=msg=>{form.querySelector('.gc-error').textContent=msg};
    if(!at)return fail(L('纽约夏令时切换期间此时间不存在或重复，请改选其他时间。','This New York time is skipped or repeated during a daylight saving change. Select another time.'));
    if(form.dataset.gcForm==='schedule'&&teacher()) {
      const week=Number(f.week.value),slot=f.slot.value,url=safeLink(f.replay.value.trim());
      if(!stageOne.weeks[week-1]||!['A','B'].includes(slot))return;
      if(!url&&f.replay.value.trim())return fail(L('请使用不含登录信息的 HTTPS 链接。','Enter an HTTPS link without login credentials.'));
      const row=rows.find(r=>keyOf(r)===week+slot);
      if(overlap(rows,row,at))return fail(conflict());
      if(row?.status==='pending'&&at!==row.at)return fail(L('请先处理该课次的调课申请。','Please resolve this class’s pending request first.'));
      const updated={...(row?.at===at?row:{}),week,slot,at,url};
      write([...rows.filter(r=>r!==row),updated],updated);
    } else if(form.dataset.gcForm==='request'&&family()) {
      const row=rows.find(r=>keyOf(r)===form.dataset.key);
      if(!row||row.status==='pending')return;
      if(row.at<=Date.now() || at<=Date.now() || at===row.at)return fail(L('请在开课前选择不同的未来时间。','Before class starts, select a different future time.'));
      if(overlap(rows,row,at))return fail(conflict());
      row.request=at; row.status='pending'; write(rows,row);
    }
  });
  document.addEventListener('click',e=>{
    const btn=e.target.closest('#lesson-calendar button[data-gc]');
    if(!btn)return;
    const {gc,key}=btn.dataset;
    if(gc==='room') {
      const input=document.getElementById('meeting-room');
      if(!input)return toast(L('当前页面没有直播设置。','No live room controls on this page.'));
      input.focus({preventScroll:true});
      input.scrollIntoView({block:'center'});
      return;
    }
    if(gc==='calendar'||gc==='list') {
      grid=gc==='calendar'; if(grid)selectedDay='';
      return refresh('[data-gc="'+gc+'"]');
    }
    if(gc==='day'){selectedDay=key;return refresh('[data-gc="day"][aria-pressed="true"]');}
    if(gc==='prev'||gc==='next') {
      const date=new Date(selectedDay.slice(0,7)+'-01T12:00:00Z');
      date.setUTCMonth(date.getUTCMonth()+(gc==='next'?1:-1));
      if(!valid(+date))return;
      const month=day(+date).slice(0,7);
      selectedDay=read().map(r=>day(r.at)).find(d=>d.startsWith(month))||month+'-01';
      return refresh('[data-gc="'+gc+'"]');
    }
    if(!teacher())return;
    const rows=read(), row=rows.find(r=>keyOf(r)===key);
    if(!row)return;
    if(gc==='edit') {
      const form=document.querySelector('#lesson-calendar form[data-gc-form="schedule"]');
      form.closest('details').open=true;
      form.elements.week.value=row.week; form.elements.slot.value=row.slot;
      fill(form);form.elements.date.focus();return;
    }
    if(gc==='remove'){
      if(confirm(short(row)+' · '+L('移除这次排课、回放链接及调课记录？','Remove this booking, replay link and time change record?')))write(rows.filter(r=>r!==row));
    } else if(row.status==='pending' && (gc==='approve'||gc==='decline')) {
      if(gc==='approve'){
        if(row.request<=Date.now())return toast(L('申请时间已过，请拒绝后重新排课。','Requested time has passed. Decline it and edit the booking.'));
        if(overlap(rows,row,row.request))return toast(conflict());
        row.at=row.request; row.status='accepted';
      } else row.status='declined';
      write(rows,row);
    }
  });
  return {panel,next,replay};
})();
