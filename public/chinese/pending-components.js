/* Lucian UX/UI Prompt #410 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#410 */
function pendingMount410(root){
  
  var rm = !motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T={saved:L('本机偏好已保存','Local preferences saved')};
  var ck = root.querySelector('.u410-ck'), go = root.querySelector('.u410-go'), live = root.querySelector('.u410-live');
  var rows = [].slice.call(root.querySelectorAll('.u410-r')), uid = 'u410' + Math.random().toString(36).slice(2, 7), gen = 0;
  var DOUGH = 'M32 5C40 4.6 47.5 8 52.6 13.6C57.8 19.3 60 26 59.4 33.2C58.8 41 55.6 47.6 49.6 52.8C44 57.6 37.6 59.6 30.6 59.2C23 58.8 16.4 55.6 11.6 49.8C6.8 44 4.8 37.4 5.2 30.4C5.6 23.4 8.6 16.8 13.8 11.8C19 6.9 25.2 5.3 32 5Z';
  var CHIPS = [
    ['M19.5 19.8c1.6-1.4 4.4-1.2 5.6.5 1.1 1.6.6 4-1 5.1-1.7 1.1-4.3.8-5.3-.9-.9-1.5-.6-3.4.7-4.7z', 'M24.2 37.9c1.4-1.5 4-1.6 5.3-.2 1.3 1.4 1 3.8-.6 4.8-1.6 1-4 .6-4.9-.9-.7-1.2-.6-2.7.2-3.7z'],
    ['M37.6 15.4c1.2-.9 3.2-.8 4.1.4 1 1.3.5 3.2-.9 3.9-1.3.7-3.1.4-3.8-.8-.6-1.1-.4-2.6.6-3.5z', 'M48.6 23.6c1-.8 2.6-.7 3.3.4.7 1 .2 2.5-.9 3-1 .5-2.4.1-2.9-.9-.4-.8-.2-1.9.5-2.5z'],
    ['M41.4 33.6c1.9-1.3 4.7-.7 5.5 1.3.8 1.9-.3 4.1-2.3 4.6-1.8.5-3.9-.4-4.4-2.1-.4-1.4.1-2.9 1.2-3.8z', 'M33 48.4c1.2-.9 3.1-.7 3.9.5.7 1.2-.1 2.9-1.4 3.3-1.3.4-2.9-.2-3.2-1.4-.2-.9.1-1.8.7-2.4z'],
    ['M11.8 29.6c1.1-1 3-1 3.9.1.9 1.1.6 3-.7 3.7-1.2.7-3 .3-3.6-.8-.5-.9-.3-2.2.4-3z', 'M30.6 26c1-.8 2.6-.7 3.3.3.7 1 .2 2.5-.9 3-1 .5-2.5.1-3-.9-.3-.8-.1-1.8.6-2.4z']
  ];
  var specks = [[16, 18], [27, 13], [46, 22], [21, 47], [44, 46], [37, 39], [14, 40], [50, 40], [28, 32], [39, 9]].map(function (p, k) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (k % 3 ? .55 : .8) + '" fill="#A8642C" opacity=".45"/>'; }).join('');
  var chips = CHIPS.map(function (g, k) {
    return '<g class="cg' + (k ? '' : ' is-on') + '">' + g.map(function (d) {
      var m = d.match(/^M([\d.]+) ([\d.]+)/);
      return '<g class="cp"><path d="' + d + '" fill="#4A2817"/><ellipse cx="' + (+m[1] + 1.6) + '" cy="' + (+m[2] - .1) + '" rx="1.2" ry=".7" fill="#8A5634" opacity=".75"/></g>';
    }).join('') + '</g>';
  }).join('');
  ck.innerHTML = '<defs><radialGradient id="' + uid + 'd" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#F5CF8E"/><stop offset=".55" stop-color="#E2A95E"/><stop offset="1" stop-color="#BC7A3A"/></radialGradient>' +
    '<radialGradient id="' + uid + 'h" cx="34%" cy="28%" r="40%"><stop offset="0" stop-color="#FFF6E0" stop-opacity=".55"/><stop offset="1" stop-color="#FFF6E0" stop-opacity="0"/></radialGradient>' +
    '<clipPath id="' + uid + 'c"><path d="' + DOUGH + '"/></clipPath></defs>' +
    '<path d="' + DOUGH + '" fill="url(#' + uid + 'd)"/><g clip-path="url(#' + uid + 'c)"><path d="' + DOUGH + '" fill="none" stroke="#9E5E26" stroke-opacity=".35" stroke-width="3"/>' +
    '<path d="M16.5 27.6l2-.9 1.6.5 1.9-.8M35.6 21.4l1.5 1.2.4 1.7M28.4 46.4l1.8-.5 1.3.8 1.7-.4M47.6 30.4l-.5 1.8.6 1.6" fill="none" stroke="#A9682F" stroke-opacity=".45" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round"/>' +
    specks + '<ellipse cx="25" cy="20" rx="17" ry="13" fill="url(#' + uid + 'h)"/>' + chips + '</g>';
  var groups = [].slice.call(ck.querySelectorAll('.cg'));
  groups.forEach((g,k)=>g.classList.toggle('is-on',rows[k].querySelector('input').checked));
function bump(cls) {if(!motionEnabled||matchMedia('(prefers-reduced-motion:reduce)').matches)return; ck.classList.remove('is-hop', 'is-tap'); void ck.getBoundingClientRect(); ck.classList.add(cls); }
  rows.forEach(function (r, k) {
    var inp = r.querySelector('input');
    if (inp.disabled) {
      r.addEventListener('click', function () { r.classList.remove('is-nope'); void r.offsetWidth; r.classList.add('is-nope'); });
      return;
    }
    inp.addEventListener('change', function () {
      groups[k].classList.toggle('is-on', inp.checked);
      if (inp.checked) bump('is-tap');
    });
  });
  ck.addEventListener('animationend', function () { ck.classList.remove('is-hop', 'is-tap'); });
  go.addEventListener('click', function () {
    if (go.classList.contains('is-ok')) return;
    if(!pendingSavePrivacy(root))return;gen += 1; var g = gen;
    go.classList.add('is-ok'); bump('is-hop'); live.textContent = T.saved;
    setTimeout(function () { if (root.isConnected && g === gen) go.classList.remove('is-ok'); }, rm ? 1000 : 1700);
  });

}
/* Lucian UX/UI Prompt #428 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#428 */
function pendingMount428(root){
  
  var cd = root.querySelector('.u428-cd'), fm = root.querySelector('.u428-fm'), go = root.querySelector('.u428-go'), er = root.querySelector('.u428-er');
  var nm = root.querySelector('.u428-nm'), em = root.querySelector('.u428-em'), tx = root.querySelector('.u428-tx'), again = root.querySelector('.u428-again');
  var rm = !motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var uid = 'u428-' + Math.random().toString(36).slice(2, 7);
  var timers = [], busy = false;
  [['nm', nm], ['em', em], ['tx', tx]].forEach(function (p) { p[1].id = uid + '-' + p[0]; root.querySelector('[data-for="' + p[0] + '"]').setAttribute('for', p[1].id); });
  function later(fn, ms) { timers.push(setTimeout(function () { if (root.isConnected) fn(); }, rm ? 0 : ms)); }
  fm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    var bad = [];
    if (!nm.value.trim()) bad.push(nm);
    if (!em.value.trim()) bad.push(em);
    if (tx.value.trim().length < 2) bad.push(tx);
    [nm, em, tx].forEach(function (el) { if (bad.indexOf(el) >= 0) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); });
    if (bad.length) {
      er.textContent=L('请填写主题和至少两个字的消息','Enter a subject and at least two characters');
      cd.classList.remove('is-bad'); void cd.offsetWidth; cd.classList.add('is-bad');
      bad[0].focus({ preventScroll: true });
      return;
    }
    er.textContent = '';
    if(!pendingSaveInbox(em.value.trim(),tx.value.trim())){er.textContent=L('消息未保存，请重试','Message not saved. Please retry');return;}busy = true;
    go.setAttribute('aria-busy', 'true'); go.setAttribute('aria-label', L('正在保存…','Saving…'));
    later(function () {
      cd.style.width = cd.offsetWidth + 'px'; cd.style.height = cd.offsetHeight + 'px';
      void cd.offsetWidth;
      cd.classList.add('is-fold');
      fm.inert = true;
    }, 450);
    later(function () { cd.classList.add('is-fly'); }, 1900);
    later(function () { root.classList.add('is-sent'); again.tabIndex = 0; again.focus({ preventScroll: true }); }, 2550);
  });
  [nm, em, tx].forEach(function (el) { el.addEventListener('input', function () { if (el.getAttribute('aria-invalid')) { el.removeAttribute('aria-invalid'); if (!root.querySelector('[aria-invalid]')) er.textContent = ''; } }); });
  again.addEventListener('click', function () {
    timers.forEach(clearTimeout); timers = [];
    root.classList.remove('is-sent');
    cd.classList.remove('is-fold', 'is-fly', 'is-bad');
    cd.style.width = ''; cd.style.height = '';
    go.removeAttribute('aria-busy'); go.removeAttribute('aria-label');
    fm.reset();nm.value=role==='teacher'?L('老师','Teacher'):L('星星07','Star07');fm.inert = false; busy = false; again.tabIndex = -1;
    nm.focus({ preventScroll: true });
  });

pendingCleanup.push(()=>timers.forEach(clearTimeout));
}
/* Lucian UX/UI Prompt #408 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#408 */
function pendingMount408(root){
  
  var av = root.querySelector('.u408-av'), m = root.querySelector('.u408-m'), w = root.querySelector('.u408-w');
  var its = [].slice.call(root.querySelectorAll('.u408-it'));
  var uid = 'u408' + Math.random().toString(36).slice(2, 7);
  m.id = uid; av.setAttribute('aria-controls', uid);
  function isOpen() { return root.classList.contains('is-open'); }
  function open(focusAt) {
    root.classList.add('is-open');m.inert=false;its.forEach(it=>it.tabIndex=0); av.setAttribute('aria-expanded', 'true');
    if (focusAt != null) its[(focusAt + its.length) % its.length].focus({ preventScroll: true });
  }
  function close(back) {
    if (!isOpen()) return;
    root.classList.remove('is-open');m.inert=true;its.forEach(it=>it.tabIndex=-1); av.setAttribute('aria-expanded', 'false');
    if (back) av.focus({ preventScroll: true });
  }
  av.addEventListener('click', function () { if (isOpen()) close(); else open(); });
  av.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(e.key === 'ArrowDown' ? 0 : -1); }
    else if (e.key === 'Escape' && isOpen()) { e.stopPropagation(); close(); }
  });
  m.addEventListener('keydown', function (e) {
    var i = its.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); its[(i + 1) % its.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); its[(i - 1 + its.length) % its.length].focus(); }
    else if (e.key === 'Home') { e.preventDefault(); its[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); its[its.length - 1].focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
    else if (e.key === 'Tab') close();
  });
  its.forEach(function (it) { it.addEventListener('click', function () { close(true); }); });
  function outside(e) {
    if (!root.isConnected) { document.removeEventListener('pointerdown', outside, true); return; }
    if (isOpen() && !w.contains(e.target)) close();
  }
  document.addEventListener('pointerdown', outside, true);

m.inert=true;pendingCleanup.push(()=>document.removeEventListener('pointerdown',outside,true));
}
/* Lucian UX/UI Prompt #462 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#462 */
function pendingMount462(root){
  
  var tr = root.querySelector('.u462-tr'), th = root.querySelector('.u462-th'), live = root.querySelector('.u462-live');
  var rm = !motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T={done:L('附件已提交到本机教师端','Attachments submitted to local teacher view')};
  var W = tr.offsetWidth||280, TH = 52, PAD = 4, MAX = W - TH - PAD * 2, DONE_W = 172;
  var x = 0, v = 0, target = 0, raf = 0, drag = null, done = false, tBack = 0, tIdle = 0;
  function paint(xr) {
    var px = Math.max(0, Math.min(MAX, xr)), q = Math.min(0.16, Math.max(0, -xr) / 36);
    var p = px / MAX;
    root.style.setProperty('--u462-x', px.toFixed(2) + 'px');
    root.style.setProperty('--u462-p', p.toFixed(3));
    th.style.setProperty('--u462-qx', (1 - q).toFixed(3));
    th.style.setProperty('--u462-qy', (1 + q * 0.5).toFixed(3));
    th.setAttribute('aria-valuenow', String(Math.round(p * 100)));
  }
  function frame() {
    raf = 0;
    if (!root.isConnected) return;
    for (var i = 0; i < 4; i++) { var a = 260 * (target - x) - 15 * v; v += a / 240; x += v / 240; }
    paint(x);
    if (target >= MAX && !drag && !done && x >= MAX - 0.5) { finish(); return; }
    if (Math.abs(target - x) < 0.05 && Math.abs(v) < 0.05) { x = target; v = 0; paint(x); onRest(); return; }
    raf = requestAnimationFrame(frame);
  }
  function go(t) {
    target = t;
    if (rm) { x = t; v = 0; paint(x); onRest(); return; }
    if (!raf) raf = requestAnimationFrame(frame);
  }
  function onRest() { if (target >= MAX && !done && !drag) finish(); }
  function finish() {
    if(!pendingSubmitAttachments()){go(0);return;}done = true;
    cancelAnimationFrame(raf); raf = 0;
    root.classList.remove('is-run');
    root.classList.add('is-done');
    x = DONE_W - TH - PAD * 2;
    paint(x);
    th.setAttribute('aria-valuenow','100');th.setAttribute('aria-valuetext',T.done);
    live.textContent = T.done;
    clearTimeout(tBack);
    
  }
  function reset() {
    if (!root.isConnected) return;
    done = false;
    root.classList.remove('is-done');
    root.classList.add('is-back');
    x = 0; v = 0; target = 0;
    paint(0);
    th.removeAttribute('aria-valuetext');
    live.textContent = '';
    setTimeout(function () { if (root.isConnected) root.classList.remove('is-back'); }, rm ? 0 : 700);
  }
  th.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || done) return;
    var r = root.getBoundingClientRect();
    drag = { x0: e.clientX, b: x, k: root.offsetWidth / (r.width || 1), lx: e.clientX, lt: performance.now(), vel: 0 };
    cancelAnimationFrame(raf); raf = 0; v = 0;
    root.classList.add('is-run');
    clearTimeout(tIdle);
    try { th.setPointerCapture(e.pointerId); } catch (er) {  }
  });
  th.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var now = performance.now(), dt = Math.max(1, now - drag.lt);
    drag.vel = drag.vel * 0.6 + ((e.clientX - drag.lx) * drag.k / dt) * 0.4;
    drag.lx = e.clientX; drag.lt = now;
    var raw = drag.b + (e.clientX - drag.x0) * drag.k;
    x = raw < 0 ? raw * 0.25 : raw > MAX ? MAX + (raw - MAX) * 0.15 : raw;
    paint(x);
    if (raw >= MAX) { drag = null; target = x; go(MAX); }
  });
  function up() {
    if (!drag) return;
    var fling = drag.vel * 160;
    drag = null;
    root.classList.remove('is-run');
    if (x + fling >= MAX * 0.9) go(MAX); else go(0);
  }
  th.addEventListener('pointerup', up);
  th.addEventListener('pointercancel', up);
  th.addEventListener('keydown', function (e) {
    if (done) return;
    var k = e.key, step = MAX / 4;
    if (k === 'Enter' || k === ' ' || k === 'End') { e.preventDefault(); go(MAX); return; }
    if (k === 'ArrowRight' || k === 'ArrowUp') { e.preventDefault(); go(Math.min(MAX, target + step)); }
    else if (k === 'ArrowLeft' || k === 'ArrowDown' || k === 'Home') { e.preventDefault(); go(k === 'Home' ? 0 : Math.max(0, target - step)); }
    else return;
    clearTimeout(tIdle);
    tIdle = setTimeout(function () { if (root.isConnected && !done && target < MAX) go(0); }, 1600);
  });
  paint(0);

