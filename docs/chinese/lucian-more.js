/* Lucian UX/UI Prompt #471 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#471 */
function moreMount471(root){

  
  var b = root.querySelector('.u471-b'), caps = root.querySelectorAll('.u471-k');
  var mod = caps[0], key = caps[1];
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || '';
  var mac = /mac|iphone|ipad|ipod/i.test(plat);
  if (!mac) { mod.classList.add('is-wide'); mod.firstChild.textContent = 'Ctrl'; }
  b.setAttribute('aria-keyshortcuts', mac ? 'Meta+K' : 'Control+K');
  var hovered = false, modHeld = false, timers = [];
  function later(fn, ms) { var t = setTimeout(function () { if (root.isConnected) fn(); }, ms); timers.push(t); return t; }
  function down(cap) { cap.classList.add('is-down'); cap._at = performance.now(); }
  function up(cap) {
    var left = 150 - (performance.now() - (cap._at || 0));
    clearTimeout(cap._t);
    if (left > 0) cap._t = later(function () { cap.classList.remove('is-down'); }, left);
    else cap.classList.remove('is-down');
  }
  function answer() {
    if(!motionEnabled||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var br = b.getBoundingClientRect(), kr = root.querySelector('.u471-ks').getBoundingClientRect();
    var sc = br.width / b.offsetWidth || 1;
    var rp = document.createElement('span');
    rp.className = 'u471-rp';
    rp.style.left = ((kr.left + kr.width / 2 - br.left) / sc) + 'px';
    rp.style.top = ((kr.top + kr.height / 2 - br.top) / sc) + 'px';
    b.appendChild(rp);
    later(function () { rp.remove(); }, 800);
    b.classList.remove('is-pop'); void b.offsetWidth;
    b.classList.add('is-hit', 'is-pop');
    clearTimeout(b._t);
    b._t = later(function () { b.classList.remove('is-hit'); }, 420);
    later(function () { b.classList.remove('is-pop'); }, 600);
  }
  function chord() {
    key.classList.remove('is-ask');
    var wasHeld = mod.classList.contains('is-down');
    if (!wasHeld) down(mod);
    later(function () { down(key); answer(); later(function () { up(key); if (!modHeld) up(mod); }, rm ? 120 : 170); }, wasHeld || rm ? 0 : 70);
  }
  function isMod(e) { return e.key === 'Meta' || e.key === 'Control' || e.key === 'OS'; }
  function onKey(e) {
    if (e.type === 'keydown') {
      if (isMod(e)) { if (!e.repeat) { modHeld = true; down(mod); key.classList.add('is-ask'); } return; }
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K') && !e.altKey && !e.shiftKey) {
        e.preventDefault();
        if (!e.repeat) chord();
      }
    } else if (isMod(e)) {
      modHeld = false;
      key.classList.remove('is-ask');
      up(mod);
    }
  }
  root.addEventListener('keydown', onKey);
  root.addEventListener('keyup', onKey);
  function onDoc(e) {
    if (!root.isConnected) { window.removeEventListener('keydown', onDoc, true); window.removeEventListener('keyup', onDoc, true); window.removeEventListener('blur', reset); return; }
    if (root.contains(e.target)) return;
    var a = document.activeElement;
    if (a && !root.contains(a) && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
    if (!hovered && !(e.type === 'keyup' && modHeld)) return;
    if (e.type === 'keydown' && (e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K') && !e.altKey && !e.shiftKey) e.stopPropagation();
    onKey(e);
  }
  function reset() { modHeld = false; hovered = false; key.classList.remove('is-ask'); mod.classList.remove('is-down'); key.classList.remove('is-down'); b.classList.remove('is-down'); }
  window.addEventListener('keydown', onDoc, true);
  window.addEventListener('keyup', onDoc, true);
  window.addEventListener('blur', reset);
  root.addEventListener('pointerenter', function () { hovered = true; });
  root.addEventListener('pointerleave', function () {
    hovered = false;
    if (modHeld) { modHeld = false; key.classList.remove('is-ask'); up(mod); }
  });
  var pressed = false;
  b.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    pressed = true;
    b.classList.add('is-down');
    down(mod);
    later(function () { if (pressed) down(key); }, rm ? 0 : 50);
  });
  function release() {
    if (!pressed) return;
    pressed = false;
    b.classList.remove('is-down');
    up(key); later(function () { if (!modHeld) up(mod); }, rm ? 0 : 40);
  }
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) { b.addEventListener(t, release); });
  b.addEventListener('click', function (e) {
    if (e.detail === 0) chord(); else answer();const input=document.querySelector('.u046-in');if(input){input.focus();input.dispatchEvent(new Event('input',{bubbles:true}));}
  });

