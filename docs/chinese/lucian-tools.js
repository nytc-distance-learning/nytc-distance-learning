/* Lucian UX/UI Prompt #014 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#014 */
/* Lucian UX/UI Prompt #044 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#044 */
/* Lucian UX/UI Prompt #046 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#046 */
/* Lucian UX/UI Prompt #435 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#435 */
function lxMount014(root){

  
  var ins = Array.prototype.slice.call(root.querySelectorAll('.u014-in'));
  var num = root.querySelector('.u014-num');
  function update() {
    var n = ins.filter(function (i) { return i.checked; }).length;
    root.style.setProperty('--p', (n / ins.length).toFixed(3));
    num.textContent = n + '/' + ins.length;
    root.classList.toggle('is-all', n === ins.length);
  }
  ins.forEach(function (i,k) { i.checked=!!data.lucianChecklist?.[role]?.[k];i.addEventListener('change',function(){data.lucianChecklist??={};data.lucianChecklist[role]??={};data.lucianChecklist[role][k]=i.checked;if(!save())return;update();toast(L("学习计划已保存","Learning plan saved"));}); });
  update();

}
function lxMount044(root){

  
  var items = Array.prototype.slice.call(root.querySelectorAll('.u044-it'));
  var qs = items.map(function (it) { return it.querySelector('.u044-q'); });
  var uid = 'u044-' + Math.random().toString(36).slice(2, 7);
  items.forEach(function (it, i) {
    var q = qs[i], body = it.querySelector('.u044-body');
    q.id = uid + '-q' + i; body.id = uid + '-a' + i;
    q.setAttribute('aria-controls', body.id); body.setAttribute('aria-labelledby', q.id);
  });
  function set(it, open) {
    it.classList.toggle('open', open);
    it.querySelector('.u044-q').setAttribute('aria-expanded', String(open));
    it.querySelector('.u044-a a').tabIndex = open ? 0 : -1;it.querySelector('.u044-body').inert=!open;
  }
  items.forEach(function (it, i) {
    set(it, it.classList.contains('open'));
    qs[i].addEventListener('click', function () {
      var willOpen = !it.classList.contains('open');
      items.forEach(function (o) { if (o !== it) set(o, false); });
      set(it, willOpen);
    });
    qs[i].addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowUp' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? qs.length - 1 : -2;
      if (n === -2) return;
      e.preventDefault();
      qs[(n + qs.length) % qs.length].focus();
    });
    it.querySelector('.u044-a a').addEventListener('click', function (e) { e.preventDefault(); });
  });

}
function lxMount046(root){

  
  var input = root.querySelector('.u046-in'), list = root.querySelector('.u046-list');
  var hl = root.querySelector('.u046-hl'), key = root.querySelector('.u046-key');
  var done = root.querySelector('.u046-done'), field = root.querySelector('.u046-field');
  var body = root.querySelector('.u046-body');
  var uid = 'u046-' + Math.random().toString(36).slice(2, 7);
  var mac = /Mac|iPhone|iPad/.test(navigator.platform || '');
  var I = {
    doc: '<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20z"/><path d="M14 3.5v4h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',
    user: '<circle cx="10" cy="8.5" r="3.5"/><path d="M3.5 19.5c.8-3.4 3.4-5 6.5-5 1.6 0 3 .4 4.2 1.3M18 14v6M15 17h6"/>',
    out: '<path d="M12 15V4M8 8l4-4 4 4M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>'
  };
  var DATA = nav().map(function(x){return {g:L('课堂页面','Classroom pages'),n:x[2],ic:'doc',v:x[0],c:'#2459ad'};}).concat(tasks().map(function(x){return {g:L('作业','Assignments'),n:L(x.zh,x.en),ic:'doc',v:'work',id:x.id,c:'#df8050'};}));
  var opts = [], act = 0, closed = false, doneT = 0;
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hit(name, q) {
    if (!q) return esc(name);
    var i = name.toLowerCase().indexOf(q);
    return esc(name.slice(0, i)) + '<mark>' + esc(name.slice(i, i + q.length)) + '</mark>' + esc(name.slice(i + q.length));
  }
  function render() {
    var q = input.value.trim().toLowerCase();
    var found = DATA.filter(function (d) { return !q || d.n.toLowerCase().indexOf(q) >= 0; });
    var html = '', g = '', n = 0;
    found.forEach(function (d) {
      if (d.g !== g) { g = d.g; html += '<li class="u046-g" role="presentation">' + g + '</li>'; }
      html += '<li class="u046-op" role="option" id="' + uid + '-' + n + '" data-n="' + esc(d.n) + '" style="--i:' + n + '" aria-selected="false"><span class="u046-ic' + (d.c ? '' : ' plain') + '"' + (d.c ? ' style="--c:' + d.c + '"' : '') + ' aria-hidden="true"><svg viewBox="0 0 24 24">' + I[d.ic] + '</svg></span><span>' + hit(d.n, q) + '</span>' + (d.k ? '<kbd class="u046-kbd">' + d.k + '</kbd>' : '') + '</li>';
      n++;
    });
    if (!n) html = '<li class="u046-empty" role="presentation"><b>没有结果 / No results: ' + esc(input.value.trim()) + '’</b>请换一个关键词 / Try another word</li>';
    list.innerHTML = html;
    opts = Array.prototype.slice.call(list.querySelectorAll('.u046-op'));
    opts.forEach(function (o, i) {
      o.addEventListener('pointermove', function () { if (act !== i) mark(i); });
      o.addEventListener('click', function () { mark(i); run(); });
    });
    hl.style.opacity = n ? '1' : '0';
    mark(0, true);
  }
  function mark(i, instant) {
    if (!opts.length) { input.removeAttribute('aria-activedescendant'); return; }
    act = (i + opts.length) % opts.length;
    opts.forEach(function (o, k) { o.setAttribute('aria-selected', String(k === act)); });
    input.setAttribute('aria-activedescendant', opts[act].id);
    if (instant) { hl.style.transition = 'none'; }
    var o = opts[act], top = o.offsetTop + 6;
    hl.style.setProperty('--y', top + 'px');
    if (instant) { void hl.offsetWidth; hl.style.transition = ''; }
    if (top + o.offsetHeight > body.scrollTop + body.clientHeight) body.scrollTo({ top: top + o.offsetHeight - body.clientHeight + 6, behavior: instant ? 'auto' : 'smooth' });
    else if (top < body.scrollTop + 30) body.scrollTo({ top: act === 0 ? 0 : top - 30, behavior: instant ? 'auto' : 'smooth' });
  }
  function run() {
    if (!opts[act]) return;
    var name = opts[act].getAttribute('data-n');
    opts[act].animate([{ transform: 'scale(.97)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
    const command=DATA.find(d=>d.n===name);if(command){if(command.id)currentId=command.id;go(command.v);return;}
    done.classList.add('show');
    clearTimeout(doneT);
    doneT = setTimeout(function () { if (root.isConnected) setClosed(true); }, 650);
  }
  function setClosed(v) {
    closed = v;
    root.classList.toggle('is-closed', v);
    input.setAttribute('aria-expanded', String(!v));
    key.textContent = v ? (mac ? '⌘K' : 'Ctrl K') : 'esc';
    body.inert=v;root.querySelector('.u046-foot').inert=v;if (v) { input.value = ''; input.blur(); setTimeout(function () { if (closed) { done.classList.remove('show'); render(); } }, 500); }
    else { done.classList.remove('show'); input.focus(); }
  }
  input.addEventListener('input', function () { if (closed) setClosed(false); render(); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (closed) setClosed(false); else mark(act + (e.key === 'ArrowDown' ? 1 : -1)); }
    else if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); if (closed) setClosed(false); else run(); }
    else if (e.key === 'Escape' && !closed) { e.preventDefault(); e.stopPropagation(); setClosed(true); }
  });
  field.addEventListener('pointerdown', function () { if (closed) { clearTimeout(doneT); setClosed(false); } });
  function onKey(e) {
    if (!root.isConnected) { document.removeEventListener('keydown', onKey); return; }
    if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
      var a = document.activeElement;
      if (a && a !== document.body && !root.contains(a)) return;
      e.preventDefault(); setClosed(!closed);
    }
  }
  document.addEventListener('keydown', onKey);lxCleanups.push(()=>{document.removeEventListener('keydown',onKey);clearTimeout(doneT)});
  input.setAttribute('aria-controls',uid+'-list');list.id=uid+'-list';render();

