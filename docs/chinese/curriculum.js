'use strict';
// Original Grayson curriculum. Descriptors below are local teaching goals, not official ratings.
const curriculumSources=[
 ['纽约州世界语言标准 · NYS','https://www.nysed.gov/world-languages/nys-learning-standards-world-languages'],
 ['ACTFL 5C / 11 standards','https://www.actfl.org/educator-resources/world-readiness-standards-for-learning-languages/standards-summary'],
 ['ACTFL 2024 proficiency','https://www.actfl.org/proficiency-guidelines-overview'],
 ['AP 中文 2026–27 · AP Chinese','https://apcentral.collegeboard.org/courses/ap-chinese-language-and-culture']
];
const curriculumNys=[
 ['1','理解语言','Interpretive','听、读或看懂信息，再说明依据。','Make meaning from something heard, read or viewed.'],
 ['2','互动交流','Interpersonal','与对方轮流提问、回应，遇到不懂时确认。','Exchange ideas and clarify meaning with another person.'],
 ['3','表达展示','Presentational','为听众或读者组织口头、书面作品。','Organize a message for an audience.'],
 ['4','文化实践、产物与观念','Cultures: practices, products & perspectives','从具体材料探究做法、物品与人们想法之间的联系。','Explore how practices and products connect to perspectives.'],
 ['5','文化比较','Cultural comparisons','比较具体情境中的异同，避免把个人习惯当作所有人的习惯。','Compare specific cultural contexts without stereotyping.']
];
const curriculumCs=[
 ['沟通','Communication',[['1.1','互动交流','Interpersonal exchange'],['1.2','理解信息','Interpretive meaning'],['1.3','表达展示','Presenting to an audience']]],
 ['文化','Cultures',[['2.1','实践与观念','Practices and perspectives'],['2.2','产物与观念','Products and perspectives']]],
 ['联系','Connections',[['3.1','跨学科学习','Connecting disciplines'],['3.2','信息与多元视角','Information and diverse perspectives']]],
 ['比较','Comparisons',[['4.1','语言比较','Language comparison'],['4.2','文化比较','Cultural comparison']]],
 ['社区','Communities',[['5.1','课堂内外运用','Using Chinese beyond class'],['5.2','目标与持续学习','Goals and lifelong learning']]]
];
const curriculumSkills=[['listening','听','Listening'],['speaking','说','Speaking'],['reading','读','Reading'],['writing','写','Writing']];
const curriculumLevels=[
 ['Novice','初学','借助熟悉词语交流。','Communicate through familiar words and short expressions.'],
 ['Intermediate','中级','围绕熟悉生活话题组织句子、问答。','Create sentences and handle familiar exchanges.'],
 ['Advanced','高级','在多种时间背景下叙述、描述并应对变化。','Narrate, describe and manage complications.'],
 ['Superior','优级','探讨抽象议题，支持观点并提出假设。','Discuss abstract issues, support positions and hypothesize.'],
 ['Distinguished','卓越级','面对复杂议题和不同受众灵活、细致表达。','Adapt nuanced communication to complex contexts and audiences.']
];
const curriculumUnits=[
 {id:1,zh:'你好，认识你',en:'Hello, new friends',goalZh:'我能用代号介绍自己，并回应问候。',goalEn:'I can introduce a nickname and respond to a greeting.',liveZh:'两人轮流问“你叫什么？”并根据回答追问；不照读同一份稿。',liveEn:'Take turns asking names and responding with a follow-up, without reading a shared script.',ids:['hello','wl-greeting'],nys:['1','2','3'],cs:['1.1','1.2','1.3','4.1']},
 {id:2,zh:'数字与小小发现',en:'Numbers and discoveries',goalZh:'我能听懂数量，并用中文说明简单分类。',goalEn:'I can understand quantities and describe a simple grouping.',liveZh:'交换不同数量的物品卡，用问题找出彼此的数量。',liveEn:'Exchange quantity information from different object cards.',ids:['numbers','wl-count'],nys:['1','2','3'],cs:['1.1','1.2','1.3','3.1']},
 {id:3,zh:'我身边的重要的人',en:'People who matter',goalZh:'我能介绍虚构人物，并比较不同的问候方式。',goalEn:'I can introduce imaginary people and compare greetings.',liveZh:'比较两段教师提供的具体问候情境，不假设所有家庭都一样。',liveEn:'Compare two teacher-provided greeting contexts without generalizing about families.',ids:['wl-people'],nys:['3','4','5'],cs:['1.3','2.1','4.2']},
 {id:4,zh:'我的喜好与理由',en:'Preferences and reasons',goalZh:'我能表达喜好、读懂同伴留言并回应。',goalEn:'I can express preferences and respond to a short message.',liveZh:'互相询问喜欢什么，听到答案后再问一个问题。',liveEn:'Ask preferences and follow up on the actual answer.',ids:['fruit','wl-reply'],nys:['1','2','3'],cs:['1.1','1.2','1.3']},
 {id:5,zh:'中文小餐厅',en:'A little Chinese café',goalZh:'我能读懂简单菜单，礼貌点餐并比较具体菜单。',goalEn:'I can read a simple menu, order politely and compare menus.',liveZh:'顾客与服务员使用不同信息卡；售完一种食物时协商替代选项。',liveEn:'Use different customer and server cards and negotiate a substitute for an unavailable item.',ids:['wl-menu','wl-order'],nys:['1','2','3','4','5'],cs:['1.1','1.2','1.3','2.2','4.2']},
 {id:6,zh:'我的学校生活',en:'Our classroom',goalZh:'我能理解课堂指令，并礼貌请求帮助。',goalEn:'I can understand classroom instructions and ask for help.',liveZh:'教师给出新的两步指令，学生执行后用中文确认。',liveEn:'Follow a new two-step instruction and check understanding in Chinese.',ids:['wl-school'],nys:['1','2','3'],cs:['1.1','1.2','1.3','4.1']},
 {id:7,zh:'社区里的中文',en:'Chinese in our community',goalZh:'我能比较两份中文资料，为虚构社区制作双语标识。',goalEn:'I can compare two Chinese texts and create a bilingual sign for an imaginary community.',liveZh:'在教师监督下与伙伴交换标识建议；不采集住址、定位或陌生人信息。',liveEn:'Exchange sign suggestions with a supervised partner; collect no addresses, locations or stranger information.',ids:['wl-community'],nys:['1','3','4','5'],cs:['1.2','1.3','2.2','3.2','4.2','5.1']},
 {id:8,zh:'我的中文成长故事',en:'My Chinese learning story',goalZh:'我能展示作品、回应一个新问题，并设定下一步目标。',goalEn:'I can present work, answer a new question and choose a next goal.',liveZh:'展示后由老师提出一个未预先告知的问题；用观察记录补充录音作品。',liveEn:'After presenting, respond to an unannounced teacher question; record observations alongside the rehearsed work.',ids:['wl-reflect'],nys:['2','3'],cs:['1.1','1.3','5.2']}
];
const curriculumTaskSpecs=[
 ['wl-greeting',1,'听懂问候','Understand a greeting','text','你好！再见！','Nǐ hǎo! Zàijiàn!','Hello! Goodbye!','先不看示范文字，请老师或伙伴读出一句问候。写下听到的是见面还是告别，再请对方换一句。独立听辨需要老师现场观察。','Before viewing the example text, ask a teacher or partner to say a greeting. Identify hello or goodbye, then request another. Independent listening needs live teacher observation.',['listening'],['1'],['1.2'],'我能区分见面和告别的问候。','I can distinguish a greeting from a farewell.'],
 ['wl-count',2,'数一数，分一分','Count and sort','text','三个苹果，两个梨。','Sān ge píngguǒ, liǎng ge lí.','Three apples, two pears.','阅读“三个苹果，两个梨”。用中文或拼音写出一共有几个水果，再用一种规则分组。','Read “三个苹果，两个梨”. Write the total in Chinese or pinyin and explain one sorting rule.',['reading','writing'],['1','3'],['1.2','1.3','3.1'],'我能读懂数量，并用中文写出结果。','I can read quantities and write a result in Chinese.'],
 ['wl-people',3,'不同的问候方式','Different ways to greet','audio','这是我的朋友。你好！','Zhè shì wǒ de péngyou. Nǐ hǎo!','This is my friend. Hello!','介绍一个虚构朋友。比较“同学互说你好”和“学生向老师说老师好”两个情境，用学过的中文说出一个异同；可用英文解释原因。','Introduce an imaginary friend. Compare classmates saying 你好 with a learner saying 老师好 to a teacher. State one similarity or difference in Chinese; explain reasons in English if needed.',['speaking'],['3','4','5'],['1.3','2.1','4.2'],'我能根据对象选择问候，并说明一个不同。','I can choose a greeting for a person and describe one difference.'],
 ['wl-reply',4,'读留言，准备回应','Read and prepare a reply','text','我喜欢苹果。你喜欢什么？','Wǒ xǐhuān píngguǒ. Nǐ xǐhuān shénme?','I like apples. What do you like?','读示范留言，写出你的喜好，再写一个追问。课堂中请伙伴实际回应，并根据新回答接话；本次文字提交只是互动准备。','Read the message, give a preference and write a follow-up question. In class, get a real partner response and continue based on it. This submission is preparation, not evidence of a live exchange.',['reading','writing'],['1','3'],['1.2','1.3'],'我能读懂喜好留言并准备一个相关问题。','I can understand a preference message and prepare a relevant question.'],
 ['wl-menu',5,'读菜单，做比较','Read and compare menus','text','菜单甲：面条八元。菜单乙：面条十元。','Càidān jiǎ: miàntiáo bā yuán. Càidān yǐ: miàntiáo shí yuán.','Menu A: noodles 8 yuan. Menu B: noodles 10 yuan.','阅读两份虚构菜单，说出面条价格的异同。写一个还想了解的问题，例如分量是否一样；不要仅凭价格判断整个文化。','Compare the noodle prices in the two imaginary menus. Write a further question, such as whether portions match. Do not generalize about a culture from prices.',['reading','writing'],['1','3','4','5'],['1.2','1.3','2.2','4.2'],'我能找出菜单信息，并提出一个比较问题。','I can find menu information and ask a comparison question.'],
 ['wl-order',5,'礼貌点餐练习','Practice ordering politely','audio','你好！我要面条，谢谢。','Nǐ hǎo! Wǒ yào miàntiáo, xièxie.','Hello! I would like noodles, thank you.','录制你的点餐表达。上课时请伙伴担任服务员，临时改变可选菜品，再轮流询问和回应。独白录音不能代替真实互动。','Record an order. In class, a partner plays the server and changes the available food; take turns asking and responding. A solo recording is not a live interaction.',['speaking'],['3'],['1.3'],'我能用礼貌用语表达想点的食物。','I can politely say what I would like to order.'],
 ['wl-school',6,'请再说一次','Please say it again','audio','请再说一次。谢谢！','Qǐng zài shuō yí cì. Xièxie!','Please say it again. Thank you!','练习请求重复的中文句子，比较中文“请”与英文 please 的位置。再在课堂里用这句话请求一条真实指令，老师记录你的理解。','Practice requesting repetition and compare where 请 and please occur. In class, use it to ask for a real instruction; the teacher observes comprehension.',['speaking'],['3'],['1.3','4.1'],'我能礼貌请求重复，并注意两种语言的表达方式。','I can request repetition politely and notice a language difference.'],
 ['wl-community',7,'给伙伴的双语标识','A bilingual sign for a partner','text','欢迎！请看这里。','Huānyíng! Qǐng kàn zhèlǐ.','Welcome! Please look here.','比较教师提供的两份中文标识，写出共同信息和不同视角。为虚构社区写一条中英双语标识，在教师监督下向伙伴解释并听取建议。只提交标识和修改想法，不填真实地点。','Compare two Chinese signs supplied by your teacher for shared information and differing perspectives. Create a bilingual sign for an imaginary community and explain it to a supervised partner. Submit the sign and a revision idea, with no real location.',['reading','writing'],['1','3','4','5'],['1.2','1.3','2.2','3.2','4.2','5.1'],'我能用中文资料设计标识，并根据伙伴建议修改。','I can use Chinese sources to design a sign and revise it after partner feedback.'],
 ['wl-reflect',8,'我的下一步目标','My next learning goal','text','我会说你好。我想学会点餐。','Wǒ huì shuō nǐ hǎo. Wǒ xiǎng xuéhuì diǎncān.','I can say hello. I want to learn to order food.','选择一份已提交作品，写一个具体进步和下一步目标。再写一个课外安全练习计划，例如与监护人练习点餐。可以使用拼音。','Choose a submitted work, describe one improvement and set a next goal. Plan a safe practice outside class, such as ordering with a guardian. Pinyin is welcome.',['writing'],['3'],['1.3','5.2'],'我能用作品说明进步，并选择下一步练习。','I can use my work to describe growth and select a next practice.']
];
seeds.find(t=>t.id==='numbers').unit=2;
seeds.find(t=>t.id==='fruit').unit=4;
const curriculumMap={
 hello:{skills:['speaking'],nys:['3'],cs:['1.3'],goal:['我能用代号介绍自己。','I can introduce myself with a nickname.']},
 numbers:{skills:['speaking'],nys:['3'],cs:['1.3'],goal:['我能清楚说出一到五。','I can clearly say one to five.']},
 fruit:{skills:['writing'],nys:['3'],cs:['1.3'],goal:['我能写一句中文表达喜好。','I can write a preference in Chinese.']}
};
for(const [id,unit,zh,en,type,phrase,pinyin,meaning,instructionZh,instructionEn,skills,nys,cs,gz,ge] of curriculumTaskSpecs){
 const task={id,unit,zh,en,type,phrase,pinyin,meaning,instructionZh,instructionEn,duration:8};
 if(!seeds.some(t=>t.id===id))seeds.push(task);
 curriculumMap[id]={skills,nys,cs,goal:[gz,ge]};
}
function curriculumLinks(){return `<div class="curriculum-sources">${curriculumSources.map(([name,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`).join('')}</div>`;}
function curriculumChips(m){return `<div class="curriculum-chips">${m.nys.map(n=>`<span class="tag">NYS ${n} · ${L(curriculumNys[+n-1][1],curriculumNys[+n-1][2])}</span>`).join('')}${m.cs.map(c=>`<span class="tag">ACTFL ${c}</span>`).join('')}</div>`;}
function curriculumGoal(id,compact=false){const m=curriculumMap[id];if(!m)return '';return `<section class="curriculum-goal ${compact?'compact':''}"><b>${L('我能做到 · 本课目标','I can · Today’s goal')}</b><p>${esc(L(...m.goal))}</p>${compact?'':curriculumChips(m)+`<p class="meta">${L('作品练习不等于正式能力评级。互动交流需在课堂中观察真实问答。','Practice work is not a proficiency rating. Observe a real exchange to assess interpersonal communication.')}</p>`}</section>`;}
const curriculumOriginalTaskCard=taskCard;
taskCard=function(a){return curriculumOriginalTaskCard(a).replace('<div class="assignmentbody">',`<div class="assignmentbody">${curriculumGoal(a.id,true)}`);};
const curriculumOriginalWork=work;
work=function(){
  stageOne.mapWork(curriculumMap);
  const n=stageOne.numberOf(currentId);
  return (n?stageOne.openButton(n,L('返回每周课程','Back to weekly plan')):'')+curriculumGoal(currentId)+curriculumOriginalWork();
};
const curriculumOriginalHome=home;
home=function(){return `<section class="card pad curriculum-intro"><span class="eyebrow">${L('从会说一个词，到能完成一件事','From a word to a real-world task')}</span><h2>${L('用中文，连接自己的世界。','Connect your world through Chinese.')}</h2><p>${L('24 周 · 每周两节直播课 · 中文交流与文化探索','24 weeks · Two live classes each week · Mandarin and cultural discovery')}</p><div class="actions"><button class="btn" data-act="nav" data-id="modules">${L('探索学习路线','Explore the learning path')}</button><button class="btn secondary" data-act="nav" data-id="syllabus">${L('查看课程目标','See course goals')}</button></div></section>`+curriculumOriginalHome();};
function curriculumStandards(){return `<section class="card pad"><h2>${L('纽约州：五项学习标准','New York State: five learning standards')}</h2><div class="curriculum-grid">${curriculumNys.map(([n,z,e,dz,de])=>`<article class="choice"><span class="tag">NYS ${n}</span><h3>${L(z,e)}</h3><p>${L(dz,de)}</p></article>`).join('')}</div><p class="meta">${L('适用现代语言。Checkpoint A、B、C 是能力检查点，不按年龄自动分级；由教师结合表现和学校要求规划。','Modern-language standards. Checkpoints A, B and C guide proficiency pathways; age does not determine a checkpoint. Teachers consider performance and school requirements.')}</p></section><section class="card pad"><h2>${L('ACTFL：5C 与11项标准','ACTFL: 5Cs and eleven standards')}</h2><div class="curriculum-grid">${curriculumCs.map(([z,e,items])=>`<article class="choice"><h3>${L(z,e)} <small>${lang==='zh'?e:''}</small></h3>${items.map(([code,iz,ie])=>`<p><b>${code}</b> ${L(iz,ie)}</p>`).join('')}</article>`).join('')}</div></section>`;}
function curriculumLevelGuide(){return `<section class="card pad"><h2>${L('分班看能力，不看族裔','Placement follows skills, not ethnicity')}</h2><p>${L('教师分别观察听、说、读、写；参考学习经历、支持需求与新的现场任务。初学课程可减少英文解释、逐步增加中文；允许拼音支架，不把拼音当作汉字阅读证据。','Observe listening, speaking, reading and writing separately, alongside learning history, support needs and new live tasks. Gradually increase Chinese; pinyin is a scaffold, not evidence of character reading.')}</p><div class="curriculum-grid">${curriculumLevels.map(([en,z,dz,de])=>`<article class="choice"><h3>${L(z,en)}${lang==='zh'?` <small>${en}</small>`:''}</h3><p>${L(dz,de)}</p></article>`).join('')}</div><p class="notice">${L('以上是原创教学概述。初学、中级、高级还可细分 Low / Mid / High；本平台不自动给出ACTFL正式评级，也不把NYS检查点与级别一一换算。高级以上在此为路径参考，并非已开设完整课程。','Original teaching summaries. Novice, Intermediate and Advanced have Low/Mid/High sublevels. This platform does not issue official ACTFL ratings or equate NYS checkpoints with levels. Higher levels here are pathway references, not complete available courses.')}</p></section>`;}
function curriculumAp(){return `<section class="card pad curriculum-advanced"><span class="tag">${L('进阶路径 · 规划内容','Advanced pathway · Planned')}</span><h2>${L('AP 中文与文化 · 2026–27 框架','AP Chinese Language and Culture · 2026–27')}</h2><p>${L('面向具备较高中文基础的学习者，约相当于大学中级中文。零基础儿童先完成适合自己的入门与发展课程，再由教师评估是否进入进阶路径。','For learners with substantial Chinese foundations; approximately intermediate college-level Chinese. Beginners start with developmentally suitable foundations before teacher placement into an advanced pathway.')}</p><div class="curriculum-grid">${[['家庭与社区','Families and Communities'],['语言与文化','Language and Culture'],['艺术与创造力','Art and Creativity'],['科学与技术','Science and Technology'],['当代生活','Contemporary Life'],['全球背景','Global Contexts']].map(([z,e],i)=>`<div class="choice"><b>${i+1}. ${L(z,e)}</b></div>`).join('')}</div><p>${L('三种沟通模式贯穿六大主题。未来课程将加入资料理解、真实问答、面向受众的展示与项目探究。新版包含课程项目；正式项目与考试要求以College Board当年文件为准。','All three communication modes run through the six themes. Future lessons will combine source interpretation, reciprocal exchanges, audience-focused presentations and inquiry. The revised framework includes a course project; follow the current College Board requirements for official work.')}</p><p class="notice">${L('此处是学习路径说明，不是完整AP课程，也不表示已通过AP Course Audit。本站期末综合项目是原创入门项目，不是官方AP项目提交。','This is a pathway outline, not a complete AP course or AP Course Audit approval. We designed the Final Capstone Project for beginners. It does not count as an official AP submission.')}</p></section>`;}
syllabus=function(){
  return stageOne.guide()+`<details class="card pad s1-details"><summary>${L('教学标准、分班与进阶参考','Standards, placement and advanced pathways')}</summary>${curriculumLinks()}${curriculumStandards()}${curriculumLevelGuide()}${curriculumAp()}</details>`;
};
function curriculumPracticeBank(){return `<div class="curriculum-units">${curriculumUnits.map(u=>`<section class="card pad"><span class="eyebrow">${L('入门单元','Beginner unit')} ${u.id}</span><h2>${L(u.zh,u.en)}</h2><p><b>${L(u.goalZh,u.goalEn)}</b></p>${curriculumChips(u)}<div class="curriculum-live"><b>${L('课堂里一起做','Try together in class')}</b><p>${L(u.liveZh,u.liveEn)}</p><button class="textbtn" data-act="nav" data-id="schedule">${L('查看课堂入口','View classroom entry')}</button></div>${u.ids.map(id=>{const a=tasks().find(t=>t.id===id);return a?`<div class="statusstep"><div style="flex:1"><h3>${esc(title(a))}</h3><span class="meta">${a.duration} ${L('分钟练习','minute practice')}</span></div>${tag(data.submissions[id]?.status)}<button class="btn soft" data-act="open" data-id="${id}">${L('打开','Open')}</button></div>`:'';}).join('')}</section>`).join('')}</div>`+`<div class="integrated-lessons">${visualLessons.map(a=>visualLessonCard(a)).join('')}</div>`;}
modules=function(){return stageOne.modulesPage(curriculumPracticeBank);};
stageOne.mapWork(curriculumMap);
const curriculumOriginalProgress=progress;
progress=function(){stageOne.mapWork(curriculumMap);const records=assignedTasks().filter(a=>data.submissions[a.id]);return heading('听说读写，记录成长','Track growth across four skills',L('只统计此浏览器中的教师作业。自选练习和评语可在“作业与反馈”中查看。','Only assigned work in this browser counts. Find optional practice and its feedback under Activities & feedback.'))+stageOne.progressPanel()+`<div class="curriculum-grid">${curriculumSkills.map(([key,z,e])=>{const submitted=records.filter(t=>curriculumMap[t.id]?.skills.includes(key)).map(t=>t.id);const approved=submitted.filter(id=>data.submissions[id].status==='approved');return `<section class="card pad"><h2>${L(z,e)}</h2><b class="bignum">${approved.length}</b><p>${L('份教师确认的练习作品','teacher-approved practice items')}</p><p class="meta">${submitted.length} ${L('份关联作业已提交，同一作品可涉及多项技能。','related assignments submitted. One activity may involve multiple skills.')}</p>${submitted.map(id=>`<button class="textbtn" data-act="open" data-id="${id}">${esc(title(tasks().find(t=>t.id===id)))} · ${status(data.submissions[id].status)}</button>`).join('')||`<p class="meta">${L('还没有作品证据','No evidence yet')}</p>`}</section>`;}).join('')}</div><section class="card pad"><h2>${L('三种沟通模式，怎样观察？','How do we observe the three communication modes?')}</h2><p>${L('理解：在未看到答案前听读新信息；互动：根据对方真实回应继续问答；展示：为受众准备作品。朗读和背诵可作为练习，不足以证明自发语言能力。','Interpretation: make meaning before seeing an answer. Interaction: respond to a real partner. Presentation: prepare a message for an audience. Reading aloud and memorization are useful practice, but do not establish spontaneous proficiency.')}</p><button class="btn secondary" data-act="nav" data-id="syllabus">${L('查看标准与分班依据','See standards and placement guidance')}</button></section>`+curriculumOriginalProgress().replaceAll(L('听力与口语','Listening & speaking'),L('录音练习 · 技能见上方','Audio practice · skills above')).replaceAll(L('阅读与写作','Reading & writing'),L('文字练习 · 技能见上方','Text practice · skills above'));};
const curriculumOriginalCapstone=capstone;
capstone=function(){return `<section class="curriculum-goal"><b>${L('综合运用：理解 → 互动 → 展示 → 文化比较','Integrate: interpret → interact → present → compare cultures')}</b><p>${L('选一份课堂材料，说明一种习俗的意义，比较两种生活经历。用中文展示并回答同伴的追问，最后写一句反思。老师分别记录现场交流与作品表现。','Use a class source to explain a custom and compare two experiences respectfully. Present in Mandarin, respond to a peer and write a short reflection. Teachers observe the live exchange separately from recorded work.')}</p></section>`+curriculumOriginalCapstone();};
const curriculumOriginalLibrary=library;
library=function(){
  const n=stageOne.selected(), w=stageOne.current();
  const [phrase,,pinyin,meaning]=w.line;
  return heading('本周中文资源','Weekly Mandarin resources',stageOne.weekLabel(n)+' · '+L(...w.title))+
    `<section class="card pad">
       <h2 lang="zh-Hans">${esc(phrase)}</h2>
       <p lang="zh-Latn">${esc(pinyin)}</p><p lang="en">${esc(meaning)}</p>
       <div class="actions">
         <button class="btn" data-act="speak" data-text="${esc(phrase)}">${I('play')}${L('听例句','Listen to the example')}</button>
         ${stageOne.openButton(n,L('查看本周课程','Open weekly plan'))}
       </div>
     </section>
     ${window.GraysonPractice?.panel(n)||''}
     <section class="card pad">
       <h2>${L('两人练习','Partner practice')}</h2><p>${esc(L(...w.b))}</p>
       <button class="btn secondary" data-act="nav" data-id="schedule">${L('上课与课表','Live & schedule')}</button>
     </section>
     <details class="card pad s1-details"><summary>${L('补充资源与示范录音','Extra resources & recordings')}</summary>${curriculumOriginalLibrary()}</details>
     <details class="card pad s1-details"><summary>${L('教师选材与课程标准','Teacher resources & standards')}</summary>
       <p>${L('选择适龄、已授权的材料，设计一个理解问题、一段对话和一个面向听众的展示。','Choose age-appropriate materials with permission. Plan a comprehension question, a conversation and a presentation for a real audience.')}</p>
       ${curriculumLinks()}
     </details>`;
};
document.addEventListener('grayson-render',()=>{if(view!=='work'||role!=='teacher'||!curriculumMap[currentId])return;const box=document.querySelector('#review');if(box)box.placeholder=L('分别写：理解了什么；能否回应新问题；展示是否清楚；文化观察；下一步。未现场观察的技能请写“待观察”。','Note meaning understood, response to a new question, presentation clarity, cultural observation and next step. Mark unobserved skills as “not yet observed”.');});
render();