moreCleanup.push(()=>{timers.forEach(clearTimeout);window.removeEventListener("keydown",onDoc,true);window.removeEventListener("keyup",onDoc,true);window.removeEventListener("blur",reset);});
}
/* Lucian UX/UI Prompt #466 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#466 */
function moreMount466(root){

  
  var sw = root.querySelector('.u466-sw'), fg = root.querySelector('.u466-rg .fg'), tm = root.querySelector('.u466-tm'), sub = root.querySelector('.u466-tx span'), ttl = root.querySelector('.u466-tx b'), live = root.querySelector('.u466-live');
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = {on:L('五分钟专注练习开始','Five-minute practice started'),off:L('专注计时已停止','Focus timer stopped')};
  var TOTAL = 5 * 60, C = 2 * Math.PI * 23, left = TOTAL, t0 = 0, tick = 0, swapT = 0;
  var uid = 'u466' + Math.random().toString(36).slice(2, 7);
  ttl.id = uid + 't'; sw.setAttribute('aria-labelledby', uid + 't');
  function fmt(s) { var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; }
  function ring(f) { fg.style.strokeDasharray = (C * f).toFixed(2) + ' 200'; }
  function setSub(s) {
    clearTimeout(swapT);
    sub.classList.add('is-swap');
    swapT = setTimeout(function () { sub.textContent = s; sub.classList.remove('is-swap'); }, rm ? 0 : 200);
  }
  function loop() {
    if (!root.isConnected) { clearInterval(tick); return; }
    left = Math.max(0, TOTAL - Math.floor((Date.now() - t0) / 1000));
    tm.textContent = fmt(left);
    ring(left / TOTAL);
    if (!left) {set(false);live.textContent=L('练习时间到，可以休息一下','Time for a short break');toast(live.textContent);}
  }
  function set(on) {
    root.classList.toggle('is-on', on);
    sw.setAttribute('aria-checked', String(on));
    clearInterval(tick);
    if (on) {
      t0 = Date.now(); left = TOTAL;
      tm.textContent = fmt(TOTAL);
      ring(1);
      tick = setInterval(loop, 1000);
      setSub(L('专注当前中文练习','Focus on Mandarin practice'));
    } else {
      ring(0);
      setSub(L('五分钟，专心练习','Five minutes of practice'));
    }
    live.textContent = on ? T.on : T.off;
  }
  sw.addEventListener('click', function () { set(sw.getAttribute('aria-checked') !== 'true'); });

moreCleanup.push(()=>{clearInterval(tick);clearTimeout(swapT)});
}
/* Lucian UX/UI Prompt #139 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#139 */
function moreMount139(root){
const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)],esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const motion=(node,frames,opts={})=>{if(motionEnabled&&node?.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)node.animate(frames,{duration:220,easing:'cubic-bezier(.2,.8,.2,1)',...opts})};let notes=data.lucianNotes?.[role]||['',''],active=null;function render(){$$('[data-anchor]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.anchor===active)));$('.margin').hidden=active===null;if(active!==null)$('textarea').value=notes[active];root.dataset.notes=JSON.stringify(notes)}$$('[data-anchor]').forEach(b=>b.onclick=()=>{active=active===+b.dataset.anchor?null:+b.dataset.anchor;render();if(active!==null){$('textarea').focus();motion($('.margin'),[{transform:'translateY(-5px)',opacity:.6},{transform:'none',opacity:1}])}});$('textarea').oninput=()=>{notes[active]=$('textarea').value;data.lucianNotes??={};data.lucianNotes[role]=notes;save();root.dataset.notes=JSON.stringify(notes)};$('textarea').onkeydown=e=>{if(e.key==='Escape'){const b=$('[data-anchor="'+active+'"]');active=null;render();b.focus()}};render();
}
/* Lucian UX/UI Prompt #255 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#255 */
function moreMount255(root){

  
  var bd = root.querySelector('.u255-bd');
  var COL=[L('待开始','To do'),L('进行中','In progress'),L('自己完成','Self-done')],CC=['#94A3B8','#2459ad','#29805b'];var CD=[L('选择主题','Choose a topic'),L('收集中文词语','Collect Mandarin words'),L('写展示稿','Write a script'),L('录音练习','Rehearse aloud'),L('修改展示','Revise presentation')].map((n,i)=>[data.lucianBoard?.[role]?.[i]||0,n,L('项目计划','Project plan'),'#df8050',i]);
  var cols = COL.map(function (n, i) {
    var c = document.createElement('div'); c.className = 'u255-col'; c.dataset.c = i; c.setAttribute('role', 'list'); c.setAttribute('aria-label', n);
    c.innerHTML = '<div class="u255-ch"><i style="background:' + CC[i] + '"></i><span></span><b></b></div>'; c.querySelector('span').textContent = n;
    bd.appendChild(c); return c;
  });
  function counts(pop) {data.lucianBoard??={};data.lucianBoard[role]??={};cols.forEach(c=>c.querySelectorAll('.u255-cd').forEach(e=>data.lucianBoard[role][e.dataset.card]=Number(c.dataset.c)));cols.forEach(c=>c.querySelectorAll('select').forEach(s=>s.value=c.dataset.c));if(pop)save(); cols.forEach(function (c, i) { var b = c.querySelector('b'), n = c.querySelectorAll('.u255-cd:not(.is-lift):not(.is-land)').length + (c.querySelector('.u255-ph') ? 1 : 0); if (b.textContent != n && pop && pop.indexOf(i) >= 0) { b.classList.remove('is-pop'); void b.offsetWidth; b.classList.add('is-pop'); } b.textContent = n; }); }
  CD.forEach(function (d) {
    var e = document.createElement('div'); e.className = 'u255-cd'; e.tabIndex = 0;e.dataset.card=d[4];e.setAttribute('aria-label',d[1]+L('，左右方向键移动阶段','; left/right arrows move stage')); e.setAttribute('role', 'listitem');
    e.innerHTML = '<b></b><span style="background:' + d[3] + '"></span><em aria-hidden="true"></em>'; e.querySelector('b').textContent = d[1]; e.querySelector('span').textContent = d[2];
    cols[d[0]].appendChild(e); bind(e);
  });
  counts();
  function dummylab(e){return e.querySelector('b').textContent+L('：阶段',' stage')}
  function k() { return root.offsetWidth / (root.getBoundingClientRect().width || 1); }
  function local(x, y) { var r = root.getBoundingClientRect(), s = k(); return { x: (x - r.left) * s, y: (y - r.top) * s }; }
  var drag = null;
  function bind(e) {
    e.addEventListener('pointerdown', function (ev) {
      if (drag||ev.pointerType==='touch'||ev.button!==0||ev.target.closest('select')) return;
      var s = k(), r = e.getBoundingClientRect(), p = local(ev.clientX, ev.clientY), at = local(r.left, r.top);
      var ph = document.createElement('div'); ph.className = 'u255-ph'; ph.style.height = (r.height * s) + 'px';
      e.parentNode.insertBefore(ph, e);
      drag = { e: e, ph: ph, dx: p.x - at.x, dy: p.y - at.y, from: +e.parentNode.dataset.c, w: r.width * s };
      e.style.width = drag.w + 'px'; e.style.left = at.x + 'px'; e.style.top = at.y + 'px'; e.classList.add('is-lift'); root.appendChild(e);
      try { e.setPointerCapture(ev.pointerId); } catch (er) {}
      ev.preventDefault();
    });
    e.addEventListener('pointermove', function (ev) {
      if (!drag || drag.e !== e) return;
      var p = local(ev.clientX, ev.clientY);
      e.style.left = (p.x - drag.dx) + 'px'; e.style.top = (p.y - drag.dy) + 'px';
      var col = null; cols.forEach(function (c) { var r = c.getBoundingClientRect(); if (ev.clientX >= r.left && ev.clientX <= r.right) col = c; });
      cols.forEach(function (c) { c.classList.toggle('is-over', c === col && +c.dataset.c !== drag.from); });
      if (!col) return;
      var list = Array.prototype.filter.call(col.querySelectorAll('.u255-cd'), function (c) { return c !== e; }), before = null;
      for (var i = 0; i < list.length; i++) { var r = list[i].getBoundingClientRect(); if (ev.clientY < r.top + r.height / 2) { before = list[i]; break; } }
      if (before) { if (drag.ph.nextSibling !== before) col.insertBefore(drag.ph, before); } else if (drag.ph.parentNode !== col || drag.ph.nextSibling) col.appendChild(drag.ph);
      counts();
    });
    function up() {
      if (!drag || drag.e !== e) return;
      var d = drag; drag = null;
      var s = k(), r = d.ph.getBoundingClientRect(), at = local(r.left, r.top);
      e.classList.remove('is-lift'); e.classList.add('is-land'); e.style.left = at.x + 'px'; e.style.top = at.y + 'px';
      cols.forEach(function (c) { c.classList.remove('is-over'); });
      setTimeout(function () { d.ph.parentNode.insertBefore(e, d.ph); d.ph.remove(); e.classList.remove('is-land'); e.style.cssText = ''; counts([d.from, +e.parentNode.dataset.c]); }, 290);
    }
    const select=document.createElement('select');select.setAttribute('aria-label',dummylab(e));COL.forEach((name,i)=>{const op=document.createElement('option');op.value=i;op.textContent=name;select.append(op)});select.value=e.parentNode.dataset.c;select.addEventListener('change',()=>{cols[+select.value].append(e);counts([+select.value]);});e.append(select);e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up);
    e.addEventListener('keydown', function (ev) {
      var dir = ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowLeft' ? -1 : 0, c = +e.parentNode.dataset.c, to = c + dir;
      if (!dir || to < 0 || to > 2) return;
      ev.preventDefault(); var h = cols[to].querySelector('.u255-ch'); cols[to].insertBefore(e, h.nextSibling); e.focus(); counts([c, to]);
    });
  }

}
/* Lucian UX/UI Prompt #093 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#093 */
function moreCelebration(root){let raf=0;const cv=document.createElement("canvas");cv.className="u093-cf";cv.setAttribute("aria-hidden","true");root.append(cv);const COLORS=["#22C3A6","#10B981","#FFB547","#FF6B8B","#df8050","#3D8BFF"];
  function confetti() {
    if(!motionEnabled||recording||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var dpr = Math.min(2, window.devicePixelRatio || 1), W = root.offsetWidth, H = root.offsetHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    var c = cv.getContext('2d'), ps = [];
    for (var i = 0; i < 90; i++) {
      var a = -Math.PI / 2 + (Math.random() - 0.5) * 1.9, v = 380 + Math.random() * 420;
      ps.push({ x: W / 2 + (Math.random() - 0.5) * 40, y: 180, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, vr: (Math.random() - 0.5) * 14, w: 5 + Math.random() * 5, h: 8 + Math.random() * 6, col: COLORS[i % COLORS.length], t: 0, life: 1.6 + Math.random() * 0.9 });
    }
    var last = performance.now();
    cancelAnimationFrame(raf);
    (function f(now) {
      if(!root.isConnected||document.hidden||document.body.classList.contains('has-learning-dialog')||!motionEnabled||recording||matchMedia('(prefers-reduced-motion: reduce)').matches){c.clearRect(0,0,W,H);return;}
      var dt = Math.min(0.033, (now - last) / 1000), alive = 0; last = now;
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
      ps.forEach(function (p) {
        p.t += dt;
        if (p.t > p.life || p.y > H + 20) return;
        alive++;
        p.vy += 900 * dt; p.vx *= 0.985; p.vy *= 0.985;
        p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
        c.save(); c.translate(p.x, p.y); c.rotate(p.r);
        c.globalAlpha = Math.min(1, (p.life - p.t) / 0.4);
        c.scale(1, Math.cos(p.t * 9 + p.w));
        c.fillStyle = p.col; c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        c.restore();
      });
      if (alive) raf = requestAnimationFrame(f); else c.clearRect(0, 0, W, H);
    })(last);
  }

const change=()=>{if([...root.querySelectorAll(".u014-in")].every(i=>i.checked))confetti()};root.addEventListener("change",change);moreCleanup.push(()=>{cancelAnimationFrame(raf);root.removeEventListener("change",change);cv.remove()});}

let moreCleanup=[];
const moreParts={"471": "<div class=\"ux u471\">\n  <button type=\"button\" class=\"u471-b\"><svg class=\"u471-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m15.5 15.5 4.5 4.5\"/></svg><span class=\"u471-l\">Search docs</span><span class=\"u471-ks\" aria-hidden=\"true\"><kbd class=\"u471-k\"><span class=\"u471-t\">⌘</span></kbd><kbd class=\"u471-k\"><span class=\"u471-t\">K</span></kbd></span></button>\n</div>", "466": "<div class=\"ux u466\">\n  <ul class=\"u466-ch\" aria-label=\"Notifications\">\n    <li class=\"u466-c\"><i style=\"background:#22B07D\"><svg viewBox=\"0 0 12 12\"><path d=\"M6 1.5c2.8 0 4.8 1.8 4.8 4.1S8.8 9.7 6 9.7c-.5 0-1-.1-1.4-.2L2.3 10.6l.6-1.9C1.8 7.9 1.2 6.8 1.2 5.6 1.2 3.3 3.2 1.5 6 1.5z\"/></svg></i>3 new messages</li>\n    <li class=\"u466-c\"><i style=\"background:#F29A2E\"><svg viewBox=\"0 0 12 12\"><path d=\"M3.4 1.2c.3 0 .6.3.6.6V2.4h4V1.8c0-.3.3-.6.6-.6s.6.3.6.6V2.4h.4c.8 0 1.4.6 1.4 1.4v5.4c0 .8-.6 1.4-1.4 1.4H2.4c-.8 0-1.4-.6-1.4-1.4V3.8c0-.8.6-1.4 1.4-1.4h.4V1.8c0-.3.3-.6.6-.6zM2.2 5v4.2c0 .1.1.2.2.2h7.2c.1 0 .2-.1.2-.2V5z\"/></svg></i>Meeting in 10 min</li>\n    <li class=\"u466-c\"><i style=\"background:#3D8BFF\"><svg viewBox=\"0 0 12 12\"><path d=\"M5.5 1.1c.3-.1.7-.1 1 0l3.6 1.6c.4.2.6.5.6.9v4.8c0 .4-.2.7-.6.9L6.5 10.9c-.3.1-.7.1-1 0L1.9 9.3c-.4-.2-.6-.5-.6-.9V3.6c0-.4.2-.7.6-.9zM6 2.3 3.1 3.6 6 4.9l2.9-1.3z\"/></svg></i>Out for delivery</li>\n    <li class=\"u466-c\"><i style=\"background:#F2557A\"><svg viewBox=\"0 0 12 12\"><path d=\"M6 10.3S1.2 7.6 1.2 4.4c0-1.5 1.1-2.6 2.5-2.6 1 0 1.8.6 2.3 1.4.5-.8 1.3-1.4 2.3-1.4 1.4 0 2.5 1.1 2.5 2.6 0 3.2-4.8 5.9-4.8 5.9z\"/></svg></i>12 likes</li>\n  </ul>\n  <div class=\"u466-cd\">\n    <span class=\"u466-rg\" aria-hidden=\"true\">\n      <svg class=\"u466-rs\" viewBox=\"0 0 52 52\"><circle class=\"bg\" cx=\"26\" cy=\"26\" r=\"23\"/><circle class=\"fg\" cx=\"26\" cy=\"26\" r=\"23\"/></svg>\n      <svg class=\"u466-mn\" viewBox=\"0 0 24 24\"><path d=\"M14.6 3.2a8.6 8.6 0 1 0 6.2 13.9 7.2 7.2 0 0 1-6.2-13.9z\"/></svg>\n      <b class=\"u466-tm\">25:00</b>\n    </span>\n    <span class=\"u466-tx\"><b id=\"u466-t\">Focus mode</b><span>Pause alerts</span></span>\n    <button type=\"button\" class=\"u466-sw\" role=\"switch\" aria-checked=\"false\" aria-labelledby=\"u466-t\"></button>\n  </div>\n  <p class=\"u466-live\" role=\"status\"></p>\n</div>", "139": "<div class=\"ux u139\"><h3>A small forest in the city</h3><button class=\"anchor\" data-anchor=\"0\" aria-pressed=\"false\">Rooftop gardens hold rainwater for a while.</button><button class=\"anchor\" data-anchor=\"1\" aria-pressed=\"false\">Shade lowers the summer heat.</button><aside class=\"margin\" hidden><textarea aria-label=\"Note for the selected sentence\">Check the drainage too</textarea></aside></div>", "255": "<div class=\"ux u255\"><div class=\"u255-bd\"></div></div>"};
function moreSetup(){moreCleanup.forEach(f=>f());moreCleanup=[];const panel=document.querySelector('#lx-learning-tools'),toolbar=document.querySelector('.lx-tools');if(!role||!panel)return;
const searchSlot=document.createElement('div');searchSlot.className='lx-key-launcher';searchSlot.innerHTML=moreParts['471'];toolbar.append(searchSlot);searchSlot.firstElementChild.dataset.theme='light';searchSlot.querySelector('.u471-l').textContent=L('快捷搜索','Quick search');moreMount471(searchSlot.firstElementChild);
const headings={'466':L('专注练习','Focus practice'),'139':L('我的中文便签','My Mandarin notes'),'255':L('期末项目计划','Capstone plan')};
['466','139','255'].forEach(id=>{const slot=document.createElement('section');slot.className='lx-extra-tool';slot.innerHTML='<h2>'+headings[id]+'</h2>'+moreParts[id];panel.append(slot);const root=slot.querySelector('.ux');root.dataset.theme='light';
if(id==='466'){root.querySelector('.u466-tx b').textContent=L('专注计时','Focus timer');root.querySelector('.u466-tx span').textContent=L('五分钟，专心练习','Five minutes of practice');root.querySelector('.u466-tm').textContent='05:00';root.querySelectorAll('.u466-c').forEach((el,i)=>{el.lastChild.textContent=[L('听一遍','Listen'),L('读一读','Read'),L('说一句','Speak'),L('休息一下','Take a break')][i]});root.querySelector('.u466-ch').setAttribute('aria-label',L('练习提示','Practice reminders'));moreMount466(root)}
if(id==='139'){root.querySelector('h3').textContent=L('记下想说的话','Keep your ideas');root.querySelectorAll('.anchor').forEach((b,i)=>b.textContent=[L('今天学到的词语','Words I learned'),L('我想问老师的问题','Questions for my teacher')][i]);root.querySelector('textarea').setAttribute('aria-label',L('学习便签，仅本机保存','Learning note, saved locally'));root.querySelector('textarea').maxLength=2000;moreMount139(root)}
if(id==='255'){const hint=document.createElement('p');hint.className='lx-tool-hint';hint.textContent=L('个人计划，不改变作业成绩。拖动、左右键或阶段菜单均可移动卡片。','Personal plan, not grades. Move cards by dragging, arrow keys or stage menus.');slot.insertBefore(hint,root);moreMount255(root)}
});const plan=panel.querySelector('.u014');if(plan)moreCelebration(plan);const focus=panel.querySelector('.u466');const pause=()=>focus?.setAttribute('data-paused',String(document.hidden));document.addEventListener('visibilitychange',pause);moreCleanup.push(()=>document.removeEventListener('visibilitychange',pause));if(focus&&window.IntersectionObserver){const io=new IntersectionObserver(entries=>entries.forEach(e=>e.target.setAttribute('data-paused',String(!e.isIntersecting||document.hidden))));io.observe(focus);moreCleanup.push(()=>io.disconnect());}pause();
}
document.addEventListener('grayson-render',moreSetup);window.addEventListener('pagehide',()=>moreCleanup.forEach(f=>f()));moreSetup();