pendingCleanup.push(()=>{cancelAnimationFrame(raf);clearTimeout(tBack);clearTimeout(tIdle)});
}
/* Lucian UX/UI Prompt #477 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#477 */
function pendingMount477(root){
  
  var q = root.querySelector('.u477-q'), rl = root.querySelector('.u477-rl'), grid = root.querySelector('.u477-g');
  var tabsEl = root.querySelector('.u477-tabs'), tabs = [].slice.call(root.querySelectorAll('.u477-tab')), rx = root.querySelector('.u477-rx'), live = root.querySelector('.u477-live');
  var rm = !motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NAMES = 'Smileys|Gestures|Hearts|Food|Activity'.split('|');
  var EMO = [
    '😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 😉 😍 🥰 😘 😋 😎 🤩 🥳 🤔 😮 😢 😭 😴',
    '👍 👎 👏 🙌 🙏 👋 🤝 ✌️ 🤞 🤟 👌 🤙 👊 ✊ 💪 🤲 👀 🙋 🙆 🙅 🤷 🤦 💁 🙇',
    '❤️ 🧡 💛 💚 💙 💜 🖤 🤍 💖 💕 💞 💔 💯 ✨ 🔥 ⭐ 🌟 💫 ✅ ❗ ❓ 💤 🎵 💬',
    '🍎 🍓 🍑 🍉 🍋 🥑 🍕 🍔 🍟 🌮 🍣 🍜 🍙 🍗 🥟 🍰 🍩 🍪 🍫 🍦 ☕ 🧋 🥛 🧃',
    '🎉 🎊 🎁 🎂 🎈 🏆 🥇 ⚽ 🏀 ⚾ 🎾 🎮 🎧 🎨 📷 🎬 📚 💻 ✈️ 🚗 🏖️ ⛺ 🌙 ☀️'
  ];
  var KW = [
    'grin smile|smile big|happy smile|beam|laugh|sweat phew|joy tears laugh|rofl laugh|blush smile|angel halo|slight smile|wink|heart eyes love|love hearts|kiss|yum tasty|cool sunglasses|star struck|party celebrate|thinking hmm|wow surprised|sad tear|sob cry|sleepy sleep',
    'thumbs up like|thumbs down dislike|clap applause|raise hands hooray|pray thanks please|wave hello|handshake|victory peace|fingers crossed luck|love you|ok fine|call me|fist bump|fist cheer|muscle strong|open hands|eyes look|raise hand|ok gesture yes|no gesture|shrug|facepalm|info desk|bow sorry',
    'red heart love|orange heart|yellow heart|green heart|blue heart|purple heart|black heart|white heart|sparkling heart|two hearts|revolving hearts|broken heart|hundred perfect|sparkles shine|fire lit|star|glowing star|dizzy star|check done|exclamation important|question|zzz sleep|music note song|speech bubble chat',
    'apple|strawberry|peach|watermelon|lemon|avocado|pizza|burger|fries|taco|sushi|ramen noodles|rice ball|chicken|dumpling|cake|donut|cookie|chocolate|ice cream|coffee|bubble tea boba|milk|juice',
    'party popper celebrate|confetti|gift present|birthday cake|balloon|trophy win|gold medal first|soccer|basketball|baseball|tennis|game|music headphones|art paint|photo camera|movie film|books study|laptop work|plane travel|car|beach vacation|camping|moon night|sun sunny'
  ];
  var T = { ph:L('搜索表情（英文关键词）','Search emoji'), none: 'No emoji found', done:L(' 已插入文字',' inserted into text') };
  var ALL = [];
  EMO.forEach(function (row, c) {
    var ks = KW[c].split('|');
    row.split(' ').forEach(function (e, k) { ALL.push({ e: e, c: c, k: ks[k] || '' }); });
  });
  var recent = ['👍', '😂', '❤️', '🎉', '🙏', '🔥', '😍'], tab = 0, timers = [];
  q.placeholder = T.ph;
  q.setAttribute('aria-label', T.ph);
  function later(fn, ms) { var t = setTimeout(function () { if (root.isConnected) fn(); }, ms); timers.push(t); return t; }
  function cell(e) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'u477-e'; b.dataset.e = e; b.setAttribute('aria-label', e);
    b.innerHTML = '<span aria-hidden="true"></span>';
    b.firstChild.textContent = e;
    return b;
  }
  function render(list, anim) {
    grid.textContent = '';
    if (!list.length) { var p = document.createElement('p'); p.className = 'u477-no'; p.textContent = T.none; grid.appendChild(p); return; }
    list.slice(0, 24).forEach(function (o, k) { var b = cell(o.e); b.style.setProperty('--u477-d', k); b.tabIndex = k ? -1 : 0; grid.appendChild(b); });
    grid.classList.remove('is-in');
    if (anim && !rm) { void grid.offsetWidth; grid.classList.add('is-in'); }
  }
  function setTab(i, anim) {
    tab = i;
    tabs.forEach(function (t, k) { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    tabsEl.style.setProperty('--u477-i', i);
    tabsEl.querySelector('.u477-ind').style.setProperty('--u477-i', i);
    tabsEl.classList.remove('is-off');
    grid.setAttribute('aria-label', NAMES[i]);
    render(ALL.filter(function (o) { return o.c === i; }), anim);
  }
  function renderRecent(fresh) {
    rl.textContent = '';
    recent.forEach(function (e, k) { var b = cell(e); if (fresh && !k) b.classList.add('is-new'); rl.appendChild(b); });
  }
  function pick(btn) {
    var e=btn.dataset.e;const box=document.querySelector('.u428-tx')||document.querySelector('#answer');if(box){if(box.value.length+e.length>box.maxLength&&box.maxLength>0)return;box.setRangeText(e,box.selectionStart,box.selectionEnd,'end');box.dispatchEvent(new Event('input',{bubbles:true}));}var rr = root.getBoundingClientRect(), sc = rr.width / root.offsetWidth || 1;
    var from = btn.firstChild.getBoundingClientRect();
    var pill = [].slice.call(rx.children).filter(function (li) { return li.dataset.e === e; })[0], fresh = !pill;
    if (fresh) {
      pill = document.createElement('li');
      pill.dataset.e = e;
      pill.innerHTML = '<span></span><b>1</b>';
      pill.firstChild.textContent = e;
      pill.style.visibility = 'hidden';
      rx.appendChild(pill);
      while (rx.children.length > 3) rx.removeChild(rx.firstChild);
    }
    var to = pill.firstChild.getBoundingClientRect();
    var land = function () {
      pill.style.visibility = '';
      if (!fresh) { pill.classList.remove('is-bump'); void pill.offsetWidth; pill.classList.add('is-bump'); }
      live.textContent = e + T.done;
    };
    recent = [e].concat(recent.filter(function (x) { return x !== e; })).slice(0, 7);
    renderRecent(true);
    if (rm || !document.body.animate) { land(); return; }
    var fly = document.createElement('span');
    fly.className = 'u477-fly'; fly.textContent = e; fly.setAttribute('aria-hidden', 'true');
    fly.style.left = (from.left - rr.left) / sc + 'px';
    fly.style.top = (from.top - rr.top) / sc + 'px';
    root.appendChild(fly);
    var dx = (to.left - from.left + (to.width - from.width) / 2) / sc, dy = (to.top - from.top + (to.height - from.height) / 2) / sc;
    var s1 = to.height / from.height;
    var a = fly.animate([
      { transform: 'translate(0,0) scale(1.4)' },
      { transform: 'translate(' + dx * 0.35 + 'px,' + (dy * 0.45 - 46) + 'px) scale(1.7) rotate(-12deg)', offset: 0.45 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s1 + ') rotate(0deg)' }
    ], { duration: 640, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'forwards' });
    a.onfinish = function () { fly.remove(); land(); };
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.u477-e');
    if (b && root.contains(b)) pick(b);
  });
  tabs.forEach(function (t, k) { t.addEventListener('click', function () { if (q.value) q.value = ''; setTab(k, true); }); });
  tabsEl.addEventListener('keydown', function (e) {
    var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    var k = (tab + d + tabs.length) % tabs.length;
    if (q.value) q.value = '';
    setTab(k, true);
    tabs[k].focus();
  });
  q.addEventListener('input', function () {
    var s = q.value.trim().toLowerCase();
    if (!s) { setTab(tab, false); return; }
    tabsEl.classList.add('is-off');
    tabs.forEach(function (t) { t.setAttribute('aria-selected', 'false'); });
    render(ALL.filter(function (o) { return o.k.toLowerCase().indexOf(s) >= 0 || NAMES[o.c].toLowerCase().indexOf(s) >= 0; }), false);
  });
  q.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229)) {
      var f = grid.querySelector('.u477-e');
      if (!f) return;
      e.preventDefault();
      if (e.key === 'Enter') pick(f); else f.focus();
    }
  });
  grid.addEventListener('keydown', function (e) {
    var cells = [].slice.call(grid.querySelectorAll('.u477-e')), i = cells.indexOf(document.activeElement);
    if (i < 0) return;
    var j = { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + 8, ArrowUp: i - 8, Home: 0, End: cells.length - 1 }[e.key];
    if (j == null) return;
    e.preventDefault();
    if (j < 0 && e.key === 'ArrowUp') { tabs[tab].focus(); return; }
    j = Math.max(0, Math.min(cells.length - 1, j));
    cells.forEach(function (c, k) { c.tabIndex = k === j ? 0 : -1; });
    cells[j].focus();
  });
  tabs.forEach(function (t, k) { t.setAttribute('aria-label', NAMES[k]); });
  renderRecent(false);
  setTab(0, false);

