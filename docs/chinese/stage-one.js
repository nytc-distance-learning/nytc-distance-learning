'use strict';
// Grayson, Learning Mandarin Through Cultural Discovery, Stage 1, pp. 3–15.
// The week-by-week sequence adapts the four phases. No dates or attendance are inferred.
const stageOne = (() => {
  const phases = [
    ['语言基础','Foundations','用代号介绍自己，提出一个简单问题。','Introduce yourself with a nickname and ask a simple question.'],
    ['日常生活','Everyday contexts','介绍一项习俗或说出喜好，再听同伴回应。','Describe a tradition or share a preference and listen to a partner.'],
    ['实际交流','Practical interaction','完成点餐，并回答对方的追问。','Place an order and answer a follow-up question.'],
    ['综合运用','Integration','介绍一个熟悉的文化主题，回答同伴的问题。','Present a familiar cultural topic and respond to a peer.']
  ];
  const outcomes = [
    ['语言能力','Language proficiency','用中文打招呼、介绍自己、交换简单信息。','Greet someone, introduce yourself and exchange simple information in Mandarin.'],
    ['文化素养','Cultural literacy','说出一种习俗、符号或日常事物的由来或意义。','Explain where a custom, symbol or everyday object comes from or what it means.'],
    ['实际沟通','Practical communication','点餐、提问、说出喜好，并根据回答继续对话。','Order food, ask questions, express a preference and keep a conversation going.'],
    ['跨文化理解','Cross-cultural understanding','用具体例子比较两种经历，尊重不同的生活习惯。','Compare two experiences with specific examples and respect differences.']
  ];
  const sequence = [
    ['识别','Recognize','从一件熟悉的物品或经历开始。','Start with something you recognize.'],
    ['探索','Discover','探究它的背景、由来或意义。','Explore its history, context or meaning.'],
    ['学习','Learn','用词语和句型说出你的发现。','Learn words and patterns to describe it.'],
    ['运用','Apply','与同伴在真实情境中练习。','Try an exchange with a partner.'],
    ['联结','Connect','反思并联系日常生活。','Relate the experience to everyday life.']
  ];
  const timetable = [
    [10,'识别','Recognize'], [15,'探索','Discover'], [15,'学习','Learn'],
    [5,'巩固','Reinforce'], [25,'运用','Apply'], [5,'回顾与联结','Review & connect']
  ];
  const name = ['在文化探索中学中文','Learning Mandarin Through Cultural Discovery'];
  const format = () => L('第一阶段 · 六个月 · 24 周 · 每周两次直播课 · 每次 75 分钟 · 共 48 节课，60 小时',
    'Stage 1 · Six months · 24 weeks · Two 75-minute live classes each week · 48 classes · 60 hours');
  const audience = () => L('面向初中和高中中文初学者。','For middle and high school students beginning Mandarin.');
  const weekLabel = n => L('第 '+n+' 周','Week '+n);
  const range = i => L('第 '+(6*i+1)+'–'+(6*i+6)+' 周','Weeks '+(6*i+1)+'–'+(6*i+6));
  const weekId = n => 'stage1-week-'+String(n).padStart(2,'0');
  const numberOf = id => stageOneWeeks.findIndex((_,i)=>weekId(i+1)===id)+1;
  const assigned = n => data.extra.find(t=>t.id===weekId(n));
  const selected = () => {
    const n=Number(sessionStorage.getItem('grayson-stage1-week'));
    return Number.isInteger(n) && n>=1 && n<=24 ? n : 1;
  };
  const current = () => stageOneWeeks[selected()-1];
  const openButton = (n,label) => `<button type="button" class="btn soft" data-s1-week="${n}">${esc(label)}</button>`;
  const nav = (id,label) => `<button type="button" class="btn secondary" data-act="nav" data-id="${id}">${label}</button>`;
  const checkpoint = w => stageOneSamples[w.sample]?.activity || w.check;

  // Reuse the existing submission/feedback workflow. A week's draft is only visible
  // as an assigned task after the teacher explicitly selects a response format.
  function assign(n,type) {
    if(role!=='teacher' || view!=='modules' || n!==selected() || !['text','audio'].includes(type) || assigned(n) || n===24) return;
    const w=current(), id=weekId(n), [phrase,,pinyin,meaning]=w.line;
    const [zh,en]=checkpoint(w);
    const task={id, unit:Math.ceil(n/6), type, phrase,pinyin,meaning,duration:10,
      zh:'第 '+n+' 周 · '+w.title[0], en:'Week '+n+' · '+w.title[1],
      instructionZh:(type==='text'?'用文字或拼音提交。':'录音提交，可补充文字。')+zh.replace('写下或录下','准备'),
      instructionEn:(type==='text'?'Submit writing or pinyin. ':'Submit an audio response with an optional note. ')+en.replace('Write or record','Prepare')};
    if(data.extra.length>=200){toast(L('本机作业数量已达上限。','The local activity limit has been reached.'));return}
    data.extra.push(task);
    if(!save()){data.extra.pop();return}
    render().then(()=>{
      document.querySelector('#s1-evidence')?.focus({preventScroll:true});
      toast(L('已在本浏览器发布周任务。','Weekly activity published in this browser.'));
    });
  }
  function model([zh,trad,py,en]){
    return `<div class="s1-model"><div><b lang="zh-Hans">${esc(zh)}</b>${trad!==zh?` <span class="meta" lang="zh-Hant">· ${esc(trad)}</span>`:''}
      <div class="s1-pinyin" lang="zh-Latn">${esc(py)}</div><span lang="en">${esc(en)}</span></div>
      <button type="button" class="btn soft" data-act="speak" data-text="${esc(zh)}" aria-label="${L('听示范','Listen')} · ${esc(zh)}">${I('play')}${L('听示范','Listen')}</button></div>`;
  }
  function sampleLesson(sample) {
    if(!sample)return '';
    return `<section class="card pad s1-sample">
      <span class="eyebrow">${L('A 课 · 75 分钟示范课','Class A · 75-minute lesson')}</span>
      <h2>${esc(L(...sample.question))}</h2><p>${esc(L(...sample.context))}</p>
      <p class="notice">${esc(L(...sample.outcome))}</p>
      <details class="s1-details"><summary>${L('六个关键词与情境对话','Six key words and role-play phrases')}</summary>
      <div class="s1-words">${sample.words.map(model).join('')}</div>
      <h3>${L('情境对话','Try the exchange')}</h3>${sample.phrases.map(model).join('')}</details>
      <details class="s1-details" ${role==='teacher'?'open':''}><summary>${L('课堂流程 · 75 分钟','Lesson plan · 75 minutes')}</summary>
      <ol class="s1-plan">${timetable.map(([mins,z,e],i)=>`<li><strong>${L(z,e)} <small>${mins} ${L('分钟','min')}</small></strong><span>${esc(L(...sample.steps[i]))}</span></li>`).join('')}</ol></details>
    </section>`;
  }
  function evidence(n,w) {
    const task=assigned(n);
    const prompt=checkpoint(w);
    const action=n===24 ? nav('capstone',capstoneTitle())
      : task?`${tag(data.submissions[task.id]?.status)}<button class="btn" data-act="open" data-id="${task.id}">${L('打开本周作业','Open weekly activity')} · ${task.type==='audio'?L('录音','Audio'):L('文字','Text')}</button>`
      : role==='teacher'?`<label for="s1-response">${L('选择提交方式','Response format')}</label><select id="s1-response"><option value="text">${L('文字或拼音','Writing or pinyin')}</option><option value="audio">${L('录音','Audio')}</option></select>
        <button type="button" class="btn" data-s1-publish="${n}">${L('发布本周作业','Publish weekly activity')}</button>`
      : `<span class="meta">${L('可先练习。老师发布后即可在本机查看作业。','Practice now. The activity appears here when the teacher publishes it on this device.')}</span>`;
    return `<section class="card pad"><h2 id="s1-evidence" tabindex="-1">${L('本周学习成果','Show what you learned')}</h2>
      <p>${esc(L(...prompt))}</p><div class="actions s1-actions">${action}</div>
      ${role==='teacher' ? `<p class="meta">${L('用引导对话、实际任务和简短反思记录学习表现。现场观察学生如何接话。作业与反馈仅保存在当前浏览器。','Observe how students respond in a guided exchange. Collect a practical task and a short reflection. Activities and feedback stay in this browser.')}</p>`:''}
      ${role==='parent'?`<p class="notice">${L('请孩子教你上面的例句，再问问这句话在生活中可以用在哪里。','Ask your learner to teach you the model line and name a place they could use it.')}</p>`:''}</section>`;
  }
  function phaseButtons() {
    return `<div class="actions s1-shortcuts">${phases.map((p,i)=>openButton(6*i+1,range(i)+' · '+L(...p))).join('')}</div>`;
  }
  function modulesPage(practiceBank) {
    const n=selected(), w=current(), i=Math.floor((n-1)/6), phase=phases[i];
    return heading(...name,format())+`<div class="s1-course">
      <section class="card pad"><label for="s1-week">${L('选择周次与课题','Choose a week and topic')}</label>
      <select id="s1-week">${phases.map((p,j)=>`<optgroup label="${esc(range(j)+' · '+L(...p))}">${stageOneWeeks.slice(6*j,6*j+6).map((week,k)=>{
        const x=6*j+k+1;
        return `<option value="${x}" ${x===n?'selected':''}>${weekLabel(x)} · ${esc(L(...week.title))}</option>`;
      }).join('')}</optgroup>`).join('')}</select>
      <div class="actions s1-shortcuts">${stageOneWeeks.map((v,k)=>v.sample?openButton(k+1,L(...v.title)):'').join('')}</div>
      </section>
      <section class="card pad"><span class="eyebrow">${range(i)} · ${L(...phase)}</span>
      <h2>${weekLabel(n)} · ${esc(L(...w.title))}</h2>
      <p>${L('阶段目标','Phase goal')} · ${L(phase[2],phase[3])}</p>
      <div class="s1-pair">
        <div class="choice"><h3>${L('A 课 · 文化与词句','Class A · Culture and language')}</h3><span class="meta">${L('第 '+(2*n-1)+' 课 · 75 分钟','Class '+(2*n-1)+' of 48 · 75 min')}</span><p>${esc(L(...w.a))}</p></div>
        <div class="choice"><h3>${L('B 课 · 实际交流','Class B · Practical exchange')}</h3><span class="meta">${L('第 '+2*n+' 课 · 75 分钟','Class '+2*n+' of 48 · 75 min')}</span><p>${esc(L(...w.b))}</p></div>
      </div>
      <h3>${L('开口练习','Say it in Mandarin')}</h3>${model(w.line)}
      <div class="actions">${nav('schedule',L('课表与课堂','Schedule & classroom'))}${nav('syllabus',L('查看课程说明','View course guide'))}</div>
      </section>
      ${sampleLesson(stageOneSamples[w.sample])}
      ${evidence(n,w)}
      <div class="actions">${n>1?openButton(n-1,L('← 上一周','← Previous week')):''}${n<24?openButton(n+1,L('下一周 →','Next week →')):nav('progress',L('查看进度','See progress'))}</div>
      <details class="card pad s1-details"><summary>${L('补充练习 · 原有八个单元和拓展活动','Extra practice · Eight skill units and enrichment')}</summary>${practiceBank()}</details>
    </div>`;
  }
  function guide() {
    return heading(...name,format())+`<section class="card pad"><h2>${L('从日常生活开始','From everyday life to conversation')}</h2>
      <p>${audience()} ${L('从一杯珍珠奶茶、一只红包或一次茶楼聚餐出发，了解背后的文化，再用中文和同伴交流。','Start with a cup of bubble tea, a red envelope or a shared meal. Explore its cultural meaning and use Mandarin with a partner.')}</p>
      <p><b>${L('每周两次在线直播课','Two live online classes a week')}</b></p>
      <p>${L('A 课探索文化、词语和句型。B 课复习、追问，在模拟情境或小组任务中运用中文。','In Class A, explore a custom, new words and sentence patterns. In Class B, revisit the language, ask follow-up questions and use it in role-play or a team task.')}</p>
      <ol class="s1-plan">${sequence.map(([z,e,dz,de])=>`<li><b>${L(z,e)}</b><span>${L(dz,de)}</span></li>`).join('')}</ol>
      </section>
      <section class="card pad"><h2>${L('四个学习阶段','Four phases of learning')}</h2>
      <p>${L('每阶段六周、12 节课、15 小时。老师可根据学习需要调整课题顺序。','Each phase spans six weeks, 12 classes and 15 hours. Teachers can adapt the order of topics to the class.')}</p>
      <div class="s1-pair">${phases.map(([z,e,dz,de],i)=>`<article class="choice"><span class="meta">${range(i)}</span><h3>${L(z,e)}</h3><p>${L(dz,de)}</p>${openButton(i*6+1,L('查看课程','View lessons'))}</article>`).join('')}</div></section>
      <section class="card pad"><h2>${L('期末能做到什么？','What can you work toward?')}</h2>
      <div class="s1-pair">${outcomes.map(([z,e,dz,de])=>`<article class="choice"><h3>${L(z,e)}</h3><p>${L(dz,de)}</p></article>`).join('')}</div>
      <p>${L('用引导对话、实际任务和简短反思展示进步。第 24 周进行简短文化展示，并回答同伴的问题。','Show progress through guided conversations, practical tasks and short reflections. In Week 24, give a brief cultural presentation and respond to a peer.')}</p>
      ${nav('capstone',capstoneTitle())}</section>`;
  }
  function progressPanel(){
    const rows = phases.map((p,i)=>{
      const items = stageOneWeeks.slice(i*6,i*6+6).map((_,k)=>assigned(i*6+k+1)).filter(Boolean);
      const done=items.filter(a=>data.submissions[a.id]?.status==='approved').length;
      return `<article class="choice"><b>${range(i)} · ${L(...p)}</b><p>${L(p[2],p[3])}</p>
        <p class="meta">${items.length?L('老师已确认 '+done+' / '+items.length+' 份已发布的周作业',done+' of '+items.length+' published weekly activities approved'):L('本阶段尚未发布周作业。','No weekly activities published for this phase yet.')}</p>
        ${openButton(6*i+1,L('查看课程','View lessons'))}</article>`;
    });
    return `<section class="card pad"><h2>${L('第一阶段 · 周作业','Stage 1 · Weekly work')}</h2><div class="s1-pair">${rows.join('')}</div><p class="meta">${L('期末综合项目单独记录。课堂问答、实际任务与反思由老师分别观察。','The Final Capstone Project is tracked separately. Teachers observe live exchanges, practical tasks and reflections.')}</p></section>`;
  }
  function schedulePanel(){
    const n=selected(),w=current();
    return `<section class="card pad"><span class="eyebrow">${weekLabel(n)} · ${L('每节 75 分钟','75 minutes per class')}</span><h2>${esc(L(...w.title))}</h2>
      <p><b>${L('A 课','Class A')}</b> · ${esc(L(...w.a))}</p><p><b>${L('B 课','Class B')}</b> · ${esc(L(...w.b))}</p>
      <p class="meta">${L('这是你正在浏览的教学周。上课日期与时间由老师另行确认。','This is the week you are viewing. Confirm actual dates and times with your teacher.')}</p>
      ${openButton(n,L('查看每周课程','View weekly plan'))}</section>`;
  }
  function mapWork(map){
    for(const [i,w] of stageOneWeeks.entries()){
      const id=weekId(i+1), task=assigned(i+1);
      if(!task){delete map[id];continue}
      map[id]={skills:task.type==='audio'?['speaking']:['writing'],nys:['3'],cs:['1.3'],goal:w.check};
    }
  }
  function viewWeek(n,focus){
    if(!stageOneWeeks[n-1])return;
    sessionStorage.setItem('grayson-stage1-week',String(n));
    if(view!=='modules')return go('modules');
    render().then(()=>{
      const input=document.getElementById('s1-week');
      input?.focus({preventScroll:true});
      if(focus)input?.scrollIntoView({block:'center'});
    });
  }
  document.addEventListener('change',e=>{
    if(e.target.id==='s1-week')viewWeek(Number(e.target.value),false);
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-s1-week],[data-s1-publish]');
    if(!b||!role)return;
    if(b.dataset.s1Week)viewWeek(Number(b.dataset.s1Week),true);
    else assign(Number(b.dataset.s1Publish),document.getElementById('s1-response')?.value);
  });
  return {modulesPage,guide,name,format,numberOf,weekLabel,range,current,selected,phases,assigned,openButton,phaseButtons,progressPanel,schedulePanel,mapWork};
})();
window.GraysonStage = stageOne;