setClosed(true);
}
function lxMount435(root){

  
  var tr = root.querySelector('.u435-tr'), rg = root.querySelector('.u435-rg');
  var rm = !motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = { saved: '', undone: '', undo: '', close: L('关闭通知','Dismiss notification') };
  var H = 56, GAP = 8, LIFE = 4500, MAX = 3;
  var toasts = [], open = false, paused = false;

  function layout() {
    var live = toasts.filter(function (t) { return !t.gone; }), n = live.length;
    live.forEach(function (t, k) {
      var i = n - 1 - k;
      var y = open ? -i * (H + GAP) : -i * 11, s = open ? 1 : 1 - i * 0.055;
      t.el.style.setProperty('--y', y + 'px');
      t.el.style.setProperty('--s', s.toFixed(3));
      t.el.style.setProperty('--o', i < MAX ? 1 : 0);
      t.el.style.zIndex = String(20 - i);
      t.el.classList.toggle('is-back', !open && i > 0);
    });
    rg.style.height = (open && n > 1 ? n * H + (n - 1) * GAP : H + 20) + 'px';
  }
  function timer(t) {
    clearTimeout(t.tm);
    t.t0 = Date.now();
    if (!paused) t.tm = setTimeout(function () { if (root.isConnected) dismiss(t); }, t.left);
  }
  function bar(t, ms) {
    var pb = t.el.querySelector('.u435-pb');
    pb.innerHTML = '<i style="animation-duration:' + ms + 'ms"></i>';
    t.left = ms;
    timer(t);
  }
  function make(animate) {
    var el = document.createElement('div');
    el.className = 'u435-t';
    el.setAttribute('role', 'status');
    el.innerHTML = '<span class="u435-ic" aria-hidden="true"><span class="ok"><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9"/></svg></span><span class="bk"><svg viewBox="0 0 24 24"><path d="M9 14 4.5 9.5 9 5"/><path d="M4.5 9.5h9a5.5 5.5 0 0 1 0 11H11"/></svg></span></span>' +
      '<span class="u435-tx"><b></b><b aria-hidden="true"></b></span><button type="button" class="u435-un"></button><button type="button" class="u435-x"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><span class="u435-pb" aria-hidden="true"></span>';
    var bs = el.querySelectorAll('.u435-tx b');
    bs[0].textContent = T.saved; bs[1].textContent = T.undone;
    el.querySelector('.u435-un').hidden=true;
    el.querySelector('.u435-x').setAttribute('aria-label', T.close);
    var t = { el: el };
    el.querySelector('.u435-x').addEventListener('click', function () { dismiss(t); });
    el.querySelector('.u435-un').addEventListener('click', function () {
      if (t.undone) return;
      t.undone = true;
      el.classList.add('is-undo');
      bs[0].setAttribute('aria-hidden', 'true'); bs[1].removeAttribute('aria-hidden');
      el.querySelector('.u435-x').focus({ preventScroll: true });
      bar(t, 2000);
    });
    swipe(t);
    toasts.push(t);
    if (animate && !rm) {
      el.classList.add('is-in');
      el.style.setProperty('--y', '84px'); el.style.setProperty('--s', '.9'); el.style.setProperty('--o', '0');
      el.style.transition = 'none';
      rg.appendChild(el);
      void el.offsetWidth;
      el.style.transition = '';
    } else rg.appendChild(el);
    bar(t, LIFE);
    var live = toasts.filter(function (x) { return !x.gone; });
    if (live.length > MAX) dismiss(live[0], 0, true);
    layout();
    return t;
  }
  function dismiss(t, dir, quiet) {
    if (t.gone) return;
    t.gone = true;
    clearTimeout(t.tm);
    var el = t.el;
    if (el.contains(document.activeElement)) { var other = toasts.filter(function (x) { return !x.gone; }).pop(); (other ? other.el.querySelector('.u435-x') : tr).focus({ preventScroll: true }); }
    el.style.pointerEvents = 'none';
    var done = function () { el.remove(); var i = toasts.indexOf(t); if (i >= 0) toasts.splice(i, 1); };
    layout();
    if (rm || !el.animate) { done(); return; }
    var y = el.style.getPropertyValue('--y') || '0px', s = el.style.getPropertyValue('--s') || '1';
    if (dir) {
      var v = Math.max(1.2, Math.abs(t.v || 0)), dist = 380, dur = Math.max(160, Math.min(320, dist / v));
      el.classList.add('is-drag');
      el.animate([{ transform: 'translate3d(' + (t.dx || 0) + 'px,' + y + ',0) scale(' + s + ')', opacity: 1 }, { transform: 'translate3d(' + dir * dist + 'px,' + y + ',0) scale(' + s + ') rotate(' + dir * 6 + 'deg)', opacity: 0 }], { duration: dur, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }).onfinish = done;
    } else {
      el.animate([{ opacity: quiet ? 0 : 1 }, { transform: 'translate3d(0,calc(' + y + ' + 14px),0) scale(' + (s * 0.94) + ')', opacity: 0 }], { duration: 260, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' }).onfinish = done;
    }
  }
  function swipe(t) {
    var el = t.el, on = false, x0 = 0, last = [];
    el.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || e.target.closest('button') || t.gone) return;
      on = true; x0 = e.clientX; t.dx = 0; t.v = 0; last = [[e.clientX, e.timeStamp]];
      el.classList.add('is-drag');
      try { el.setPointerCapture(e.pointerId); } catch (er) {  }
    });
    el.addEventListener('pointermove', function (e) {
      if (!on) return;
      var k = root.getBoundingClientRect().width / root.offsetWidth || 1;
      t.dx = (e.clientX - x0) / k;
      last.push([e.clientX, e.timeStamp]);
      if (last.length > 5) last.shift();
      el.style.setProperty('--x', t.dx.toFixed(1) + 'px');
      el.style.opacity = String(Math.max(0.35, 1 - Math.abs(t.dx) / 320));
    });
    var end = function () {
      if (!on) return;
      on = false;
      var a = last[0], b = last[last.length - 1], k = root.getBoundingClientRect().width / root.offsetWidth || 1;
      t.v = b && a && b[1] > a[1] ? (b[0] - a[0]) / k / (b[1] - a[1]) : 0;
      el.style.opacity = '';
      if (Math.abs(t.dx) > 80 || Math.abs(t.v) > 0.6) { dismiss(t, (Math.abs(t.v) > 0.6 ? t.v : t.dx) > 0 ? 1 : -1); return; }
      el.classList.remove('is-drag');
      el.style.setProperty('--x', '0px');
      t.dx = 0;
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }
  function setOpen(v) {
    if (open === v) return;
    open = v;
    paused = v;
    rg.classList.toggle('is-paused', v);
    toasts.forEach(function (t) {
      if (t.gone) return;
      if (v) { clearTimeout(t.tm); t.left = Math.max(500, t.left - (Date.now() - t.t0)); } else timer(t);
    });
    layout();
  }
  var leaveT = 0;
  rg.addEventListener('pointerenter', function () { clearTimeout(leaveT); setOpen(true); });
  rg.addEventListener('pointerleave', function () { clearTimeout(leaveT); leaveT = setTimeout(function () { if (!rg.contains(document.activeElement)) setOpen(false); }, 120); });
  rg.addEventListener('focusin', function () { setOpen(true); });
  rg.addEventListener('focusout', function (e) { if (!rg.contains(e.relatedTarget)) setOpen(false); });
  rg.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var el = e.target.closest('.u435-t'), t = toasts.filter(function (x) { return x.el === el; })[0];
    if (t && !t.gone) { e.preventDefault(); e.stopPropagation(); dismiss(t); }
  });
  tr.addEventListener('click', function () { make(true); });
  lxToastPush=function(message){T.saved=message;make(true);};lxCleanups.push(()=>{toasts.forEach(t=>clearTimeout(t.tm));clearTimeout(leaveT);lxToastPush=null;});

}
let lxCleanups=[],lxToastPush=null;
const lxParts={"014": "<div class=\"ux u014\">\n  <div class=\"u014-head\">\n    <div>\n      <b>Today</b>\n      <span class=\"u014-sub\" aria-live=\"polite\"><span>Friday, October 10</span><span>All done for today</span></span>\n    </div>\n    <div class=\"u014-ring\" aria-hidden=\"true\">\n      <svg viewBox=\"0 0 48 48\"><circle class=\"bg\" cx=\"24\" cy=\"24\" r=\"20\"/><circle class=\"fg\" cx=\"24\" cy=\"24\" r=\"20\"/></svg>\n      <span class=\"u014-num\">1/4</span>\n      <span class=\"u014-done\"><svg viewBox=\"0 0 16 16\"><path d=\"M3.5 8.4l3 3 6-6.4\"/></svg></span>\n    </div>\n  </div>\n  <ul class=\"u014-list\">\n    <li><label class=\"u014-row\"><input class=\"u014-in\" type=\"checkbox\" checked><span class=\"u014-box\" aria-hidden=\"true\"><svg viewBox=\"0 0 26 26\"><path d=\"M7.5 13.5l3.8 3.8 7.4-8\"/></svg></span><span class=\"u014-t\">Design review meeting</span><span class=\"u014-tag\" style=\"--k:var(--ux-accent)\">10:00</span></label></li>\n    <li><label class=\"u014-row\"><input class=\"u014-in\" type=\"checkbox\"><span class=\"u014-box\" aria-hidden=\"true\"><svg viewBox=\"0 0 26 26\"><path d=\"M7.5 13.5l3.8 3.8 7.4-8\"/></svg></span><span class=\"u014-t\">Polish onboarding copy</span><span class=\"u014-tag\" style=\"--k:var(--ux-warn)\">Urgent</span></label></li>\n    <li><label class=\"u014-row\"><input class=\"u014-in\" type=\"checkbox\"><span class=\"u014-box\" aria-hidden=\"true\"><svg viewBox=\"0 0 26 26\"><path d=\"M7.5 13.5l3.8 3.8 7.4-8\"/></svg></span><span class=\"u014-t\">Write release notes</span><span class=\"u014-tag\" style=\"--k:var(--ux-mint)\">Docs</span></label></li>\n    <li><label class=\"u014-row\"><input class=\"u014-in\" type=\"checkbox\"><span class=\"u014-box\" aria-hidden=\"true\"><svg viewBox=\"0 0 26 26\"><path d=\"M7.5 13.5l3.8 3.8 7.4-8\"/></svg></span><span class=\"u014-t\">Evening run, 5 km</span><span class=\"u014-tag\" style=\"--k:var(--ux-danger)\">Personal</span></label></li>\n  </ul>\n</div>", "044": "<div class=\"ux u044\">\n  <div class=\"u044-it open\">\n    <button class=\"u044-q\" type=\"button\" aria-expanded=\"true\"><span class=\"u044-n\">01</span><span class=\"u044-t\">Can I cancel anytime?</span><span class=\"u044-pm\" aria-hidden=\"true\"></span></button>\n    <div class=\"u044-body\" role=\"region\"><div><div class=\"u044-a\"><p>Yes — cancel right from Billing in Settings. You keep access until your next billing date.</p><a href=\"#\">How to cancel <i aria-hidden=\"true\">→</i></a></div></div></div>\n  </div>\n  <div class=\"u044-it\">\n    <button class=\"u044-q\" type=\"button\" aria-expanded=\"false\"><span class=\"u044-n\">02</span><span class=\"u044-t\">How many people can I invite?</span><span class=\"u044-pm\" aria-hidden=\"true\"></span></button>\n    <div class=\"u044-body\" role=\"region\"><div><div class=\"u044-a\"><p>The Team plan allows up to 40 people. Added seats apply from your next bill.</p><a href=\"#\">Compare plans <i aria-hidden=\"true\">→</i></a></div></div></div>\n  </div>\n  <div class=\"u044-it\">\n    <button class=\"u044-q\" type=\"button\" aria-expanded=\"false\"><span class=\"u044-n\">03</span><span class=\"u044-t\">Where are my files saved?</span><span class=\"u044-pm\" aria-hidden=\"true\"></span></button>\n    <div class=\"u044-body\" role=\"region\"><div><div class=\"u044-a\"><p>Everything saves to its project automatically, and you can restore versions for 30 days.</p><a href=\"#\">About version history <i aria-hidden=\"true\">→</i></a></div></div></div>\n  </div>\n  <div class=\"u044-it\">\n    <button class=\"u044-q\" type=\"button\" aria-expanded=\"false\"><span class=\"u044-n\">04</span><span class=\"u044-t\">Is there a student discount?</span><span class=\"u044-pm\" aria-hidden=\"true\"></span></button>\n    <div class=\"u044-body\" role=\"region\"><div><div class=\"u044-a\"><p>Verify with a school email and get Pro free for a year.</p><a href=\"#\">Verify student status <i aria-hidden=\"true\">→</i></a></div></div></div>\n  </div>\n</div>", "046": "<div class=\"ux u046\">\n  <div class=\"u046-pal\">\n    <label class=\"u046-field\">\n      <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16l4.5 4.5\"/></svg>\n      <input class=\"u046-in\" type=\"text\" role=\"combobox\" aria-expanded=\"true\" aria-autocomplete=\"list\" autocomplete=\"off\" spellcheck=\"false\" placeholder=\"Search or type a command\" aria-label=\"Search commands\">\n      <kbd class=\"u046-kbd u046-key\">esc</kbd>\n    </label>\n    <div class=\"u046-body\"><span class=\"u046-hl\" aria-hidden=\"true\"></span><ul class=\"u046-list\" role=\"listbox\" aria-label=\"Commands\"></ul></div>\n    <div class=\"u046-foot\" aria-hidden=\"true\"><span><kbd class=\"u046-kbd\">↑↓</kbd>Move</span><span><kbd class=\"u046-kbd\">↵</kbd>Run</span><span class=\"u046-done\"></span></div>\n  </div>\n</div>", "435": "<div class=\"ux u435\">\n  <button type=\"button\" class=\"u435-tr\">Save</button>\n  <section class=\"u435-rg\" aria-label=\"Notifications\"></section>\n</div>"};
const lxOldLayout=layout;
layout=function(body){return lxOldLayout(`<section class="lx-tools" aria-label="${L('学习工具','Learning tools')}"><div id="lx-search-slot"></div><button class="btn secondary" id="lx-tools-toggle" aria-expanded="false" aria-controls="lx-learning-tools">${L('学习工具箱','Learning toolbox')} ＋</button></section><section id="lx-learning-tools" class="lx-learning-tools" hidden><div id="lx-plan-slot"></div><div id="lx-help-slot"></div></section>`+body)};
const lxOldToast=toast;
toast=function(message){if(lxToastPush)lxToastPush(message);else lxOldToast(message)};
function lxEnhance(){
 lxCleanups.forEach(f=>f());lxCleanups=[];
 document.querySelector('#lx-toast-host')?.remove();
 if(!role)return;
 const slot=document.querySelector('#lx-search-slot');if(!slot)return;
 slot.innerHTML=lxParts['046'];const search=slot.firstElementChild;
 search.dataset.theme='light';search.querySelector('input').placeholder=L('搜索页面、作业…','Search pages, assignments…');search.querySelector('input').setAttribute('aria-label',L('搜索页面和作业','Search pages and assignments'));search.querySelector('.u046-foot').innerHTML='<span>↑↓ '+L('选择','Select')+'</span><span>↵ '+L('打开','Open')+'</span><span class="u046-done"></span>';search.querySelector('.u046-list').setAttribute('aria-label',L('页面和作业','Pages and assignments'));lxMount046(search);
 const plan=document.querySelector('#lx-plan-slot');plan.innerHTML=lxParts['014'];const p=plan.firstElementChild;p.dataset.theme='light';p.querySelector('.u014-head b').textContent=L('我的学习计划','My learning plan');p.querySelector('.u014-sub span').textContent=L('自己勾选 · 不计入成绩','Self-check · not graded');p.querySelector('.u014-sub span+span').textContent=L('计划完成，继续加油！','Plan complete. Well done!');
 const labels=role==='teacher'?[L('查看学生作业','Check student work'),L('写下具体反馈','Give specific feedback'),L('安排下节课堂','Plan the next lesson'),L('发送班级公告','Post a class announcement')]:role==='parent'?[L('查看孩子作品','View learner work'),L('阅读教师反馈','Read teacher feedback'),L('鼓励中文表达','Encourage Mandarin'),L('查看课表','Check class schedule')]:[L('听一遍示范','Listen to a model'),L('开口练习','Practise speaking'),L('提交一份作业','Submit an assignment'),L('回看老师反馈','Read teacher feedback')];
 p.querySelectorAll('.u014-t').forEach((el,i)=>el.textContent=labels[i]);p.querySelectorAll('.u014-tag').forEach(el=>el.remove());lxMount014(p);
 const help=document.querySelector('#lx-help-slot');help.innerHTML=lxParts['044'];const h=help.firstElementChild;h.dataset.theme='light';
 const faqs=[[L('录音作业如何提交？','How do I submit audio?'),L('打开“我的作业”，选择录音任务，录制或上传音频，试听后提交。','Open Assignments, select an audio task, record or upload, listen and submit.'),'assignments'],[L('老师在哪里批改？','Where do teachers review?'),L('切换老师演示身份，在“作业与批改”中打开已提交作品并填写反馈。','Switch to the teacher demo and open submitted work in Assignments & review.'),'assignments'],[L('进度如何计算？','How is progress calculated?'),L('作业完成依据教师确认；个人计划勾选与练习次数不会替代教师评价。','Assignment completion uses teacher approval. Checklist ticks do not replace assessment.'),'progress'],[L('作业保存在什么地方？','Where is work stored?'),L('当前原型保存在本机浏览器；请在“资料与备份”导出。还没有云端或跨设备同步。','This prototype saves in this browser. Export from Data & backup; cloud sync is not connected.'),'settings']];
 h.querySelectorAll('.u044-it').forEach((it,i)=>{it.querySelector('.u044-t').textContent=faqs[i][0];it.querySelector('p').textContent=faqs[i][1];const a=it.querySelector('a');a.textContent=L('前往查看 →','Open page →');a.href='#'+faqs[i][2];a.addEventListener('click',e=>{e.preventDefault();go(faqs[i][2])})});lxMount044(h);
 const toggle=document.querySelector('#lx-tools-toggle');toggle.addEventListener('click',()=>{const panel=document.querySelector('#lx-learning-tools');panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));toggle.textContent=L('学习工具箱','Learning toolbox')+(panel.hidden?' ＋':' −')});
 const host=document.createElement('div');host.id='lx-toast-host';host.innerHTML=lxParts['435'];document.body.append(host);host.querySelector('.u435-tr').hidden=true;host.querySelector('.u435-rg').setAttribute('aria-label',L('操作通知','Notifications'));host.firstElementChild.dataset.theme='light';lxMount435(host.firstElementChild);
}
document.addEventListener('grayson-render',lxEnhance);window.addEventListener('pagehide',()=>lxCleanups.forEach(f=>f()));render();