pendingCleanup.push(()=>timers.forEach(clearTimeout));
}
/* Lucian UX/UI Prompt #469 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#469 */
function pendingMount469(root){
  
  var bk = root.querySelector('.u469-bk'), prev = root.querySelector('.u469-prev'), next = root.querySelector('.u469-next'), live = root.querySelector('.u469-live');
  var pgL = root.querySelector('.u469-pg.l'), pgR = root.querySelector('.u469-pg.r'), csR = root.querySelector('.u469-cs.r'), csL = root.querySelector('.u469-cs.l');
  var src = [].slice.call(root.querySelectorAll('.u469-src .u469-pc'));
  var rm = !motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = { pages: function (a, b, t) { return L('第 ','Pages ')+a+'–'+b+' · '+t; } };
  var PW = 132, N = 6, SW = PW / N, CURL = 11, PERSP = 820, LAST = src.length / 2 - 1, LIFT = 0.07;
  function clone(n) { var c = src[n - 1].cloneNode(true); c.setAttribute('aria-hidden', 'true'); return c; }
  function show(box, n) { box.textContent = ''; box.appendChild(clone(n)); }
  var lf = document.createElement('div');
  lf.className = 'u469-lf';
  var strips = [];
  for (var i = 0; i < N; i++) {
    var s = document.createElement('div'), f = document.createElement('div'), b = document.createElement('div');
    s.className = 'u469-s'; f.className = 'u469-f'; b.className = 'u469-f b';
    var df = document.createElement('i'), db = document.createElement('i');
    df.className = db.className = 'u469-sd';
    f.appendChild(df); b.appendChild(db);
    s.appendChild(f); s.appendChild(b);
    lf.appendChild(s);
    strips.push({ el: s, f: f, b: b, df: df, db: db });
  }
  bk.insertBefore(lf, csR);
  function mount(front, back) {
    strips.forEach(function (st, i) {
      var cf = clone(front), cb = clone(back);
      cf.style.setProperty('--u469-o', -(i * SW) + 'px');
      cb.style.setProperty('--u469-o', -((N - 1 - i) * SW) + 'px');
      if (st.f.firstChild !== st.df) st.f.removeChild(st.f.firstChild);
      if (st.b.firstChild !== st.db) st.b.removeChild(st.b.firstChild);
      st.f.insertBefore(cf, st.df); st.b.insertBefore(cb, st.db);
    });
  }
  var cur = 0, mode = '', p = 0, v = 0, t = 0, dir = 1, raf = 0, drag = null, flying = false;
  function paint() {
    var q = Math.max(0, Math.min(1, p)), d = -CURL * Math.sin(Math.PI * q) * dir;
    var base = Math.max(-180, Math.min(0, -180 * q - d * (N - 1) * 0.5)), chain = 'perspective(' + PERSP + 'px) rotateY(' + base.toFixed(2) + 'deg)', a = base;
    strips.forEach(function (st, i) {
      if (i) { chain += ' translateX(' + SW + 'px) rotateY(' + d.toFixed(2) + 'deg)'; a += d; }
      st.el.style.transform = chain;
      var c = Math.cos(a * Math.PI / 180);
      st.el.classList.toggle('is-b', c < 0);
      st.df.style.setProperty('--u469-d', ((1 - c) * 0.2).toFixed(3));
      st.db.style.setProperty('--u469-d', ((1 + c) * 0.2).toFixed(3));
    });
    var k = mode ? Math.sin(Math.PI * q) : 0;
    csR.style.opacity = (k * (q < 0.5 ? 1 : 0.35)).toFixed(3);
    csL.style.opacity = (k * (q > 0.5 ? 1 : 0.35)).toFixed(3);
  }
  function spread() { show(pgL, cur * 2 + 1); show(pgR, cur * 2 + 2); }
  function setup(m) {
    if (mode) return mode === m;
    if (m === 'fwd' && cur >= LAST || m === 'back' && cur <= 0) return false;
    mode = m;
    if (m === 'fwd') { mount(cur * 2 + 2, cur * 2 + 3); p = t = 0; dir = 1; }
    else { mount(cur * 2, cur * 2 + 1); p = t = 1; dir = -1; }
    v = 0;
    paint();
    lf.classList.add('is-on');
    if (m === 'fwd') show(pgR, cur * 2 + 4); else show(pgL, cur * 2 - 1);
    return true;
  }
  function teardown() {
    var done = mode === 'fwd' ? p >= 1 : p <= 0;
    if (done) cur += mode === 'fwd' ? 1 : -1;
    spread();
    lf.classList.remove('is-on');
    mode = ''; flying = false;
    csR.style.opacity = csL.style.opacity = 0;
    prev.disabled = cur === 0;
    next.disabled = cur === LAST;
    if (done) say();
  }
  function say() { var a = cur * 2 + 1; live.textContent = T.pages(a, a + 1, src[a - 1].querySelector('b').textContent + ', ' + src[a].querySelector('b').textContent); }
  function frame() {
    raf = 0;
    if (!root.isConnected || !mode) return;
    if (!drag) {
      for (var i = 0; i < 4; i++) { var acc = 48 * (t - p) - 12.6 * v; v += acc / 240; p += v / 240; }
      if (p > 1) { p = 1; v = -v * 0.2; }
      if (p < 0) { p = 0; v = -v * 0.2; }
      if (Math.abs(t - p) < 0.0015 && Math.abs(v) < 0.01) { p = t; v = 0; }
    }
    paint();
    var rest = mode === 'fwd' ? 0 : 1;
    if (!drag && p === t && (t === 0 || t === 1) && (flying || t === rest)) { teardown(); return; }
    if (drag || p !== t) raf = requestAnimationFrame(frame);
  }
  function run() { if (!raf) raf = requestAnimationFrame(frame); }
  function aim(to) { t = to; if (rm) { p = to; v = 0; paint(); frame(); return; } run(); }
  function go(d) {
    if (drag || flying) return;
    if (!setup(d > 0 ? 'fwd' : 'back')) return;
    flying = true;
    if (mode === 'fwd') dir = 1; else dir = -1;
    aim(d > 0 ? 1 : 0);
  }
  function hover(d, on) {
    if(drag||flying||rm||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
    var m = d > 0 ? 'fwd' : 'back';
    if (on) { if (setup(m)) aim(d > 0 ? LIFT : 1 - LIFT); }
    else if (mode === m) aim(d > 0 ? 0 : 1);
  }
  function down(e, d) {
    if (e.button !== 0 || flying) return;
    if (!setup(d > 0 ? 'fwd' : 'back')) return;
    var r = bk.getBoundingClientRect(), k = bk.offsetWidth / (r.width || 1);
    drag = { d: d, x0: (e.clientX - r.left) * k - PW, k: k, left: r.left, p0: p, moved: false, lx: e.clientX, lt: performance.now(), v: 0 };
    v = 0;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (er) {  }
    run();
  }
  function move(e) {
    if (!drag) return;
    var x = (e.clientX - drag.left) * drag.k - PW, now = performance.now();
    if (Math.abs(x - drag.x0) > 4) drag.moved = true;
    if (!drag.moved) return;
    drag.v = drag.v * 0.5 + ((e.clientX - drag.lx) * drag.k / Math.max(1, now - drag.lt)) * 0.5;
    drag.lx = e.clientX; drag.lt = now;
    var edge = (drag.d > 0 ? PW : -PW) + (x - drag.x0);
    p = Math.acos(Math.max(-1, Math.min(1, edge / PW))) / Math.PI;
    paint();
  }
  function up() {
    if (!drag) return;
    var g = drag;
    drag = null;
    flying = true;
    if (!g.moved) { aim(g.d > 0 ? 1 : 0); return; }
    aim(p - g.v * 0.25 > 0.5 ? 1 : 0);
  }
  [prev, next].forEach(function (btn, k) {
    var d = k ? 1 : -1;
    btn.addEventListener('pointerenter', function () { hover(d, true); });
    btn.addEventListener('pointerleave', function () { hover(d, false); });
    btn.addEventListener('pointerdown', function (e) { down(e, d); });
    btn.addEventListener('pointermove', move);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('click', function (e) { if (e.detail === 0) go(d); });
  });
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
  spread();
  say();

pendingCleanup.push(()=>cancelAnimationFrame(raf));
}
/* Lucian UX/UI Prompt #073 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#073 */
function pendingMount073(root){
  
  var msgs = root.querySelector('.u073-msgs'), segs = root.querySelector('.u073-segs'), bar = root.querySelector('.u073-bar');
  var bell = root.querySelector('.u073-bell'), x = root.querySelector('.u073-x'), nx = root.querySelector('.u073-nx');
  var rm = !motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var D=(data.announcements||[]).slice(-5).map(a=>[L(a.zh,a.en),L(a.bodyZh,a.bodyEn)]);
  var els = D.map(function (d) { var m = document.createElement('div'); m.className = 'u073-m'; m.innerHTML = '<b></b><span></span>'; m.firstChild.textContent = d[0]; m.lastChild.textContent = d[1]; msgs.appendChild(m); return m; });
  var bars = D.map(function () { var i = document.createElement('i'); segs.appendChild(i); return i; });
  var bannerRaf=0,cur = 0, el = 0, last = performance.now(), paused = false, closed = false, DUR = 3800;
  function show(i) {
    var prev = els[cur];
    cur = (i + D.length) % D.length;
    els.forEach(function (m, k) { m.classList.toggle('on', k === cur); m.classList.toggle('up', m === prev && k !== cur); m.setAttribute('aria-hidden', String(k !== cur)); });
    setTimeout(function () { prev.classList.remove('up'); }, 600);
    bars.forEach(function (b, k) { b.style.setProperty('--f', k < cur ? 1 : 0); });
    el = 0;
  }
  (function loop(now) {
    if (!root.isConnected) return;
    var dt = now - last; last = now;
    if(!paused&&!closed&&!rm&&motionEnabled&&!document.hidden&&!document.body.classList.contains('has-learning-dialog')) {
      el += dt;
      bars[cur].style.setProperty('--f', Math.min(1, el / DUR).toFixed(3));
      if (el >= DUR) show(cur + 1);
    }
    bannerRaf=requestAnimationFrame(loop);
  })(last);
  bar.addEventListener('pointerenter', function () { paused = true; });
  bar.addEventListener('pointerleave', function () { paused = bar.contains(document.activeElement); });
  bar.addEventListener('focusin', function () { paused = true; });
  bar.addEventListener('focusout', function (e) { if (!bar.contains(e.relatedTarget)) paused = false; });
  nx.addEventListener('click', function () { show(cur + 1); });
  x.addEventListener('click', function () {
    closed = true; root.classList.add('is-closed');
    root.querySelector('.u073-ban').inert = true; bell.tabIndex = 0;
    setTimeout(function () { if (root.isConnected && closed) bell.focus({ preventScroll: true }); }, 300);
  });
  bell.addEventListener('click', function () {
    closed = false; root.classList.remove('is-closed');
    root.querySelector('.u073-ban').inert = false; bell.tabIndex = -1;
    show(0); x.focus({ preventScroll: true });
  });
  show(0);

pendingCleanup.push(()=>cancelAnimationFrame(bannerRaf));
}
/* Lucian UX/UI Prompt #076 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#076 */
function pendingMount076(root){
  
  var tip = root.querySelector('.u076-tip'), lab = tip.querySelector('span'), kbd = tip.querySelector('kbd'), arr = tip.querySelector('.u076-arr');
  var btns = Array.prototype.slice.call(root.querySelectorAll('[data-t]'));
  var uid = 'u076' + Math.random().toString(36).slice(2, 7);
  var showT = 0, hideT = 0, warm = false, coolT = 0, cur = null;
  tip.id = uid;
  function place(b, glide) {
    lab.textContent = b.getAttribute('data-t'); kbd.textContent = b.getAttribute('data-k') || '';
    var below = !!b.closest('.top');
    tip.classList.toggle('below', below); tip.classList.toggle('above', !below);
    var br=b.getBoundingClientRect(),rr=root.getBoundingClientRect();var bx=br.left-rr.left,by=br.top-rr.top;
    var w = tip.offsetWidth, h = tip.offsetHeight, cx = bx + b.offsetWidth / 2;
    var x = Math.max(8, Math.min(root.clientWidth - w - 8, cx - w / 2));
    var y = below ? by + b.offsetHeight + 8 : by - h - 8;
    tip.classList.toggle('glide', glide);
    tip.style.setProperty('--x', x + 'px'); tip.style.setProperty('--y', y + 'px');
    arr.style.setProperty('--ax', (cx - x) + 'px');
  }
  function show(b) {
    clearTimeout(hideT); clearTimeout(coolT); clearTimeout(showT);
    var go = function () {
      var was = tip.classList.contains('on');
      place(b, was);
      tip.classList.add('on'); warm = true; cur = b;
      btns.forEach(function (x) { x.removeAttribute('aria-describedby'); });
      b.setAttribute('aria-describedby', uid);
    };
    if (warm) go(); else showT = setTimeout(function () { if (root.isConnected) go(); }, 450);
  }
  function hide(now) {
    clearTimeout(showT);
    var go = function () {
      tip.classList.remove('on'); cur = null;
      coolT = setTimeout(function () { warm = false; }, 300);
    };
    if (now) go(); else hideT = setTimeout(go, 80);
  }
  btns.forEach(function (b) {
    b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') show(b); });
    b.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') hide(); });
    b.addEventListener('focus', function () { if (b.matches(':focus-visible')) { warm = true; show(b); } });
    b.addEventListener('blur', function () { hide(); });
    b.addEventListener('click', function () {
      
      hide(true);
    });
  });
  root.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cur) { e.preventDefault(); hide(true); } });

