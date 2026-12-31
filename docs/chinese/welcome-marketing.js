'use strict';
// Use the same picture-book source during first paint and when opening the zoom view.
// Course practice has its own wide conversational illustration.
function welcomeChildren(){
 if(role)return '<img class="welcome-children" src="illustrations/zodiac/listen.webp" width="1672" height="941" loading="lazy" style="width:100%;height:auto;object-fit:contain" alt="'+esc(L('小龙和小狗用话筒练习中文对话。','Dragon and Puppy practice a Mandarin conversation at a microphone.'))+'">';
 return '<img class="welcome-children welcome-storybook-hero" src="illustrations/zodiac/welcome.webp" width="1536" height="1024" fetchpriority="high" decoding="async" alt="'+esc(L('两位同学打开绘本，遇见了小龙和小兔。','Two students meet Dragon and Rabbit in a pop-up book in a Chinese garden.'))+'">';
}
login=function(){return `<div class="public-home"><nav class="public-links" aria-label="${L('网站导航','Website navigation')}"><a href="#welcome-learning">${L('怎么学中文','How learning works')}</a><a href="#welcome-families">${L('学生与家长','Students & families')}</a><a href="#welcome-standards">${L('课程依据','Our curriculum')}</a><a href="#code-entry" class="public-enter">${L('输入 code 进入课堂','Enter with a code')}</a></nav>
<section class="kids-hero"><div class="kids-hero-inner"><div class="kids-hero-copy"><p class="stage-line">${L('第一阶段　/　24 周　/　在线直播','STAGE 1　/　24 WEEKS　/　LIVE ONLINE')}</p><h1>${L('在文化探索中<br><span>学中文</span>','Learn Mandarin.<br><span>Discover culture.</span>')}</h1><p class="kids-hero-description">${L('从打招呼开始，点一杯珍珠奶茶，分享一个故事。和同学一起学中文，适合零基础的初高中生。','Start with a greeting. Order bubble tea. Share a story. Learn Mandarin with classmates in a live course for middle and high school beginners.')}</p>
<form id="loginform" class="kids-code-form"><label for="code" id="code-entry">${L('已经有课堂 code？','Already have a classroom code?')}</label><div><input id="code" class="code" name="code" placeholder="${L('输入课堂 code','Enter classroom code')}" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" required aria-describedby="codehelp"><button class="btn" type="submit">${L('进入课堂','Enter classroom')} ${I('play')}</button></div><p id="loginerror" class="error" role="alert"></p></form><p id="codehelp" class="kids-code-help">${L('学生、老师、家长使用各自的 code。无需姓名、邮箱或电话。','Students, teachers and families use their own codes. No name, email or phone needed.')}</p>
<details class="kids-demo"><summary>${L('还没有 code？先体验演示课堂','No code yet? Explore a demo classroom')}</summary><p>${L('公开 code 仅演示本机角色切换，不是正式身份验证。','Public demo codes switch roles in this browser, not production authentication.')}</p><div class="democodes">${[['student','2026'],['teacher','TEACH2026'],['parent','HOME2026']].map(([r,c])=>`<button data-act="fillcode" data-id="${r}" data-code="${c}"><span>${r==='student'?L('学生','Student'):r==='teacher'?L('老师','Teacher'):L('家长','Parent')}</span><b>${c}</b></button>`).join('')}</div></details></div>
<div class="kids-hero-art"><div class="kids-zoom-scene">${welcomeChildren()}</div><button class="kids-expand-art" data-buddy="welcome-zoom" aria-label="${L('放大儿童课堂插画','Enlarge classroom illustration')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg></button><div class="kids-sample"><span>${L('点一下，先学一句','Tap to try a little Chinese')}</span><b id="welcome-phrase" aria-live="polite">你好！</b><small id="welcome-pinyin">nǐ hǎo</small><div class="kids-topics" role="group" aria-label="${L('中文示范','Chinese examples')}"><button data-buddy="welcome-topic" data-topic="hello" aria-pressed="true">${L('问好','Hello')}</button><button data-buddy="welcome-topic" data-topic="numbers" aria-pressed="false">${L('数数','Numbers')}</button><button data-buddy="welcome-topic" data-topic="fruit" aria-pressed="false">${L('水果','Fruit')}</button>${companionControls()}</div><p id="buddy-world-status" role="status">${L('人物会随示范播放显示说话动作。','Characters respond when an example plays.')}</p></div></div></div></section>
<style>
section.public-film.wide-story{display:grid!important;grid-template-columns:minmax(260px,0.8fr) minmax(0,1.65fr)!important;align-items:center!important;gap:clamp(20px,3vw,48px)!important}
section.public-film.wide-story .public-film-player{width:100%!important;max-width:100%!important;min-width:0!important;height:auto!important;max-height:none!important;min-height:0!important;aspect-ratio:16/9!important;object-fit:contain!important;grid-column:2!important;grid-row:1!important;align-self:center!important;margin:0!important}
section.public-film.wide-story .learning-steps{grid-column:1/-1!important;grid-row:auto!important}
section.public-film.wide-story .public-film-copy{grid-column:1!important;grid-row:1!important;min-width:0}
@media(max-width:850px){section.public-film.wide-story{grid-template-columns:minmax(0,1fr)!important}section.public-film.wide-story .public-film-player{grid-column:1!important;grid-row:1!important}section.public-film.wide-story .public-film-copy{grid-row:2!important}}

section.public-film.wide-story .yun-frame{position:relative;isolation:isolate;align-self:center;grid-column:2;grid-row:1;min-width:0;width:100%;aspect-ratio:3/2}
.yun-frame>svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;filter:drop-shadow(0 5px 4px #164c632b)}
section.public-film.wide-story .yun-frame video.public-film-player:not(:fullscreen){position:absolute!important;inset:13.125% auto auto 6.666667%!important;width:86.666667%!important;height:73.125%!important;border:0!important;border-radius:3% / 5.333%!important;box-shadow:0 0 0 2px #fff6d5,0 0 0 4px #116476!important;transform:none!important}
@media(max-width:850px){section.public-film.wide-story .yun-frame{grid-column:1}}
</style><section class="public-film wide-story" aria-labelledby="public-film-title"><div class="public-film-copy"><span>${L('一分钟，走进我们的中文课堂','One minute inside our Chinese classroom')}</span><h2 id="public-film-title">${L('小小福灯','The Lucky<br>Lantern')}</h2><p>${L('灯会就要开始了，小猴和小羊能做好福灯吗？点词语，跳到故事里的那一幕。','Can Monkey and Lamb finish their lantern in time for the fair? Pick a word to visit its scene.')}</p><button type="button" class="public-film-play">${L('开启声音','Turn sound on')}</button></div><div class="yun-frame"><svg aria-hidden="true" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="yunSilk" x2="0" y2="1"><stop stop-color="#46c6c3"/><stop offset=".55" stop-color="#117590"/><stop offset="1" stop-color="#159a9e"/></linearGradient></defs><g transform=""><path d="M40 400V295Q38 245 14 231Q22 191 61 181C-5 132 47 45 132 73C151 12 263 23 268 84H411Q451 84 478 63Q506 40 532 53C554 -6 646 -6 668 53Q694 40 722 63Q749 84 789 84H932C937 23 1049 12 1068 73C1153 45 1205 132 1139 181Q1178 191 1186 231Q1162 245 1160 295V400 V402H40" fill="url(#yunSilk)"/><path d="M40 400V295Q38 245 14 231Q22 191 61 181C-5 132 47 45 132 73C151 12 263 23 268 84H411Q451 84 478 63Q506 40 532 53C554 -6 646 -6 668 53Q694 40 722 63Q749 84 789 84H932C937 23 1049 12 1068 73C1153 45 1205 132 1139 181Q1178 191 1186 231Q1162 245 1160 295V400" stroke="#105b72" stroke-width="9" fill="none"/><path d="M40 400V295Q38 245 14 231Q22 191 61 181C-5 132 47 45 132 73C151 12 263 23 268 84H411Q451 84 478 63Q506 40 532 53C554 -6 646 -6 668 53Q694 40 722 63Q749 84 789 84H932C937 23 1049 12 1068 73C1153 45 1205 132 1139 181Q1178 191 1186 231Q1162 245 1160 295V400" stroke="#ffcd6d" stroke-width="4" fill="none"/><path transform="" d="M59 372V282Q59 240 34 224Q45 206 65 203M67 163C11 119 79 61 116 101C138 125 94 150 90 119M133 90C185 112 192 59 226 79M156 79C168 39 246 46 248 85M475 85Q512 48 550 78Q547 53 564 46" stroke="#ffefbe" stroke-width="7" stroke-linecap="round" fill="none"/><path transform="translate(1200 0) scale(-1 1)" d="M59 372V282Q59 240 34 224Q45 206 65 203M67 163C11 119 79 61 116 101C138 125 94 150 90 119M133 90C185 112 192 59 226 79M156 79C168 39 246 46 248 85M475 85Q512 48 550 78C532 35 613 9 617 53C619 80 578 78 588 54" stroke="#ffefbe" stroke-width="7" stroke-linecap="round" fill="none"/></g><g transform="translate(0 800) scale(1 -1)"><path d="M40 400V295Q38 245 14 231Q22 191 61 181C-5 132 47 45 132 73C151 12 263 23 268 84H411Q451 84 478 63Q506 40 532 53C554 -6 646 -6 668 53Q694 40 722 63Q749 84 789 84H932C937 23 1049 12 1068 73C1153 45 1205 132 1139 181Q1178 191 1186 231Q1162 245 1160 295V400 V402H40" fill="url(#yunSilk)"/><path d="M40 400V295Q38 245 14 231Q22 191 61 181C-5 132 47 45 132 73C151 12 263 23 268 84H411Q451 84 478 63Q506 40 532 53C554 -6 646 -6 668 53Q694 40 722 63Q749 84 789 84H932C937 23 1049 12 1068 73C1153 45 1205 132 1139 181Q1178 191 1186 231Q1162 245 1160 295V400" stroke="#105b72" stroke-width="9" fill="none"/><path d="M40 400V295Q38 245 14 231Q22 191 61 181C-5 132 47 45 132 73C151 12 263 23 268 84H411Q451 84 478 63Q506 40 532 53C554 -6 646 -6 668 53Q694 40 722 63Q749 84 789 84H932C937 23 1049 12 1068 73C1153 45 1205 132 1139 181Q1178 191 1186 231Q1162 245 1160 295V400" stroke="#ffcd6d" stroke-width="4" fill="none"/><path transform="" d="M59 372V282Q59 240 34 224Q45 206 65 203M67 163C11 119 79 61 116 101C138 125 94 150 90 119M133 90C185 112 192 59 226 79M156 79C168 39 246 46 248 85M475 85Q512 48 550 78C532 35 613 9 617 53C619 80 578 78 588 54" stroke="#ffefbe" stroke-width="7" stroke-linecap="round" fill="none"/><path transform="translate(1200 0) scale(-1 1)" d="M59 372V282Q59 240 34 224Q45 206 65 203M67 163C11 119 79 61 116 101C138 125 94 150 90 119M133 90C185 112 192 59 226 79M156 79C168 39 246 46 248 85M475 85Q512 48 550 78Q547 53 564 46" stroke="#ffefbe" stroke-width="7" stroke-linecap="round" fill="none"/></g></svg><video class="public-film-player" controls autoplay muted loop playsinline preload="metadata" poster="media/monkey-lamb.jpg" aria-label="${L('格行文化教育基金会在线课堂教育 60 秒动画宣传片','Grayson Chinese learning platform animated commercial, 60 seconds')}"><source src="media/Grayson-Teaching-Methods-60s.mp4?v=duo-nyc1" type="video/mp4">${L('您的浏览器暂不支持视频，请使用下载按钮观看。','Your browser does not support video. Please use the download link.')}</video></div></section><section class="learning-explainer" id="welcome-learning"><div class="explainer-intro"><span>${L('每周两节课','TWO CLASSES EACH WEEK')}</span><h2>${L('一杯珍珠奶茶，<br>能聊些什么？','How would you<br>order bubble tea?')}</h2><p>${L('从一杯熟悉的饮料出发，了解珍珠奶茶在台湾的起源，再试着用中文点单。','What are those pearls at the bottom of the cup? Explore how bubble tea began in Taiwan, then try ordering in Mandarin.')}</p><a href="#code-entry">${L('进入课堂体验','Try the classroom')} ${I('play')}</a></div><ol class="learning-steps"><li><b aria-hidden="true"><svg viewBox="0 0 80 80" stroke="#123770" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" fill="none"><path fill="#fff" d="M9 41h60Q65 67 39 67T9 41Z"/><path fill="#fbb13b" d="M12 41q26-19 54 0Z"/><path d="M42 33 68 9" stroke-width="6"/><ellipse cx="37" cy="32" rx="13" ry="6" fill="#fff"/><g fill="#613c32"><circle cx="31" cy="26" r="5"/><circle cx="42" cy="25" r="5"/><circle cx="23" cy="39" r="4"/><circle cx="53" cy="39" r="4"/></g><path d="M16 10v12M10 16h12"/></svg></b><div><h3>${L('A 课 · 探索文化','Class A · Discover')}</h3><p>${L('了解木薯粉怎样变成珍珠。听读“糖”和“冰”，练习说“我要一杯……”。','Find out how cassava starch becomes pearls. Learn <mark>糖</mark> (sugar) and <mark>冰</mark> (ice), then try <mark>我要一杯……</mark> (I’d like a cup of…).')}</p></div></li><li><b aria-hidden="true"><svg viewBox="0 0 80 80" stroke="#123770" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" fill="none"><path fill="white" d="M6 11h44q5 0 5 5v21H31L19 48V37H6Z"/><path fill="#66d9cd" d="M32 32h42v26H62v10L49 58H32Z"/><path d="M16 21h28M16 28h17"/><g fill="#123770"><circle cx="43" cy="45" r="2"/><circle cx="53" cy="45" r="2"/><circle cx="63" cy="45" r="2"/></g></svg></b><div><h3>${L('B 课 · 模拟点单','Class B · Practice')}</h3><p>${L('复习上节课的词语，轮流扮演顾客和店员。“大杯还是小杯？”“小杯，少冰，谢谢！”','Review the words and swap roles at a pretend tea shop. Ask <mark>大杯还是小杯？</mark> (Large or small?) and reply <mark>小杯，少冰，谢谢！</mark> (Small, less ice, thanks!)')}</p></div></li><li><b aria-hidden="true"><svg viewBox="0 0 80 80" stroke="#123770" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M37 29 49 5h7L45 29" fill="#30c8bd"/><path fill="white" d="M17 23h46l-6 46H23Z"/><path fill="#ffc36a" d="M19 34q11 5 23 0t19 0l-4 35H23Z"/><rect x="13" y="19" width="54" height="8" rx="4" fill="#fff"/><g fill="#53372b"><circle cx="30" cy="60" r="4"/><circle cx="40" cy="62" r="4"/><circle cx="50" cy="58" r="4"/></g><path fill="#fffcde" d="m40 35 3 6 7 1-5 5 1 6-6-3-6 3 1-6-5-5 7-1Z"/></svg></b><div><h3>${L('联系日常生活','Make it your own')}</h3><p>${L('换成你喜欢的饮料，再试一次。想一想，哪句话下次点单时用得上？','Try again with your favorite drink. Which phrase could you use on your next visit to a tea shop?')}</p></div></li></ol></section>
<section class="family-explainer" id="welcome-families"><h2>${L('课堂里的对话，<br>课后的练习。','From class<br>to home.')}</h2><div><article><h3>${L('给学生','For students')}</h3><p>${L('用中文介绍自己，向同伴提问，再听听对方的回答。录下一段对话，看看哪里还可以说得更清楚。','Introduce yourself and ask a classmate a question. Record one exchange and listen for a phrase you can say more clearly.')}</p></article><article><h3>${L('给老师','For teachers')}</h3><p>${L('教师示范对话并给出具体反馈。实习教师在指导下带领小组练习。','Teachers model an exchange and give specific feedback. Teaching fellows guide small groups under supervision.')}</p></article><article><h3>${L('给家长','For families')}</h3><p>${L('一起听录音、看评语。请孩子教你一句春节祝福，再聊聊家里怎样庆祝节日。','Listen to a recording together and read the feedback. Learn a New Year greeting and compare family traditions.')}</p></article></div></section>
<section class="public-curriculum" id="welcome-standards"><div><h2>${L('在文化探索中学中文','Learning Mandarin Through Cultural Discovery')}</h2><p>${L('第一阶段共 24 周，每周两节直播课，每节 75 分钟，合计 48 节课、60 小时。每六周一个单元，从基础问候到日常生活、情境对话，最后用中文介绍一个熟悉的文化主题，回答同伴的问题。','Over 24 weeks, students meet twice a week for 48 live classes of 75 minutes each, totaling 60 hours. Four six-week units move from introductions to everyday topics, practical exchanges and a short cultural presentation with questions from classmates.')}</p></div>${curriculumLinks()}<p>${L('参考标准不表示获得认证；作业完成数量不等于语言能力等级。','References do not imply certification. Activity completion is not a proficiency rating.')}</p></section>
<footer class="public-footer"><div class="public-footer-partners">${jointBrandLockup()}</div><a href="#code-entry">${L('回到课堂入口','Back to classroom entry')}</a>${companionCredits()}</footer></div>`;};
render();