pendingCleanup.push(()=>{clearTimeout(showT);clearTimeout(hideT);clearTimeout(coolT)});
}
/* Lucian UX/UI Prompt #237 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#237 */
function pendingMount237(root){
  
  var h = root.querySelector('.u237-h'), ct = root.querySelector('.u237-ct b');
  var rm = !motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COPY=lang==='zh'?[['听见中文，','勇敢','表达'],['带着问题，','一起','探索'],['每次练习，','都有','进步']]:[['Listen,','explore,','express'],['Ask questions,','discover','together'],['One practice,','one step','forward']];
  var cur = -1, t1 = 0;
  var blocks = COPY.map(function (lines) {
    var b = document.createElement('span');
    b.className = 'u237-cp';
    b.setAttribute('aria-hidden', 'true');
    lines.forEach(function (txt, i) {
      var ln = document.createElement('span'), inn = document.createElement('span');
      ln.className = 'u237-ln'; inn.className = 'u237-in'; inn.textContent = txt; inn.style.setProperty('--i', i);
      ln.appendChild(inn); b.appendChild(ln);
    });
    h.insertBefore(b, h.firstChild);
    return b;
  });
  function underline(i) {
    var last = blocks[i].querySelectorAll('.u237-in')[2];
    root.querySelector('.u237-u').style.width = Math.max(80, last.offsetWidth + 10) + 'px';
  }
  function show(i, replay) {
    clearTimeout(t1);
    root.classList.remove('is-drawn');
    var prev = cur;
    cur = i;
    ct.textContent = String(i + 1).padStart(2, '0');
    h.setAttribute('aria-label', COPY[i].join(' '));
    blocks.forEach(function (b, k) {
      if (k === prev && (k !== i || replay)) { b.classList.remove('is-in'); b.classList.add('is-out'); }
      else if (k !== i) b.classList.remove('is-in', 'is-out');
    });
    var b = blocks[i];
    var enter = function () {
      if (!root.isConnected) return;
      b.classList.remove('is-out');
      b.style.visibility = 'hidden';
      void b.offsetWidth;
      b.style.visibility = '';
      b.classList.add('is-in');
      underline(i);
      t1 = setTimeout(function () { if (root.isConnected) root.classList.add('is-drawn'); }, rm ? 0 : 950);
    };
    if (replay && !rm) setTimeout(enter, 520); else enter();
  }
  root.querySelector('.u237-nx').addEventListener('click', function () { show((cur + 1) % COPY.length); });
  root.querySelector('.u237-pv').addEventListener('click', function () { show((cur + COPY.length - 1) % COPY.length); });
  root.querySelector('.u237-re').addEventListener('click', function () { show(cur, true); });
  requestAnimationFrame(function () { show(0); });

pendingCleanup.push(()=>clearTimeout(t1));
}
/* Lucian UX/UI Prompt #380 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#380 */
function pendingMount380(root){
  
  var r = root.querySelector('.u380-r'), face = root.querySelector('.u380-face'), lbs = root.querySelector('.u380-lbs'), ty = root.querySelector('.u380-ty');
  var mo = face.querySelector('.mo'), bl = face.querySelector('.br.l'), br = face.querySelector('.br.r'), el = face.querySelector('.ey.l'), er = face.querySelector('.ey.r'), cks = face.querySelectorAll('.ck');
  var ea = face.querySelector('.ea'), tg = face.querySelector('.tg'), mp = face.querySelector('.mp'), mc = face.querySelector('.mc');
  var cid = 'u380' + Math.random().toString(36).slice(2, 7); mc.id = cid; tg.setAttribute('clip-path', 'url(#' + cid + ')');
  var rm = !motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var LABELS=lang==='zh'?['需要帮助','有点困难','还可以','感觉不错','非常喜欢']:['Need help','A little hard','Okay','Good','Loved it'];
  lbs.innerHTML = LABELS.map(function (l) { return '<span></span>'; }).join('');
  Array.prototype.forEach.call(lbs.children, function (s, i) { s.textContent = LABELS[i]; });
  var shown = 55, target = 55, raf = 0, lastStep = -1;
  function mix(a, b, t) { return a + (b - a) * t; }
  function hex(c1, c2, t) {
    var a = [parseInt(c1.slice(1, 3), 16), parseInt(c1.slice(3, 5), 16), parseInt(c1.slice(5, 7), 16)], b = [parseInt(c2.slice(1, 3), 16), parseInt(c2.slice(3, 5), 16), parseInt(c2.slice(5, 7), 16)];
    return 'rgb(' + a.map(function (v, i) { return Math.round(mix(v, b[i], t)); }).join(',') + ')';
  }
  function cl(x) { return Math.max(0, Math.min(1, x)); }
  function draw(v) {
    var t = v / 100;
    var tilt = t < 0.5 ? mix(9, 0, t / 0.5) : 0, by = 40 - Math.max(0, t - 0.5) * 12, arc = t > 0.5 ? -(t - 0.5) * 9 : 0;
    bl.setAttribute('d', 'M34 ' + (by - tilt).toFixed(1) + ' Q45 ' + (by + arc).toFixed(1) + ' 56 ' + (by + tilt).toFixed(1));
    br.setAttribute('d', 'M98 ' + (by - tilt).toFixed(1) + ' Q87 ' + (by + arc).toFixed(1) + ' 76 ' + (by + tilt).toFixed(1));
    var sq = cl((t - 0.6) / 0.2), happy = t >= 0.8;
    [el, er].forEach(function (e) { e.setAttribute('ry', mix(8, 2.2, sq).toFixed(2)); e.setAttribute('rx', mix(6, 7.5, sq).toFixed(2)); e.setAttribute('opacity', happy ? 0 : 1); });
    ea.setAttribute('opacity', happy ? 1 : 0);
    var curve = mix(-16, 14, cl(t / 0.68)), w = mix(20, 27, t), y = mix(98, 90, t), open = cl((t - 0.68) / 0.28);
    var cu = mix(curve, 6, open), clw = mix(cu, 46, open), wl = w + open * 3;
    var md = 'M' + (66 - wl).toFixed(1) + ' ' + y.toFixed(1) + ' Q66 ' + (y + cu).toFixed(1) + ' ' + (66 + wl).toFixed(1) + ' ' + y.toFixed(1) + ' C' + (66 + wl * 0.8).toFixed(1) + ' ' + (y + clw * 0.68).toFixed(1) + ' ' + (66 - wl * 0.8).toFixed(1) + ' ' + (y + clw * 0.68).toFixed(1) + ' ' + (66 - wl).toFixed(1) + ' ' + y.toFixed(1) + 'Z';
    mo.setAttribute('d', md); mp.setAttribute('d', md);
    tg.setAttribute('cy', (y + clw * 0.44).toFixed(1)); tg.setAttribute('rx', (wl * 0.46).toFixed(1)); tg.setAttribute('opacity', cl((open - 0.3) * 2.5).toFixed(2));
    cks.forEach(function (c) { c.setAttribute('opacity', Math.max(0, (t - 0.5) * 1.6).toFixed(2)); });
    root.style.setProperty('--bg', t < 0.5 ? hex('#FF8787', '#FFD43B', t * 2) : hex('#FFD43B', '#69DB7C', (t - 0.5) * 2));
    var step = Math.min(4, Math.floor(t * 5));
    if (step !== lastStep) {
      lastStep = step;
      Array.prototype.forEach.call(lbs.children, function (s) { s.style.transform = 'translateY(' + (-26 * step) + 'px)'; });
      r.setAttribute('aria-valuetext', LABELS[step]);
    }
  }
  function tick() {
    raf = 0;
    if (!root.isConnected) return;
    shown += (target - shown) * 0.25;
    if (Math.abs(target - shown) < 0.2) shown = target; else raf = requestAnimationFrame(tick);
    draw(shown);
  }
  r.addEventListener('input', function () { target = +r.value; if (rm) { shown = target; draw(shown); } else if (!raf) raf = requestAnimationFrame(tick); });
  root.querySelector('.u380-send').addEventListener('click', function () {
    data.lessonFeelings??=[];data.lessonFeelings.push({value:+r.value,at:new Date().toISOString(),from:role});if(!save()){data.lessonFeelings.pop();return;}ty.textContent=L('学习感受已保存在本机','Learning feedback saved locally');
    root.classList.remove('is-sent'); void root.offsetWidth; root.classList.add('is-sent');
    if (!rm && face.animate) face.animate([{ transform: 'none' }, { transform: 'translateY(8px) rotate(-3deg)', offset: 0.3 }, { transform: 'translateY(-4px)', offset: 0.6 }, { transform: 'translateY(6px)', offset: 0.8 }, { transform: 'none' }], { duration: 900, easing: 'ease-in-out' });
  });
  draw(55);

pendingCleanup.push(()=>cancelAnimationFrame(raf));
}
/* Lucian UX/UI Prompt #023 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#023 */
function pendingMount023(root){
  
  var sws = Array.prototype.slice.call(root.querySelectorAll('.u023-sw'));
  var more = root.querySelector('.u023-more');
  var mail = root.querySelector('.u023-mail');
  var opts = Array.prototype.slice.call(root.querySelectorAll('.u023-opt'));
  var pill = root.querySelector('.u023-pill');
  var badge = root.querySelector('.u023-badge');
  var all = root.querySelector('.u023-all');
  var rm = !motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var freq=data.notificationPrefs?.freq??1;opts.forEach((o,i)=>o.setAttribute('aria-checked',String(i===freq)));pill.style.setProperty('--i',freq);
  function setSw(sw, on) {
    sw.setAttribute('aria-checked', String(on));
    sw.closest('.u023-item').classList.toggle('is-off', !on);
    if (sw.hasAttribute('data-more')) {
      more.classList.toggle('is-open', on);
      mail.textContent = on ? opts[freq].textContent + L(' · 下次打开平台时提示',' · reminder when opening the platform') : L('关','Off');
      opts.forEach(function (o) { o.tabIndex = on && o.getAttribute('aria-checked') === 'true' ? 0 : -1; });
    }
    var n = sws.filter(function (s) { return s.getAttribute('aria-checked') === 'true'; }).length;
    badge.textContent = n ? n + L(' 项开启',' on') : L('全部关闭','All off');data.notificationPrefs={switches:sws.map(s=>s.getAttribute('aria-checked')==='true'),freq};save();
  }
  sws.forEach(function (sw) {
    setSw(sw, sw.getAttribute('aria-checked') === 'true');
    sw.addEventListener('click', function () { setSw(sw, sw.getAttribute('aria-checked') !== 'true'); });
  });
  function pick(i, focus) {
    freq = i;
    opts.forEach(function (o, k) { o.setAttribute('aria-checked', String(k === i)); o.tabIndex = k === i ? 0 : -1; });
    pill.style.setProperty('--i', i);
    mail.textContent = opts[i].textContent + L(' · 下次打开平台时提示',' · reminder when opening the platform');
    data.notificationPrefs={switches:sws.map(s=>s.getAttribute('aria-checked')==='true'),freq};save();if(focus)opts[i].focus();
  }
  opts.forEach(function (o, i) {
    o.addEventListener('click', function () { pick(i); });
    o.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); pick((i + d + 3) % 3, true); }
    });
  });
  all.addEventListener('click', function () {
    sws.forEach(function (sw, i) {
      setTimeout(function () { if (root.isConnected) setSw(sw, false); }, rm ? 0 : i * 120);
    });
  });

}
/* Lucian UX/UI Prompt #331 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#331 */
function pendingMount331(root){
  
  var wh = root.querySelector('.u331-wh'), g = wh.querySelector('.u331-rot'), pt = root.querySelector('.u331-pt'), go = root.querySelector('.u331-go'), rs = root.querySelector('.u331-rs');
  var rm = !motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SEG=lang==='zh'?['问好','数数','水果','感谢','再见','我喜欢','介绍自己','复习']:['Greet','Count','Fruit','Thanks','Goodbye','I like','Introduce','Review'];
  var COL = ['#FF6B6B', '#495057', '#FCC419', '#51CF66', '#868E96', '#4DABF7', '#F783AC', '#9775FA'], N = 8, R = 112;
  var h = '';
  SEG.forEach(function (s, i) {
    var a0 = (i / N) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / N) * 2 * Math.PI - Math.PI / 2, am = (a0 + a1) / 2;
    h += '<path class="u331-s" d="M0 0 L' + (Math.cos(a0) * R).toFixed(2) + ' ' + (Math.sin(a0) * R).toFixed(2) + ' A' + R + ' ' + R + ' 0 0 1 ' + (Math.cos(a1) * R).toFixed(2) + ' ' + (Math.sin(a1) * R).toFixed(2) + ' Z" fill="' + COL[i] + '" stroke="#fff" stroke-width="2"/>';
    h += '<text transform="rotate(' + (am * 180 / Math.PI + 90).toFixed(2) + ') translate(0 -74)" text-anchor="middle" font-size="13" font-weight="900" fill="#fff" font-family="system-ui,-apple-system,sans-serif">' + s + '</text>';
  });
  for (var k = 0; k < N; k++) { var a = (k / N) * 2 * Math.PI - Math.PI / 2; h += '<circle cx="' + (Math.cos(a) * (R - 6)).toFixed(2) + '" cy="' + (Math.sin(a) * (R - 6)).toFixed(2) + '" r="3" fill="#FFF3BF"/>'; }
  h += '<circle r="' + (R + 4) + '" fill="none" stroke="#FFD43B" stroke-width="8"/><circle r="22" fill="#fff"/><circle r="12" fill="#FCC419"/>';
  g.innerHTML = h;
  var segs = g.querySelectorAll('.u331-s');
  var ang = 0, vel = 0, flap = 0, raf = 0, last = 0, spinning = false, lastSeg = 0;
  function apply() { g.setAttribute('transform', 'rotate(' + ang.toFixed(2) + ')'); pt.style.transform = 'rotate(' + flap.toFixed(1) + 'deg)'; }
  function under() { var a = ((-ang % 360) + 360) % 360; return Math.floor(a / (360 / N)) % N; }
  function frame(now) {
    raf = 0;
    if (!root.isConnected) return;
    var dt = Math.min(0.033, Math.max(0, (now - last) / 1000)); last = now;
    if (!drag) {
      vel *= Math.pow(0.42, dt); if (Math.abs(vel) < 260) vel -= Math.sign(vel) * 60 * dt;
      ang += vel * dt;
    }
    var seg = Math.floor(ang / (360 / N));
    if (seg !== lastSeg) { flap = Math.max(-28, Math.min(28, -Math.sign(vel || 1) * Math.min(28, 8 + Math.abs(vel) / 40))); lastSeg = seg; }
    flap *= Math.pow(0.0005, dt);
    apply();
    if (!drag && spinning && Math.abs(vel) < 6) { spinning = false; vel = 0; finish(); }
    if (drag || spinning || Math.abs(flap) > 0.3) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function finish() {
    var i = under();
    [].forEach.call(segs, function (s, j) { s.style.filter = j === i ? 'brightness(1.25) drop-shadow(0 0 6px #fff)' : 'brightness(.75)'; });
    rs.textContent=L('中文挑战：','Mandarin challenge: ')+SEG[i];pendingWheelResult(i,root); rs.classList.add('is-on');
  }
  function start(v) {
    [].forEach.call(segs, function (s) { s.style.filter = ''; }); rs.classList.remove('is-on');
    if (rm) { ang += Math.sign(v) * (720 + Math.random() * 360); apply(); finish(); return; }
    vel = v; spinning = true; kick();
  }
  go.addEventListener('click', function () { if (spinning) return; start(900 + Math.random() * 500); });
  var drag = null;
  function angAt(e) { var r = wh.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; }
  wh.addEventListener('pointerdown', function (e) { drag = { la: angAt(e), hist: [[performance.now(), ang]] }; spinning = false; vel = 0; rs.classList.remove('is-on'); [].forEach.call(segs, function (s) { s.style.filter = ''; }); try { wh.setPointerCapture(e.pointerId); } catch (_) {} kick(); });
  wh.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var a = angAt(e), d = a - drag.la; if (d > 180) d -= 360; if (d < -180) d += 360;
    drag.la = a; ang += d; drag.hist.push([performance.now(), ang]); if (drag.hist.length > 40) drag.hist.shift(); if (rm) apply();
  });
  function end() {
    if (!drag) return;
    var h2 = drag.hist, now = performance.now(), j = h2.length - 1; while (j > 0 && now - h2[j][0] < 120) j--;
    var v = (ang - h2[j][1]) / Math.max(0.05, (now - h2[j][0]) / 1000); drag = null;
    if (Math.abs(v) > 120) start(Math.max(-1800, Math.min(1800, v * 1.3))); else kick();
  }
  wh.addEventListener('pointerup', end); wh.addEventListener('pointercancel', end);
  apply();

pendingCleanup.push(()=>cancelAnimationFrame(raf));
}
/* Lucian UX/UI Prompt #097 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#097 */
function pendingMount097(root){
  
  var svg = root.querySelector('svg'), center = root.querySelector('.u097-c'), cs = center.querySelector('small'), cb = center.querySelector('b'), cp = center.querySelector('span'), lg = root.querySelector('.u097-lg');
  var rm = !motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var D=pendingProgressData();
  var R = 80, C = 2 * Math.PI * R, GAP = 3;
  var on = D.map(function () { return true; }), fr = D.map(function () { return 0; }), act = -1, tw = 0, shownTotal = 0, cnt = 0;
  var segs = D.map(function (d, i) {
    var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('class', 'u097-sg'); c.setAttribute('cx', 108); c.setAttribute('cy', 108); c.setAttribute('r', R);
    c.style.stroke = d[2];
    c.addEventListener('pointerenter', function () { focus(i); });
    c.addEventListener('click', function () { toggle(i); });
    svg.appendChild(c);
    return c;
  });
  var items = D.map(function (d, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'u097-it'; b.style.setProperty('--c', d[2]); b.setAttribute('aria-pressed', 'true');
    b.innerHTML = '<i aria-hidden="true"></i><span></span><small></small>';
    b.querySelector('span').textContent = d[0];
    b.querySelector('small').textContent = String(d[1]);
    b.setAttribute('aria-label', d[0] + ' '+d[1] + ', included');
    b.addEventListener('pointerenter', function () { focus(i); });
    b.addEventListener('focus', function () { focus(i); });
    b.addEventListener('click', function () { toggle(i); });
    lg.appendChild(b);
    return b;
  });
  svg.addEventListener('pointerleave', function () { focus(-1); });
  lg.addEventListener('pointerleave', function () { if (!lg.contains(document.activeElement)) focus(-1); });
  lg.addEventListener('focusout', function (e) { if (!lg.contains(e.relatedTarget)) focus(-1); });
  function total() { return D.reduce(function (s, d, i) { return s + (on[i] ? d[1] : 0); }, 0); }
  function won(v) { return String(Math.round(v)); }
  function paint() {
    var acc = 0;
    segs.forEach(function (c, i) {
      var len = fr[i] * C, vis = Math.max(0, len - GAP);
      c.setAttribute('stroke-dasharray', vis.toFixed(2) + ' ' + C.toFixed(2));
      c.setAttribute('stroke-dashoffset', (-acc - GAP / 2).toFixed(2));
      var mid = (acc + len / 2) / C * Math.PI * 2;
      c.style.transform = i === act && on[i] ? 'translate(' + (Math.cos(mid) * 7).toFixed(2) + 'px,' + (Math.sin(mid) * 7).toFixed(2) + 'px)' : '';
      acc += len;
    });
  }
  function morph(stagger) {
    cancelAnimationFrame(tw);
    var t = total(), to = D.map(function (d, i) { return on[i]&&t ? d[1] / t : 0; }), from = fr.slice(), t0 = performance.now(), dur = rm ? 1 : stagger ? 1100 : 600;
    (function f(n) {
      if (!root.isConnected) return;
      var k = Math.min(1, (n - t0) / dur);
      fr = from.map(function (v, i) {
        var kk = stagger ? Math.max(0, Math.min(1, (k - i * 0.1) / 0.6)) : k;
        var e = kk < .5 ? 4 * kk * kk * kk : 1 - Math.pow(-2 * kk + 2, 3) / 2;
        return v + (to[i] - v) * e;
      });
      paint();
      if (k < 1) tw = requestAnimationFrame(f);
    })(t0);
  }
  function rollTotal(to) {
    var from = shownTotal, t0 = performance.now(), dur = rm ? 1 : 600, my = ++cnt;
    (function f(n) {
      if (!root.isConnected || my !== cnt || act >= 0) return;
      var k = Math.min(1, (n - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      shownTotal = from + (to - from) * e; cb.textContent = won(shownTotal);
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }
  function label() {
    center.classList.remove('sw'); void center.offsetWidth; center.classList.add('sw');
    if (act >= 0 && on[act]) {
      cs.textContent = D[act][0]; cb.textContent = won(D[act][1]);
      cp.textContent = Math.round(D[act][1] / (total()||1) * 100) + L('% 当前所选','% of selected');
    } else {
      var n = on.filter(Boolean).length;
      cs.textContent = n === D.length ? L('作业数量','Assignments') : n + ' selected';
      cb.textContent = won(shownTotal); cp.textContent = n === D.length ? L('来自本机作业状态','From local assignment states') : 'of ' + won(D.reduce(function (s, d) { return s + d[1]; }, 0)) + ' total';
      rollTotal(total());
    }
  }
  function focus(i) {
    if (i === act) return;
    act = i;
    root.classList.toggle('has', i >= 0 && on[i]);
    segs.forEach(function (c, k) { c.classList.toggle('on', k === i && on[k]); });
    items.forEach(function (b, k) { b.classList.toggle('on', k === i); });
    paint(); label();
  }
  function toggle(i) {
    if (on[i] && on.filter(Boolean).length === 1) { if(!rm)items[i].animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], { duration: 300 }); return; }
    on[i] = !on[i];
    items[i].setAttribute('aria-pressed', String(on[i]));
    items[i].setAttribute('aria-label', D[i][0] + ' '+D[i][1] + ', ' + (on[i] ? 'included' : 'excluded'));
    morph(false);
    act = -2; focus(on[i] ? i : -1);
  }
  shownTotal = 0; label();
  morph(!rm);

pendingCleanup.push(()=>{cancelAnimationFrame(tw);cnt++});
}
const pendingParts={"410": "<div class=\"ux u410\">\n  <div class=\"u410-s\">\n    <div class=\"u410-hd\"><svg class=\"u410-ck\" viewBox=\"0 0 64 64\" aria-hidden=\"true\"></svg><b>Cookie settings</b></div>\n    <label class=\"u410-r is-lock\" data-k=\"0\"><span>Essential</span><input type=\"checkbox\" role=\"switch\" checked disabled aria-label=\"Essential cookies, always on\"><i class=\"u410-tr\" aria-hidden=\"true\"><b style=\"transform:translateX(16px)\"><svg viewBox=\"0 0 10 10\"><rect x=\"2\" y=\"4.4\" width=\"6\" height=\"4.4\" rx=\"1\" fill=\"#6B6880\" stroke=\"none\"/><path d=\"M3.4 4.6V3.4a1.6 1.6 0 0 1 3.2 0v1.2\"/></svg></b></i></label>\n    <label class=\"u410-r\" data-k=\"1\"><span>Analytics</span><input type=\"checkbox\" role=\"switch\"><i class=\"u410-tr\" aria-hidden=\"true\"><b></b></i></label>\n    <label class=\"u410-r\" data-k=\"2\"><span>Marketing</span><input type=\"checkbox\" role=\"switch\"><i class=\"u410-tr\" aria-hidden=\"true\"><b></b></i></label>\n    <label class=\"u410-r\" data-k=\"3\"><span>Functional</span><input type=\"checkbox\" role=\"switch\"><i class=\"u410-tr\" aria-hidden=\"true\"><b></b></i></label>\n    <button type=\"button\" class=\"u410-go\"><span>Save</span><span aria-hidden=\"true\"><svg viewBox=\"0 0 16 16\"><path d=\"M3.5 8.5l3 3 6-6.5\"/></svg>Saved</span></button>\n  </div>\n  <p class=\"u410-live\" role=\"status\"></p>\n</div>", "428": "<div class=\"ux u428\">\n  <div class=\"u428-cd\">\n    <form class=\"u428-fm\" novalidate>\n      <div class=\"u428-r2\">\n        <div class=\"u428-f\"><label data-for=\"nm\">Name</label><input class=\"u428-in u428-nm\" type=\"text\" autocomplete=\"name\" placeholder=\"Jane Doe\" required></div>\n        <div class=\"u428-f\"><label data-for=\"em\">Email</label><input class=\"u428-in u428-em\" type=\"email\" inputmode=\"email\" autocomplete=\"email\" placeholder=\"you@mail.com\" required></div>\n      </div>\n      <div class=\"u428-f\"><label data-for=\"tx\">Message</label><textarea class=\"u428-in u428-tx\" placeholder=\"Ask us anything\" required></textarea></div>\n      <button class=\"u428-go\" type=\"submit\">Send</button>\n      <p class=\"u428-er\" role=\"alert\"></p>\n    </form>\n    <div class=\"u428-env\" aria-hidden=\"true\">\n      <svg class=\"u428-bk\" viewBox=\"0 0 132 90\" preserveAspectRatio=\"none\"><path d=\"M0 0 60 48 0 90z\" fill=\"#F7E6C8\"/><path d=\"M132 0 72 48 132 90z\" fill=\"#F7E6C8\"/><path d=\"M0 90 66 42 132 90z\" fill=\"#FBEDD5\"/><path d=\"M0 90 66 42 132 90\" fill=\"none\" stroke=\"#E2C595\" stroke-width=\"1\"/></svg>\n      <div class=\"u428-flap\"><svg viewBox=\"0 0 132 56\" preserveAspectRatio=\"none\"><path d=\"M0 0 66 54 132 0z\" fill=\"#F1D9AE\"/><path d=\"M0 0 66 54 132 0\" fill=\"none\" stroke=\"#DDBB84\" stroke-width=\"1\"/></svg></div>\n      <svg class=\"u428-seal\" viewBox=\"0 0 20 20\"><circle cx=\"10\" cy=\"10\" r=\"9\" fill=\"#E5484D\"/><path d=\"M10 14.2c-2.7-1.7-4-3-4-4.5 0-1 .8-1.8 1.8-1.8.9 0 1.7.5 2.2 1.3.5-.8 1.3-1.3 2.2-1.3 1 0 1.8.8 1.8 1.8 0 1.5-1.3 2.8-4 4.5z\" fill=\"#fff\"/></svg>\n    </div>\n  </div>\n  <div class=\"u428-ok\" role=\"status\">\n    <svg class=\"u428-ck\" viewBox=\"0 0 52 52\" aria-hidden=\"true\"><circle cx=\"26\" cy=\"26\" r=\"24\"/><path d=\"m16.5 26.5 6.5 6.5 12.5-14\"/></svg>\n    <b>Sent</b>\n    <p>We usually reply within one business day</p>\n    <button class=\"u428-again\" type=\"button\" tabindex=\"-1\">Write another</button>\n  </div>\n</div>", "432": "<div class=\"ux u432\">\n  <div class=\"u432-dz\" tabindex=\"0\" role=\"button\" aria-label=\"Upload a file\">\n    <div class=\"u432-idle\">\n      <span class=\"u432-ar\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 16V5M7 9.5 12 4.5l5 5\"/><path d=\"M5 15v2.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V15\"/></svg></span>\n      <b>Drop a file here</b><b aria-hidden=\"true\">Let go to upload</b>\n      <small>or <button type=\"button\" class=\"u432-br\" tabindex=\"-1\">browse</button> · up to 10 MB</small>\n    </div>\n    <div class=\"u432-up\" aria-hidden=\"true\">\n      <div class=\"u432-st\">\n        <svg class=\"u432-ring\" viewBox=\"0 0 100 100\"><circle class=\"tk\" cx=\"50\" cy=\"50\" r=\"46\"/><circle class=\"pg\" cx=\"50\" cy=\"50\" r=\"46\"/></svg>\n        <svg class=\"u432-doc\" viewBox=\"0 0 50 62\"><path class=\"pp\" d=\"M6 1h26l15 15v39a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V7a6 6 0 0 1 6-6z\"/><path class=\"fd\" d=\"M32 1v10a5 5 0 0 0 5 5h10z\"/><rect class=\"ln\" x=\"9\" y=\"22\" width=\"24\" height=\"3\" rx=\"1.5\"/><rect class=\"ln\" x=\"9\" y=\"29\" width=\"30\" height=\"3\" rx=\"1.5\"/><rect class=\"tg\" x=\"-4\" y=\"40\" width=\"28\" height=\"14\" rx=\"3.5\"/><text x=\"10\" y=\"50\" text-anchor=\"middle\">PDF</text></svg>\n        <span class=\"u432-ok\"><svg viewBox=\"0 0 24 24\"><path d=\"m5 12.5 4.5 4.5L19 7.5\"/></svg></span>\n      </div>\n      <p class=\"u432-nm\"></p>\n    </div>\n    <input class=\"u432-file\" type=\"file\" tabindex=\"-1\" aria-hidden=\"true\">\n  </div>\n  <p class=\"u432-live\" role=\"status\"></p>\n</div>", "440": "<div class=\"ux u440\">\n  <div class=\"u440-ill\" aria-hidden=\"true\">\n    <svg class=\"u440-il\" viewBox=\"0 0 160 120\">\n      <ellipse class=\"sh\" cx=\"80\" cy=\"116\" rx=\"50\" ry=\"5\"/>\n      <path class=\"sp\" d=\"M138 22l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8z\"/>\n      <path class=\"sp\" d=\"M20 40l1.4 3.4 3.4 1.4-3.4 1.4-1.4 3.4-1.4-3.4-3.4-1.4 3.4-1.4z\"/>\n      <path class=\"sp\" d=\"M128 70l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z\"/>\n      <g class=\"fol\">\n        <path class=\"bk\" d=\"M28 34a8 8 0 0 1 8-8h22a6 6 0 0 1 4.6 2.2l4.6 5.8H124a8 8 0 0 1 8 8v58a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8z\"/>\n        <g class=\"doc\"><rect class=\"p\" x=\"50\" y=\"24\" width=\"60\" height=\"58\" rx=\"6\"/><rect class=\"hd\" x=\"57\" y=\"31\" width=\"20\" height=\"5\" rx=\"2.5\"/><rect class=\"ln\" x=\"57\" y=\"42\" width=\"44\" height=\"3.5\" rx=\"1.75\"/><rect class=\"ln\" x=\"57\" y=\"50\" width=\"36\" height=\"3.5\" rx=\"1.75\"/></g>\n        <path class=\"fr\" d=\"M22 56a8 8 0 0 1 8-8h100a8 8 0 0 1 8 8.6l-4.4 44a8 8 0 0 1-8 7.4H34.4a8 8 0 0 1-8-7.4z\"/>\n        <path class=\"fh\" d=\"M30 48h100a8 8 0 0 1 8 8.6l-.3 3H22.1l-.1-3.6A8 8 0 0 1 30 48z\"/>\n      </g>\n    </svg>\n    <span class=\"u440-burst\"><i style=\"--a:-60deg;--c:var(--ux-warn)\"></i><i style=\"--a:-25deg;--c:var(--ux-mint)\"></i><i style=\"--a:10deg;--c:var(--ux-accent-2)\"></i><i style=\"--a:45deg;--c:var(--ux-warn)\"></i><i style=\"--a:-95deg;--c:var(--ux-accent)\"></i><i style=\"--a:80deg;--c:var(--ux-mint)\"></i></span>\n  </div>\n  <div class=\"u440-h\"><b></b><b aria-hidden=\"true\"></b></div>\n  <button type=\"button\" class=\"u440-go\"></button>\n  <p class=\"u440-live\" role=\"status\"></p>\n</div>", "439": "<div class=\"ux u439 is-loading\">\n  <article class=\"u439-c\" aria-busy=\"true\">\n    <div class=\"u439-real\">\n      <div class=\"u439-im\" style=\"--d:0s\"><div class=\"u439-art\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i></div></div>\n      <div class=\"u439-tx\" style=\"--d:.12s\"><div class=\"u439-tg\">Design</div><div class=\"u439-tt\">Start dark mode colors with contrast</div></div>\n      <div class=\"u439-mt\" style=\"--d:.22s;padding:0 6px 4px;margin-top:0\"><span class=\"u439-av\" aria-hidden=\"true\"></span>Seoyeon Han · 4 min</div>\n    </div>\n    <div class=\"u439-sk\" aria-hidden=\"true\">\n      <i class=\"u439-im\" style=\"--d:0s\"></i>\n      <div class=\"u439-tx\" style=\"--d:.12s\"><i class=\"a\"></i><i class=\"b\"></i><i class=\"c\"></i></div>\n      <div class=\"u439-mt\" style=\"--d:.22s;padding:0 6px 4px;margin-top:0\"><i></i><i></i></div>\n    </div>\n  </article>\n  <button type=\"button\" class=\"u439-rl\" aria-label=\"Reload\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M19.5 12a7.5 7.5 0 1 1-2.2-5.3L19.5 9\"/><path d=\"M19.5 4.5V9H15\"/></svg></button>\n  <p class=\"u439-live\" role=\"status\"></p>\n</div>", "408": "<div class=\"ux u408\">\n  <div class=\"u408-w\">\n    <button type=\"button\" class=\"u408-av\" aria-label=\"Open account menu\" aria-haspopup=\"menu\" aria-expanded=\"false\">\n      <svg viewBox=\"0 0 46 46\" aria-hidden=\"true\"><path d=\"M7 46c1.6-8.6 7.6-13 16-13s14.4 4.4 16 13z\" fill=\"#6366F1\"/><path d=\"M19.6 29h6.8v5.4a3.4 3.4 0 0 1-6.8 0z\" fill=\"#E9B08C\"/><circle cx=\"23\" cy=\"21\" r=\"9\" fill=\"#F6C6A4\"/><path d=\"M13.6 21.6c-.8-7 3.6-11.6 9.6-11.6s10.2 4.4 9.4 11c-3-.6-5.8-2.6-7.4-5.2-2.6 3.2-7 5.2-11.6 5.8z\" fill=\"#2B2238\"/><circle cx=\"19.6\" cy=\"22.6\" r=\"1\" fill=\"#2B2238\"/><circle cx=\"26.4\" cy=\"22.6\" r=\"1\" fill=\"#2B2238\"/><path d=\"M20.8 25.8c1.3 1 3.1 1 4.4 0\" fill=\"none\" stroke=\"#2B2238\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><circle cx=\"17.4\" cy=\"25\" r=\"1.4\" fill=\"#F49B8A\" opacity=\".55\"/><circle cx=\"28.6\" cy=\"25\" r=\"1.4\" fill=\"#F49B8A\" opacity=\".55\"/></svg>\n    </button>\n    <span class=\"u408-dot\" aria-hidden=\"true\"></span>\n    <div class=\"u408-m\" role=\"menu\" aria-label=\"Account menu\">\n      <div class=\"u408-hd\" style=\"--i:0\"><b>Seoyeon Kim</b><span>seoyeon@lucian.kr</span></div>\n      <button type=\"button\" class=\"u408-it\" role=\"menuitem\" tabindex=\"-1\" style=\"--i:1\"><svg viewBox=\"0 0 18 18\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"6.2\" r=\"3.2\"/><path d=\"M3 16c.6-3.2 3-5 6-5s5.4 1.8 6 5\"/></svg><span>Profile</span></button>\n      <button type=\"button\" class=\"u408-it\" role=\"menuitem\" tabindex=\"-1\" style=\"--i:2\"><svg viewBox=\"0 0 18 18\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"9\" r=\"2.4\"/><path d=\"M9 1.8v2M9 14.2v2M1.8 9h2M14.2 9h2M3.9 3.9l1.4 1.4M12.7 12.7l1.4 1.4M3.9 14.1l1.4-1.4M12.7 5.3l1.4-1.4\"/></svg><span>Settings</span></button>\n      <button type=\"button\" class=\"u408-it\" role=\"menuitem\" tabindex=\"-1\" style=\"--i:3\"><svg viewBox=\"0 0 18 18\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"9\" r=\"7\"/><path d=\"M7 7a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.3v.4\"/><path d=\"M9 12.8v.1\"/></svg><span>Help</span></button>\n      <div class=\"u408-hr\" role=\"separator\" style=\"--i:4\"></div>\n      <button type=\"button\" class=\"u408-it is-out\" role=\"menuitem\" tabindex=\"-1\" style=\"--i:5\"><svg viewBox=\"0 0 18 18\" aria-hidden=\"true\"><path d=\"M7 3H4.5A1.5 1.5 0 0 0 3 4.5v9A1.5 1.5 0 0 0 4.5 15H7\"/><path d=\"M11.5 12.5 15 9l-3.5-3.5M15 9H7.5\"/></svg><span>Log out</span></button>\n    </div>\n  </div>\n</div>", "462": "<div class=\"ux u462\">\n  <div class=\"u462-tr\">\n    <i class=\"u462-fill\"></i>\n    <span class=\"u462-lb u462-sh\" aria-hidden=\"true\">Slide to pay</span>\n    <span class=\"u462-lb u462-ok\" aria-hidden=\"true\">Paid</span>\n    <div class=\"u462-th\" role=\"slider\" tabindex=\"0\" aria-label=\"Slide to pay\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"0\">\n      <svg class=\"u462-ar\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m9 6 6 6-6 6\"/><path d=\"m4 7 5 5-5 5\" transform=\"translate(-1 0)\"/></svg>\n      <svg class=\"u462-ck\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m5.5 12.5 4.5 4.5 8.5-9.5\"/></svg>\n    </div>\n    <i class=\"u462-ring\"></i>\n  </div>\n  <p class=\"u462-live\" role=\"status\"></p>\n</div>", "477": "<div class=\"ux u477\">\n  <div class=\"u477-msg\">\n    <span class=\"u477-av\" aria-hidden=\"true\">S</span>\n    <div class=\"u477-bb\">Dinner together tonight?<ul class=\"u477-rx\" aria-label=\"Reactions\"></ul></div>\n  </div>\n  <div class=\"u477-pk\" role=\"group\" aria-label=\"Emoji picker\">\n    <label class=\"u477-sr\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m15.5 15.5 4.5 4.5\"/></svg><input class=\"u477-q\" type=\"search\" autocomplete=\"off\" spellcheck=\"false\"></label>\n    <div class=\"u477-rc\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/></svg><div class=\"u477-rl\" role=\"group\" aria-label=\"Recently used\"></div></div>\n    <div class=\"u477-tabs\" role=\"tablist\" aria-label=\"Categories\">\n      <span class=\"u477-ind\" aria-hidden=\"true\"></span>\n      <button type=\"button\" class=\"u477-tab\" role=\"tab\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M8.5 14.2a4.2 4.2 0 0 0 7 0\"/><path d=\"M9.2 9.6v.6M14.8 9.6v.6\"/></svg></button>\n      <button type=\"button\" class=\"u477-tab\" role=\"tab\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 11.5V6a1.5 1.5 0 0 1 3 0v5M11 10.5V4.6a1.5 1.5 0 0 1 3 0v6M14 10.5V6.2a1.5 1.5 0 0 1 3 0v7.3c0 3.9-2.6 6.5-6 6.5-2.4 0-3.9-1.2-5.2-3.2L4.2 14a1.5 1.5 0 0 1 2.4-1.8L8 13.6\"/></svg></button>\n      <button type=\"button\" class=\"u477-tab\" role=\"tab\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 19.5s-7.5-4.4-7.5-9.8A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.3c0 5.4-7.5 9.8-7.5 9.8Z\"/></svg></button>\n      <button type=\"button\" class=\"u477-tab\" role=\"tab\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5.5 9.5h11v4.5a5.5 5.5 0 0 1-11 0Z\"/><path d=\"M16.5 10.5h1.2a2.3 2.3 0 0 1 0 4.6h-1.6M8.5 3.8c-.8 1 .8 1.6 0 2.8M12 3.8c-.8 1 .8 1.6 0 2.8\"/></svg></button>\n      <button type=\"button\" class=\"u477-tab\" role=\"tab\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 3.5c-2.3 2.3-3.4 5.1-3.4 8.5s1.1 6.2 3.4 8.5M12 3.5c2.3 2.3 3.4 5.1 3.4 8.5s-1.1 6.2-3.4 8.5M3.8 9.5h16.4M3.8 14.5h16.4\"/></svg></button>\n    </div>\n    <div class=\"u477-g\" role=\"tabpanel\"></div>\n  </div>\n  <p class=\"u477-live\" role=\"status\"></p>\n</div>", "457": "<div class=\"ux u457\">\n  <div class=\"u457-p\" data-s=\"idle\">\n    <div class=\"u457-rec\" aria-hidden=\"true\"><i class=\"u457-dot\"></i><span class=\"u457-tm\">0:00</span><span class=\"u457-wv\"></span></div>\n    <p class=\"u457-tx\" aria-hidden=\"true\"></p>\n    <button type=\"button\" class=\"u457-b\" aria-label=\"Voice input\"><svg class=\"u457-mic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"9\" y=\"3\" width=\"6\" height=\"11.5\" rx=\"3\"/><path d=\"M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21\"/></svg><i class=\"u457-sq\" aria-hidden=\"true\"></i></button>\n  </div>\n  <p class=\"u457-live\" role=\"status\"></p>\n</div>", "469": "<div class=\"ux u469\">\n  <div class=\"u469-bk\" role=\"group\" aria-label=\"Jeju travel journal\">\n    <i class=\"u469-cv\"></i>\n    <div class=\"u469-pg l\"></div>\n    <div class=\"u469-pg r\"></div>\n    <i class=\"u469-cs r\"></i><i class=\"u469-cs l\"></i>\n    <button type=\"button\" class=\"u469-hit u469-prev\" aria-label=\"Previous page\" disabled></button>\n    <button type=\"button\" class=\"u469-hit u469-next\" aria-label=\"Next page\"></button>\n  </div>\n  <div class=\"u469-src\" aria-hidden=\"true\">\n    <div class=\"u469-pc l\"><span class=\"u469-ph\" style=\"--u469-r:-2deg\"><i class=\"u469-tp\" style=\"--u469-t:#9FE0C8\"></i><svg viewBox=\"0 0 100 70\"><rect width=\"100\" height=\"70\" fill=\"#CFE6FF\"/><circle cx=\"78\" cy=\"17\" r=\"7\" fill=\"#FFD56B\"/><g fill=\"#FFFFFF\" opacity=\".9\"><ellipse cx=\"18\" cy=\"17\" rx=\"9\" ry=\"3\"/><ellipse cx=\"25\" cy=\"14.5\" rx=\"6\" ry=\"3\"/></g><path d=\"M0 60 26 28c4-5 9-6 13-2l12 10c4-3 9-3 13 0l36 22v12H0z\" fill=\"#7E9C86\"/><path d=\"M26 28c4-5 9-6 13-2l5 4-5 2-4-3-4 4-4-2-6 4z\" fill=\"#FFFFFF\"/><path d=\"M0 63c22-9 44-9 62-3s28 3 38-1v11H0z\" fill=\"#557F62\"/><g fill=\"#3F6A4D\"><path d=\"M12 62l4-9 4 9z\"/><path d=\"M19 61l3-7 3 7z\"/><path d=\"M84 61l4-9 4 9z\"/></g></svg></span><b>Hallasan</b><small>5 a.m. on the Yeongsil trail</small><em>1</em></div>\n    <div class=\"u469-pc r\"><span class=\"u469-ph\" style=\"--u469-r:2.2deg\"><i class=\"u469-tp\" style=\"--u469-t:#FFC6D3\"></i><svg viewBox=\"0 0 100 70\"><rect width=\"100\" height=\"70\" fill=\"#FFF0D6\"/><path d=\"M4 12c24 8 50 6 92-4\" fill=\"none\" stroke=\"#8B5E3C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><g fill=\"#4E9E5A\"><path d=\"M24 15c-5-8-15-7-18-1 6 4 12 5 18 1z\"/><path d=\"M50 14c2-9 12-11 17-6-4 6-10 8-17 6z\"/><path d=\"M78 9c-3-7 2-12 8-12 1 6-2 10-8 12z\"/><path d=\"M40 17c-1 8-9 12-15 9 2-6 8-9 15-9z\"/></g><path d=\"M34 18v8M58 15v6M76 11v20\" stroke=\"#6E4A2C\" stroke-width=\"1.4\"/><circle cx=\"34\" cy=\"38\" r=\"12.5\" fill=\"#FF9A2E\"/><circle cx=\"58\" cy=\"33\" r=\"11.5\" fill=\"#FFA63A\"/><circle cx=\"76\" cy=\"48\" r=\"10.5\" fill=\"#FF922A\"/><g fill=\"#FFD08F\" opacity=\".9\"><circle cx=\"29.5\" cy=\"33.5\" r=\"3.2\"/><circle cx=\"54\" cy=\"29\" r=\"2.8\"/><circle cx=\"72.5\" cy=\"44.5\" r=\"2.6\"/></g><g fill=\"#E07A12\" opacity=\".5\"><circle cx=\"38\" cy=\"43\" r=\".9\"/><circle cx=\"33\" cy=\"45\" r=\".8\"/><circle cx=\"62\" cy=\"38\" r=\".8\"/><circle cx=\"79\" cy=\"53\" r=\".8\"/></g></svg></span><b>Tangerine farm</b><small>₩5,000 a basket</small><em>2</em></div>\n    <div class=\"u469-pc l\"><span class=\"u469-ph\" style=\"--u469-r:1.8deg\"><i class=\"u469-tp\" style=\"--u469-t:#FFE08A\"></i><svg viewBox=\"0 0 100 70\"><rect width=\"100\" height=\"70\" fill=\"#DDF2FF\"/><path d=\"M10 36c6-6 16-6 22 0z\" fill=\"#6BAE96\"/><rect y=\"35\" width=\"100\" height=\"35\" fill=\"#45CBC2\"/><path d=\"M0 45h100v25H0z\" fill=\"#2FA3C4\"/><g stroke=\"#FFFFFF\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\" opacity=\".85\"><path d=\"M8 41q4-3 8 0t8 0\"/><path d=\"M44 50q4-3 8 0t8 0\"/><path d=\"M20 55q3-2 6 0\"/></g><path d=\"M0 58c26-8 52-6 70-1s22 2 30 0v13H0z\" fill=\"#F4E3BA\"/><path d=\"M73 40l2-22h6l2 22z\" fill=\"#FFFFFF\"/><path d=\"M74.2 33.5h7.6l.4 4h-8.4zM75 24.5h6l.4 4h-6.8z\" fill=\"#E5534B\"/><rect x=\"74.5\" y=\"14\" width=\"7\" height=\"5\" rx=\"1\" fill=\"#FFE07A\"/><path d=\"M73.5 14l4.5-4 4.5 4z\" fill=\"#E5534B\"/></svg></span><b>Hyeopjae Beach</b><small>The water was lime green</small><em>3</em></div>\n    <div class=\"u469-pc r\"><span class=\"u469-ph\" style=\"--u469-r:-1.6deg\"><i class=\"u469-tp\" style=\"--u469-t:#B9D4FF\"></i><svg viewBox=\"0 0 100 70\"><rect width=\"100\" height=\"70\" fill=\"#E4F2FF\"/><g fill=\"#FFFFFF\" opacity=\".9\"><ellipse cx=\"70\" cy=\"14\" rx=\"10\" ry=\"3.2\"/><ellipse cx=\"78\" cy=\"11.5\" rx=\"6\" ry=\"3\"/></g><path d=\"M0 38c30-8 66-8 100-2v34H0z\" fill=\"#8FC266\"/><g fill=\"#FFD93D\"><circle cx=\"8\" cy=\"40\" r=\"3\"/><circle cx=\"16\" cy=\"37\" r=\"3.4\"/><circle cx=\"25\" cy=\"40\" r=\"3\"/><circle cx=\"34\" cy=\"36\" r=\"3.4\"/><circle cx=\"44\" cy=\"39\" r=\"3\"/><circle cx=\"54\" cy=\"35\" r=\"3.4\"/><circle cx=\"63\" cy=\"38\" r=\"3\"/><circle cx=\"73\" cy=\"35\" r=\"3.4\"/><circle cx=\"83\" cy=\"38\" r=\"3\"/><circle cx=\"93\" cy=\"36\" r=\"3.4\"/><circle cx=\"12\" cy=\"45\" r=\"2.6\"/><circle cx=\"30\" cy=\"44\" r=\"2.6\"/><circle cx=\"49\" cy=\"43\" r=\"2.6\"/><circle cx=\"68\" cy=\"43\" r=\"2.6\"/><circle cx=\"88\" cy=\"43\" r=\"2.6\"/></g><g fill=\"#565A68\"><rect x=\"-2\" y=\"50\" width=\"16\" height=\"10\" rx=\"4\"/><rect x=\"13\" y=\"48\" width=\"18\" height=\"12\" rx=\"5\"/><rect x=\"30\" y=\"51\" width=\"14\" height=\"9\" rx=\"4\"/><rect x=\"43\" y=\"48\" width=\"19\" height=\"12\" rx=\"5\"/><rect x=\"61\" y=\"50\" width=\"15\" height=\"10\" rx=\"4\"/><rect x=\"75\" y=\"47\" width=\"18\" height=\"13\" rx=\"5\"/><rect x=\"92\" y=\"50\" width=\"12\" height=\"10\" rx=\"4\"/><rect x=\"4\" y=\"59\" width=\"20\" height=\"12\" rx=\"5\"/><rect x=\"23\" y=\"59\" width=\"17\" height=\"12\" rx=\"5\"/><rect x=\"39\" y=\"59\" width=\"21\" height=\"12\" rx=\"5\"/><rect x=\"59\" y=\"59\" width=\"17\" height=\"12\" rx=\"5\"/><rect x=\"75\" y=\"59\" width=\"22\" height=\"12\" rx=\"5\"/></g><g fill=\"#7A7F90\" opacity=\".7\"><circle cx=\"20\" cy=\"51\" r=\"1.2\"/><circle cx=\"50\" cy=\"51\" r=\"1.2\"/><circle cx=\"83\" cy=\"50\" r=\"1.2\"/><circle cx=\"30\" cy=\"62\" r=\"1.2\"/><circle cx=\"66\" cy=\"62\" r=\"1.2\"/></g></svg></span><b>Stone wall lane</b><small>So, so windy</small><em>4</em></div>\n    <div class=\"u469-pc l\"><span class=\"u469-ph\" style=\"--u469-r:-2.4deg\"><i class=\"u469-tp\" style=\"--u469-t:#C9B8FF\"></i><svg viewBox=\"0 0 100 70\"><rect width=\"100\" height=\"70\" fill=\"#FFB98C\"/><rect width=\"100\" height=\"20\" fill=\"#FFA08F\"/><circle cx=\"64\" cy=\"33\" r=\"9\" fill=\"#FFE7B4\"/><path d=\"M0 50c14-14 32-26 52-14 10-6 26-4 48 8v26H0z\" fill=\"#6F5B8F\"/><path d=\"M0 58c20-6 50-8 100-2v14H0z\" fill=\"#5A4A78\"/><g stroke=\"#F8EAD6\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\"><path d=\"M8 70c0-8 2-13 6-16\"/><path d=\"M12 70c1-7 4-11 8-13\"/><path d=\"M18 70c-1-6 0-10 3-13\"/><path d=\"M80 70c0-7 2-12 6-15\"/><path d=\"M85 70c1-6 3-10 7-12\"/><path d=\"M90 70c-1-5 0-9 3-12\"/></g></svg></span><b>Saebyeol Oreum</b><small>Silver grass waving</small><em>5</em></div>\n    <div class=\"u469-pc r\"><span class=\"u469-ph\" style=\"--u469-r:1.6deg\"><i class=\"u469-tp\" style=\"--u469-t:#9FE0C8\"></i><svg viewBox=\"0 0 100 70\"><rect width=\"100\" height=\"70\" fill=\"#C2E1FF\"/><path d=\"M12 50q20-14 44-22\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.6\" stroke-dasharray=\"3 3\" stroke-linecap=\"round\"/><g transform=\"translate(56 18) rotate(-22) scale(1.25)\"><path d=\"M21.6 12c0-.85-.75-1.4-1.6-1.4h-5.1L9.9 3.4H7.6l2.5 7.2H5.4L3.7 8.5H2.1l.95 3.5-.95 3.5h1.6l1.7-2.1h4.7l-2.5 7.2h2.3l5-7.2H20c.85 0 1.6-.55 1.6-1.4z\" fill=\"#4659D9\"/></g><g fill=\"#FFFFFF\"><ellipse cx=\"16\" cy=\"62\" rx=\"16\" ry=\"6\"/><ellipse cx=\"34\" cy=\"64\" rx=\"14\" ry=\"6\"/><ellipse cx=\"70\" cy=\"63\" rx=\"18\" ry=\"6\"/><ellipse cx=\"92\" cy=\"60\" rx=\"12\" ry=\"6\"/></g></svg></span><b>Heading home</b><small>Back again in autumn</small><em>6</em></div>\n  </div>\n  <p class=\"u469-live\" role=\"status\"></p>\n</div>", "476": "<div class=\"ux u476\">\n  <section class=\"u476-c\">\n    <div class=\"u476-hd\">\n      <button type=\"button\" class=\"u476-pl\" aria-label=\"Read aloud\"><svg class=\"u476-rg\" viewBox=\"0 0 44 44\" aria-hidden=\"true\"><circle cx=\"22\" cy=\"22\" r=\"21\"/></svg><span class=\"u476-ic\" aria-hidden=\"true\"><i></i><i></i></span></button>\n      <b>Listen</b>\n      <span class=\"u476-tm\" aria-hidden=\"true\">0:00 / 0:05</span>\n    </div>\n    <p class=\"u476-tx\">Good design is hard to notice. People don’t look at the screen, they look at what they came to do.</p>\n  </section>\n</div>", "073": "<div class=\"ux u073\">\n  <div class=\"u073-ban\"><div>\n    <div class=\"u073-bar\" role=\"region\" aria-label=\"Announcements\" aria-roledescription=\"rotating banner\">\n      <span class=\"u073-tag\">NEW</span>\n      <div class=\"u073-msgs\" aria-live=\"polite\"></div>\n      <span class=\"u073-segs\" aria-hidden=\"true\"></span>\n      <button class=\"u073-b u073-nx\" type=\"button\" aria-label=\"Next announcement\"><svg viewBox=\"0 0 14 14\"><path d=\"M5 3l4 4-4 4\"/></svg></button>\n      <button class=\"u073-b u073-x\" type=\"button\" aria-label=\"Close announcements\"><svg viewBox=\"0 0 14 14\"><path d=\"M3.5 3.5l7 7M10.5 3.5l-7 7\"/></svg></button>\n    </div>\n  </div></div>\n  <nav class=\"u073-nav\" aria-label=\"Site\"><span class=\"u073-logo\"><i aria-hidden=\"true\"></i>Lumen</span><span>Product</span><span>Pricing</span><button class=\"u073-bell\" type=\"button\" tabindex=\"-1\" aria-label=\"Show announcements\"><svg viewBox=\"0 0 17 17\"><path d=\"M4 11.5V8a4.5 4.5 0 0 1 9 0v3.5l1 1H3zM7 14.5a1.6 1.6 0 0 0 3 0\"/></svg></button></nav>\n  <div class=\"u073-page\" aria-hidden=\"true\"><h4>Interfaces that<br>explain with motion</h4><p>One small transition shows the way</p><div class=\"u073-cards\"><i style=\"--g:linear-gradient(140deg,#FFB547,#FF6B8B)\"></i><i style=\"--g:linear-gradient(140deg,#7B61FF,#3D8BFF)\"></i><i style=\"--g:linear-gradient(140deg,#22C3A6,#0EA5E9)\"></i></div></div>\n</div>", "076": "<div class=\"ux u076\">\n  <div class=\"u076-bar top\" role=\"toolbar\" aria-label=\"Formatting\">\n    <button class=\"u076-b\" type=\"button\" data-t=\"Bold\" data-k=\"⌘B\" aria-pressed=\"true\"><svg viewBox=\"0 0 18 18\"><path d=\"M5 3.5h5a3 3 0 0 1 0 6H5zM5 9.5h6a3 3 0 0 1 0 6H5z\"/></svg></button>\n    <button class=\"u076-b\" type=\"button\" data-t=\"Italic\" data-k=\"⌘I\" aria-pressed=\"false\"><svg viewBox=\"0 0 18 18\"><path d=\"M11 3.5H7.5M10.5 14.5H7M10 3.5l-2 11\"/></svg></button>\n    <button class=\"u076-b\" type=\"button\" data-t=\"Underline\" data-k=\"⌘U\" aria-pressed=\"false\"><svg viewBox=\"0 0 18 18\"><path d=\"M5 3v5.5a4 4 0 0 0 8 0V3M4 15.5h10\"/></svg></button>\n    <span class=\"u076-sep\" aria-hidden=\"true\"></span>\n    <button class=\"u076-b\" type=\"button\" data-t=\"Highlight\" data-k=\"⌘⇧H\" aria-pressed=\"false\"><svg viewBox=\"0 0 18 18\"><path d=\"M10.5 3.5l4 4-6 6H4.5v-4zM3 15.5h12\"/></svg></button>\n    <button class=\"u076-b\" type=\"button\" data-t=\"Insert link\" data-k=\"⌘K\" aria-pressed=\"false\"><svg viewBox=\"0 0 18 18\"><path d=\"M7.5 10.5l3-3M8 5.5l1-1a3 3 0 0 1 4.5 4.5l-1 1M10 12.5l-1 1A3 3 0 0 1 4.5 9l1-1\"/></svg></button>\n    <button class=\"u076-b\" type=\"button\" data-t=\"List\" data-k=\"\" aria-pressed=\"false\"><svg viewBox=\"0 0 18 18\"><path d=\"M7 5h8M7 9h8M7 13h8M3.5 5h.01M3.5 9h.01M3.5 13h.01\"/></svg></button>\n    <button class=\"u076-b\" type=\"button\" data-t=\"Clear formatting\" data-k=\"⌘\\\" aria-pressed=\"false\"><svg viewBox=\"0 0 18 18\"><path d=\"M4 4h10M9 4l-2.5 10M11 11l4 4M15 11l-4 4\"/></svg></button>\n  </div>\n  <div class=\"u076-doc\"><b>This week’s meeting notes</b><br>The new onboarding will <mark>start right on the first screen</mark>, and every tooltip will show its shortcut too.</div>\n  <div class=\"u076-bar bot\" role=\"toolbar\" aria-label=\"Attach\">\n    <button class=\"u076-b\" type=\"button\" data-t=\"Attach file\" data-k=\"⌘⇧A\"><svg viewBox=\"0 0 18 18\"><path d=\"M14.5 8.5l-5.6 5.6a3.5 3.5 0 0 1-5-5L9.5 3.5a2.3 2.3 0 0 1 3.3 3.3l-5.6 5.6a1.2 1.2 0 0 1-1.7-1.7L10.5 5.7\"/></svg></button>\n    <button class=\"u076-b\" type=\"button\" data-t=\"Emoji\" data-k=\"⌘E\"><svg viewBox=\"0 0 18 18\"><circle cx=\"9\" cy=\"9\" r=\"6.5\"/><path d=\"M6.5 10.5a3 3 0 0 0 5 0M7 7h.01M11 7h.01\"/></svg></button>\n    <button class=\"u076-b\" type=\"button\" data-t=\"Mention\" data-k=\"@\"><svg viewBox=\"0 0 18 18\"><circle cx=\"9\" cy=\"9\" r=\"2.6\"/><path d=\"M11.6 9v1a2 2 0 0 0 4 0V9A6.6 6.6 0 1 0 13 14.2\"/></svg></button>\n    <button class=\"u076-send\" type=\"button\" data-t=\"Send\" data-k=\"⌘↵\">Send</button>\n  </div>\n  <div class=\"u076-tip\" role=\"tooltip\"><div class=\"u076-box\"><span></span><kbd></kbd></div><i class=\"u076-arr\"></i></div>\n</div>", "213": "<div class=\"ux u213\">\n  <div class=\"u213-hd\"><small>Features</small><h3>Your team's work, one screen</h3></div>\n  <div class=\"u213-tl\" role=\"tablist\" aria-label=\"Feature tabs\">\n    <button type=\"button\" class=\"u213-tb\" role=\"tab\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect x=\"2\" y=\"3\" width=\"12\" height=\"11\" rx=\"2.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path d=\"M2 6.5h12M5.5 1.5v3M10.5 1.5v3\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>Schedule<i><b></b></i></button>\n    <button type=\"button\" class=\"u213-tb\" role=\"tab\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M4 1.8h5.5L13 5.3v8.4a.6.6 0 0 1-.6.6H4a.6.6 0 0 1-.6-.6V2.4a.6.6 0 0 1 .6-.6z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M6 8.5h4.5M6 11h3\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>Docs<i><b></b></i></button>\n    <button type=\"button\" class=\"u213-tb\" role=\"tab\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M2.5 13.5h11M4.5 11V8M8 11V4.5M11.5 11V6.5\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>Reports<i><b></b></i></button>\n  </div>\n  <div class=\"u213-pv\">\n    <div class=\"u213-pn\" role=\"tabpanel\"><small>Oct, week 3</small><div class=\"u213-wk\"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span></div></div>\n    <div class=\"u213-pn\" role=\"tabpanel\"><div class=\"u213-dh\"><b>Launch prep notes</b><em>editing</em></div><div class=\"u213-ln is-h\" style=\"--w:.55\"></div><div class=\"u213-ln\" style=\"--w:.95\"></div><div class=\"u213-ln\" style=\"--w:.82\"></div><div class=\"u213-ln\" style=\"--w:.9\"></div><div class=\"u213-ln is-h\" style=\"--w:.4\"></div><div class=\"u213-ln\" style=\"--w:.75\"></div><div class=\"u213-ln\" style=\"--w:.6\"></div><span class=\"u213-cr\" aria-hidden=\"true\"></span></div>\n    <div class=\"u213-pn\" role=\"tabpanel\"><small>Revenue this month</small><div class=\"u213-kp\"><b>₩0</b><span>+18% vs last month</span></div><div class=\"u213-br\"><i style=\"--h:38%\"></i><i style=\"--h:52%\"></i><i style=\"--h:44%\"></i><i style=\"--h:63%\"></i><i style=\"--h:58%\"></i><i style=\"--h:76%\"></i><i style=\"--h:94%\"></i></div></div>\n  </div>\n</div>", "237": "<div class=\"ux u237\">\n  <p class=\"u237-k\"><span>SS26 · CAMPAIGN</span><span>LOOKBOOK</span></p>\n  <h3 class=\"u237-h\"><svg class=\"u237-u\" viewBox=\"0 0 210 22\" aria-hidden=\"true\"><path d=\"M3 14c30-8 62-9 96-5s70 6 108-4\"/></svg></h3>\n  <div class=\"u237-ft\">\n    <span class=\"u237-ct\"><b>01</b> / 03</span>\n    <button class=\"u237-re\" type=\"button\">Replay</button>\n    <button class=\"u237-pv\" type=\"button\" aria-label=\"Previous copy\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M15 6l-6 6 6 6\"/></svg></button>\n    <button class=\"u237-nx\" type=\"button\" aria-label=\"Next copy\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 6l6 6-6 6\"/></svg></button>\n  </div>\n</div>", "218": "<div class=\"ux u218\">\n  <div class=\"u218-sc\" tabindex=\"0\" aria-label=\"Podcast page\">\n    <div class=\"u218-bg\">\n      <div class=\"u218-ar\" aria-hidden=\"true\"><svg viewBox=\"0 0 56 56\"><rect x=\"21\" y=\"8\" width=\"14\" height=\"26\" rx=\"7\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\"/><path d=\"M14 27a14 14 0 0 0 28 0M28 41v7\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg></div>\n      <small>Maker Talk · Ep. 42</small><h3>How small teams build big</h3>\n      <div class=\"u218-wv\" aria-hidden=\"true\"></div>\n      <div class=\"u218-pr\"><i></i></div><div class=\"u218-tm\"><span class=\"u218-cu\">0:00</span><span>38:20</span></div>\n      <button type=\"button\" class=\"u218-pl\"></button>\n    </div>\n    <div class=\"u218-sx\"><h4>About this episode</h4><p>How a three-person product reached a million people, and which features they cut or kept in the first year.</p>\n      <h4>More episodes</h4><div class=\"u218-ep\"><i style=\"background:linear-gradient(135deg,#A5B4FC,#6366F1)\"></i>Ep. 41 · Setting your first price</div><div class=\"u218-ep\"><i style=\"background:linear-gradient(135deg,#6EE7B7,#0EA5E9)\"></i>Ep. 40 · Starting without a designer</div><div class=\"u218-ep\"><i style=\"background:linear-gradient(135deg,#FDE68A,#F97316)\"></i>Ep. 39 · The art of a quiet launch</div>\n      <h4>Chapters</h4><div class=\"u218-ch\"><span>00:00</span>Hellos and updates</div><div class=\"u218-ch\"><span>04:12</span>The first three features</div><div class=\"u218-ch\"><span>15:40</span>What we cut, what we kept</div><div class=\"u218-ch\"><span>29:05</span>What comes after a million</div></div>\n  </div>\n  <button type=\"button\" class=\"u218-mb\" aria-label=\"Back to full player\" tabindex=\"-1\"><span class=\"a\" aria-hidden=\"true\"></span><div><b></b><small></small></div><span class=\"u218-mp\" aria-hidden=\"true\"></span><i></i></button>\n</div>", "380": "<div class=\"ux u380\">\n  <p class=\"u380-q\">How was this order?</p>\n  <svg class=\"u380-face\" viewBox=\"0 0 132 132\" aria-hidden=\"true\">\n    <circle class=\"hd\" cx=\"66\" cy=\"66\" r=\"62\"/>\n    <ellipse class=\"ck\" cx=\"34\" cy=\"82\" rx=\"11\" ry=\"7\"/><ellipse class=\"ck\" cx=\"98\" cy=\"82\" rx=\"11\" ry=\"7\"/>\n    <path class=\"ft br l\"/><path class=\"ft br r\"/>\n    <ellipse class=\"ey l\" cx=\"46\" cy=\"60\" rx=\"6\" ry=\"8\"/><ellipse class=\"ey r\" cx=\"86\" cy=\"60\" rx=\"6\" ry=\"8\"/>\n    <path class=\"ft ea\" d=\"M37 63 Q46 52 55 63 M77 63 Q86 52 95 63\"/>\n    <path class=\"ft mo\"/>\n    <defs><clipPath class=\"mc\"><path class=\"mp\"/></clipPath></defs>\n    <ellipse class=\"tg\" cx=\"66\" rx=\"11\" ry=\"7\"/>\n  </svg>\n  <div class=\"u380-lb\" aria-hidden=\"true\"><span class=\"u380-lbs\"></span></div>\n  <p class=\"u380-ty\" role=\"status\"></p>\n  <div class=\"u380-sl\"><input class=\"u380-r\" type=\"range\" min=\"0\" max=\"100\" value=\"55\" aria-label=\"Satisfaction\"></div>\n  <button class=\"u380-send\" type=\"button\">Send</button>\n</div>", "023": "<div class=\"ux u023\">\n  <div class=\"u023-top\"><b>Notifications</b><span class=\"u023-badge\" aria-live=\"polite\">2 on</span></div>\n  <div class=\"u023-item\">\n    <div class=\"u023-head\">\n      <span class=\"u023-ic\" style=\"--g:linear-gradient(140deg,#FF8A65,#FF5A6E)\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 20.5a2.2 2.2 0 0 0 4 0\"/></svg></span>\n      <div class=\"u023-t\"><b>Push notifications</b><small>Only mentions and replies</small></div>\n      <button class=\"u023-sw\" type=\"button\" role=\"switch\" aria-checked=\"true\" aria-label=\"Push notifications\"></button>\n    </div>\n  </div>\n  <div class=\"u023-item\">\n    <div class=\"u023-head\">\n      <span class=\"u023-ic\" style=\"--g:linear-gradient(140deg,#5B8CFF,#3D6BFF)\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><rect x=\"3.5\" y=\"5.5\" width=\"17\" height=\"13\" rx=\"2.5\"/><path d=\"M4 7l8 6 8-6\"/></svg></span>\n      <div class=\"u023-t\"><b>Email digest</b><small class=\"u023-mail\">Off</small></div>\n      <button class=\"u023-sw\" type=\"button\" role=\"switch\" aria-checked=\"false\" aria-label=\"Email digest\" data-more></button>\n    </div>\n    <div class=\"u023-more\">\n      <div>\n        <div class=\"u023-opts\" role=\"radiogroup\" aria-label=\"Digest frequency\">\n          <span class=\"u023-pill\" aria-hidden=\"true\"></span>\n          <button class=\"u023-opt\" type=\"button\" role=\"radio\" aria-checked=\"false\">Daily</button>\n          <button class=\"u023-opt\" type=\"button\" role=\"radio\" aria-checked=\"true\">Weekly</button>\n          <button class=\"u023-opt\" type=\"button\" role=\"radio\" aria-checked=\"false\">Monthly</button>\n        </div>\n      </div>\n    </div>\n  </div>\n  <div class=\"u023-item\">\n    <div class=\"u023-head\">\n      <span class=\"u023-ic\" style=\"--g:linear-gradient(140deg,#22C3A6,#119C72)\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 4.5h11l3 3V19a.5.5 0 0 1-.5.5h-13A.5.5 0 0 1 5 19z\"/><path d=\"M8 4.5V9h7V4.5M8 19.5v-5h8v5\"/></svg></span>\n      <div class=\"u023-t\"><b>Autosave</b><small>Saves every 30 seconds</small></div>\n      <button class=\"u023-sw\" type=\"button\" role=\"switch\" aria-checked=\"true\" aria-label=\"Autosave\"></button>\n    </div>\n  </div>\n  <button class=\"u023-all\" type=\"button\">Turn all off</button>\n</div>", "331": "<div class=\"ux u331\">\n  <div class=\"u331-wh\" role=\"img\" aria-label=\"Prize wheel, drag to flick\"><svg viewBox=\"-120 -120 240 240\" aria-hidden=\"true\"><g class=\"u331-rot\"></g></svg></div>\n  <svg class=\"u331-pt\" viewBox=\"0 0 26 36\" aria-hidden=\"true\"><circle cx=\"13\" cy=\"8\" r=\"7\" fill=\"#F8F9FA\"/><path d=\"M5 10 L13 34 L21 10 Z\" fill=\"#F8F9FA\"/><circle cx=\"13\" cy=\"8\" r=\"3\" fill=\"#FA5252\"/></svg>\n  <div class=\"u331-ft\"><button type=\"button\" class=\"u331-go\">Spin</button><div class=\"u331-rs\" aria-live=\"polite\"></div></div>\n</div>", "097": "<div class=\"ux u097\">\n  <div class=\"u097-h\"><small>October spending</small><b>Where did most of it go?</b></div>\n  <div class=\"u097-dn\">\n    <svg viewBox=\"0 0 216 216\" aria-hidden=\"true\"><circle class=\"u097-trk\" cx=\"108\" cy=\"108\" r=\"80\"/></svg>\n    <div class=\"u097-c\" aria-live=\"polite\"><small></small><b></b><span></span></div>\n  </div>\n  <div class=\"u097-lg\" role=\"group\" aria-label=\"Spending categories\"></div>\n</div>"};