(()=>{function audioFilm(){const v=document.querySelector('.public-film-player'),b=document.querySelector('.public-film-play');if(!v)return;v.muted=false;v.volume=1;const play=()=>{v.muted=false;v.volume=1;v.play().catch(()=>{if(b)b.textContent=L('点击开启声音','Tap to turn sound on')})};if(b&&!b.dataset.audioReady){b.dataset.audioReady='true';b.addEventListener('click',play)}play()}document.addEventListener('grayson-render',audioFilm);setTimeout(audioFilm,800)})();

;(()=>{
function build(){
 const v=document.querySelector('.public-film-player'),p=document.querySelector('.public-film-copy');
 if(!v||!p||p.querySelector('.atlas-controls'))return;
 const box=document.createElement('div'),msg=document.createElement('div');
 box.className='atlas-controls';box.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:16px 0';
 msg.setAttribute('role','status');msg.style.cssText='width:100%;font-size:16px;line-height:1.5';
 box.innerHTML='<style>.atlas-controls button{font:inherit;font-size:16px;font-weight:700;border-radius:14px;border:2px solid #bf842d;background:#fff7df;color:#113953;padding:8px 14px;cursor:pointer;min-height:44px}.atlas-controls button:hover,.atlas-controls button:focus-visible,.atlas-controls [aria-pressed=true]{background:#153f54;color:white}.atlas-controls button:focus-visible{outline:3px solid orange;outline-offset:3px}</style>';
 let quiz=false;
 for(const [sec,word,hint] of [[10.4,'你好','nǐ hǎo · hello'],[21.6,'鼓','gǔ · drum'],[24,'灯笼','dēnglong · lantern'],[35,'提手','tíshǒu · handle'],[42.9,'家人','jiārén · family'],[0,L('猜一猜','Try a quiz'),'']]){
 const b=document.createElement('button');b.type='button';b.textContent=word;if(sec)b.setAttribute('aria-pressed','false');
 b.onclick=()=>{
 box.querySelectorAll('[aria-pressed]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 if(!sec){quiz=true;v.pause();msg.textContent=L('灯笼缺了什么，才拎不起来？','What does the lantern need so you can carry it?');return}
 if(quiz&&sec!==35){msg.textContent=L('想一想，手要握住哪里？','Try again! What do you hold?');return}
 msg.textContent=(quiz?L('答对了！','You got it! '):'')+hint;quiz=false;
 v.currentTime=sec;v.muted=false;v.play().catch(()=>msg.textContent=L('请按播放键','Press play to continue.'));
 if(v.getBoundingClientRect().top>innerHeight*.85)v.scrollIntoView({block:'center'});
 };box.append(b)}
 box.append(msg);p.append(box);
}
document.addEventListener('grayson-render',build);build();
})();

;(()=>{
const paths=['M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 8l6 4-6 4Z','M2 6l10-4 10 4-10 5Z M5 10v6q7 6 14 0v-6M22 6v10','M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M1 20a7 6 0 0 1 14 0M16 4a4 4 0 0 1 0 8M17 14q5 0 6 6','M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15'];
const css=document.createElement('style');
css.textContent=`
html body .entry-masthead nav:is(#course-navigation,.public-links){
 display:grid!important;--course-cols:repeat(4,minmax(0,1fr))!important;gap:8px!important;align-items:stretch!important;width:100%!important;padding:6px 0!important}
html body .entry-masthead nav:is(#course-navigation,.public-links)>details{display:none!important}
html body .entry-masthead nav:is(#course-navigation,.public-links)>a:nth-child(-n+4){
 display:flex!important;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;min-height:48px;padding:7px 10px!important;line-height:1.22!important;text-align:center;white-space:normal!important;text-decoration:none!important;font-size:15px!important;font-weight:800!important;color:#153c70!important;background:#eff6ff!important;border:1px solid #c8def8!important;border-radius:12px!important;box-shadow:0 2px 0 #c8def8!important;transition:background .18s,color .18s,translate .18s}
html body .entry-masthead nav:is(#course-navigation,.public-links)>a:nth-child(-n+4) svg{width:20px;height:20px;flex:none;color:#2563eb}
html body .entry-masthead nav:is(#course-navigation,.public-links)>a:nth-child(-n+4):is(:hover,:focus-visible,[aria-current]){
 --tab-ink:white;color:white!important;background:#1e56c6!important;border-color:#16449e!important;box-shadow:0 3px 0 #143984!important}
html body .entry-masthead nav:is(#course-navigation,.public-links)>a:is(:hover,:focus-visible,[aria-current]) svg{color:white}
.public-links>a:focus-visible{outline:3px solid #f59e0b!important;outline-offset:2px}
@media(max-width:980px){html body .entry-masthead nav:is(#course-navigation,.public-links){--course-cols:repeat(2,minmax(0,1fr))!important}}
@media(max-width:760px){
html body .entry-masthead nav:is(#course-navigation,.public-links){--course-cols:repeat(2,minmax(0,1fr))!important}
html body .entry-masthead nav:is(#course-navigation,.public-links)>a:nth-child(-n+4){font-size:14px!important;padding:6px!important;gap:5px}
}
html body .entry-masthead nav:is(#course-navigation,.public-links)>a{order:0!important;grid-column:auto!important;grid-row:auto!important;min-width:0!important;margin:0!important}
`;
document.head.append(css);
let links=[],raf;
const additions=new MutationObserver(()=>document.querySelectorAll(".entry-masthead .public-links > .public-demo-tab").forEach(a=>a.style.setProperty("display","none","important")));
function mark(){
 raf=0;
 let active;
 for(const a of links){const el=document.getElementById(a.hash.slice(1));if(el&&el.getBoundingClientRect().top<=innerHeight*.4)active=a}
 if(scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-2)active=links[3];
 for(const a of links)if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
}
function bind(){
 links=Array.from(document.querySelectorAll('.entry-masthead .public-links>a:nth-child(-n+4)'));
 additions.disconnect();
 const nav=links[0]?.parentElement;
 if(nav){
 additions.observe(nav,{childList:true});
 nav.querySelectorAll(":scope > .public-demo-tab,:scope > .public-enter").forEach(a=>a.style.setProperty("display","none","important"));
 nav.style.setProperty('display','grid','important');
 nav.style.setProperty('grid-template-columns','var(--course-cols)','important');
 nav.style.setProperty('gap','8px','important');
 }
 links.forEach((a,i)=>{a.style.setProperty("color","var(--tab-ink,#153c70)","important");a.style.setProperty('display','flex','important');if(!a.querySelector('svg'))a.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i]+'"/></svg>')});mark()
}
document.addEventListener('grayson-render',()=>requestAnimationFrame(bind));bind();
addEventListener('scroll',()=>{if(links.length&&!raf)raf=requestAnimationFrame(mark)},{passive:true})
})();

;(()=>{
 const sheet=document.createElement('style');
 sheet.textContent=`@layer graysonWelcome{
.public-home .learning-explainer .learning-steps{display:grid!important;grid-template-columns:100%!important;overflow:visible!important}
.public-home .learning-explainer .learning-steps>li{position:relative!important}
.public-home .learning-explainer .learning-steps>li>div{grid-column:2!important;grid-row:1!important}
.public-home .learning-explainer .learning-steps>li>b{position:absolute!important;left:54px!important;top:calc(50% + 8px)!important;width:39px!important;height:39px!important;z-index:1}
@media(max-width:620px){.public-home .learning-explainer .learning-steps>li>div{grid-column:1!important;grid-row:auto!important}.public-home .learning-explainer .learning-steps>li>b{top:6px!important;left:6px!important}}
 .public-home .learning-explainer .learning-steps{gap:18px!important}
 .public-home .learning-explainer .learning-steps>li{--wash:#fff2cf;--rim:#efb13b;--ink:#834109;display:grid!important;grid-template-columns:74px 1fr!important;gap:18px!important;align-items:center!important;padding:22px!important;background:linear-gradient(108deg,var(--wash),white 69%)!important;border:1px solid var(--rim)!important;border-radius:24px!important;box-shadow:0 4px 0 var(--rim)!important}
 .public-home .learning-explainer .learning-steps>li:nth-child(2){--wash:#d4f8f4;--rim:#56c9bc;--ink:#00665c}
 .public-home .learning-explainer .learning-steps>li:nth-child(3){--wash:#deedff;--rim:#86b5ff;--ink:#164fae}
 .public-home .learning-explainer .learning-steps>li>b{display:grid!important;place-items:center;width:36px!important;height:36px!important;background:white!important;border-radius:50%!important;border:1px solid var(--rim)!important;transform:rotate(-6deg)}
 .public-home .learning-steps li>b svg{width:82%!important;height:82%!important;transition:transform .26s ease}
 .public-home .learning-steps li h3{color:var(--ink)!important;font-size:21px!important;margin:0 0 6px!important}
 .public-home .learning-steps li p{line-height:1.62!important;color:#233b56!important}
 .public-home .learning-steps mark{background:var(--wash);color:var(--ink);font-weight:800;border-radius:5px;padding:1px 3px}
 @media(prefers-reduced-motion:no-preference){.public-home .learning-steps li:hover>b svg{transform:rotate(10deg) scale(1.08)}}
 @media(max-width:620px){.public-home .learning-explainer .learning-steps>li{grid-template-columns:1fr!important;padding:18px!important;gap:10px!important}
 .public-home .learning-explainer .learning-steps>li>b{width:38px!important;height:38px!important}}

 .public-home .kids-sample .companion-motion,.public-home .kids-sample #buddy-world-status[data-intro-hint]{display:none!important}

 @media(max-width:980px){.public-home .entry-masthead nav.public-links>.langbtn{color:white!important;grid-column:1/-1!important;justify-self:center!important;background:#205bdb!important;border-radius:12px!important;padding:6px 16px!important}}
 .public-home .entry-masthead nav.public-links{background:#123770!important;border-radius:15px!important;padding:8px 12px!important;box-shadow:0 4px 10px #12377019!important}
 .public-home .entry-masthead nav.public-links>a:nth-child(-n+4){--tab-ink:white!important;background:transparent!important;box-shadow:none!important;border:0!important;border-radius:8px!important;position:relative;min-height:40px!important;font-weight:800!important;font-size:clamp(14px,1.15vw,17px)!important}
 .public-home .entry-masthead nav.public-links>a:nth-child(-n+4):is(:hover,:focus-visible,[aria-current]){background:#205bdb!important}
 .public-home .entry-masthead nav.public-links>a:nth-child(-n+4) svg{color:#84e3eb!important}
 .public-home .entry-masthead nav.public-links>a:first-child svg{color:#ffcf59!important}
 .public-home .entry-masthead nav.public-links>a:nth-child(-n+3)::after{content:"";position:absolute;right:-5px;top:18%;bottom:18%;width:1px;background:#ffffff42}
 .public-home .kids-hero-copy .stage-line{color:#00626c;font-size:clamp(12px,1vw,15px);font-weight:900;letter-spacing:.09em;margin:0 0 14px}
 .public-home .kids-hero-copy h1{font-size:clamp(40px,4.25vw,66px)!important;line-height:1.08!important;letter-spacing:-.042em!important;margin:0 0 16px!important}
 .public-home .kids-hero-copy .kids-hero-description{font-size:clamp(17px,1.37vw,20px)!important;line-height:1.55!important;margin:0 0 22px!important}
 .public-home .kids-hero-copy .kids-code-form:has([data-shadcn-entry]){background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important}
 .public-home .kids-code-form:has([data-shadcn-entry])::after,.public-home .kids-code-form:has([data-shadcn-entry])::before{display:none!important}
 @media(max-width:980px){.public-home .entry-masthead nav.public-links>a:nth-child(even)::after{display:none}}
 @media(max-width:600px){.public-home .entry-masthead nav.public-links{padding:6px!important}.public-home .entry-masthead nav.public-links>a:nth-child(-n+4){font-size:13px!important;padding:4px!important}.public-home .kids-hero-copy h1{font-size:clamp(31px,9vw,42px)!important}}
 }`;
 document.head.append(sheet);
 const entry=`
 :host{container-type:inline-size}
 #preview-hint{display:none!important}
 section,.code-entry-content{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important}
 section::after,section::before,.entry-caption{display:none!important}
 .code-entry-content{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;gap:10px 0!important;align-items:center!important}
 .code-entry-content>div:nth-child(2),.code-entry-content>div:nth-child(2)>div,.entry-actions{display:contents!important}
 label{grid-column:1/-1;grid-row:1}
 .code-entry-content>div:nth-child(2)>div>div:has(input){grid-column:1;grid-row:2;min-width:0}
 #classroom-code{min-width:0!important;width:100%!important;border:1px solid #abc6e7!important;border-right:none!important;background:white!important;height:56px!important;border-radius:15px 0 0 15px!important;padding:0 12px!important;font-size:16px!important}
 .entry-actions button{grid-column:2;grid-row:2;background:#205bdb!important;color:white!important;border:4px solid white!important;border-radius:0 15px 15px 0!important;min-height:56px!important;width:auto!important;padding:0 14px!important;box-shadow:none!important}
 .entry-actions button:hover{background:#123770!important}
 #classroom-code-help,.student-preview,#preview-hint,[role=alert]{grid-column:1/-1}
 .student-preview{justify-self:start!important;justify-content:start!important;background:transparent!important;color:#174cad!important;text-decoration:underline!important;text-underline-offset:4px!important;border:0!important;box-shadow:none!important;padding:0!important;font-weight:800!important;font-size:16px!important;height:44px!important}
 #preview-hint,#classroom-code-help{font-size:14px!important;margin:0!important}
 @container(max-width:390px){.code-entry-content{grid-template-columns:100%!important}.entry-actions button{grid-column:1;grid-row:3;border-radius:14px!important;border:none!important;min-height:46px!important}#classroom-code{border-radius:14px!important;border-right:1px solid #abc6e7!important;height:48px!important}}
 `;
 function enhance(){
 const root=document.querySelector('.kids-code-form [data-shadcn-entry]')?.shadowRoot;
 if(!root||root.querySelector('#entry-style'))return;
 const style=document.createElement('style');style.id='entry-style';style.textContent=entry;root.append(style)
 }
 new MutationObserver(enhance).observe(document.body,{childList:true,subtree:true});enhance();
})();

;(()=>{
 function syncHint(){
 const credit=document.querySelector('.public-footer .companion-credits summary');
 if(credit && credit.textContent.trim()==='Animation credits & open source'){
 credit.textContent='Credits';
 credit.style.cssText='font-size:12px;text-decoration:underline;cursor:pointer';
 }
 const status=document.querySelector('.public-home .kids-sample #buddy-world-status');
 if(status)status.toggleAttribute('data-intro-hint',status.textContent.trim()==='Choose a topic, listen, then try saying it yourself.');
 }
 new MutationObserver(syncHint).observe(document.body,{subtree:true,childList:true,characterData:true});
 syncHint();
})();
