'use strict';
// Each week uses a practical exchange or one of the four Stage 1 sample lessons.
// Answers stay in this page. The existing greetings form owns its own grades.
(() => {
  const topics = [
    {
      key: 'newYear',
      items: [
        {
          ask: ['春节的公历日期为什么会变？', 'Why does Lunar New Year move on the Gregorian calendar?'],
          choices: [
            ['每年都在公历元旦', 'It always falls on January 1.'],
            ['农历按月相划分月份', 'The traditional months follow the phases of the moon.'],
            ['每年都在同一个节气', 'It always falls on the same solar term.']
          ],
          correct: 1,
          explain: ['农历按月相划分月份，又用闰月来配合季节。正月初一对应的公历日期就会变化。', 'Months follow the moon. Leap months help keep the calendar aligned with the seasons, so the first day of the lunar year shifts on the Gregorian calendar.']
        },
        {
          ask: ['你想祝对方新年快乐，见面时怎么说？', 'Which greeting means “Happy New Year”?'],
          choices: ['新年快乐！', '谢谢！', '恭喜发财！'],
          correct: 0,
          explain: ['“新年快乐”是常用的拜年话。“恭喜发财”特别祝愿对方财运好。', '新年快乐 (Xīnnián kuàilè) is a general New Year greeting. 恭喜发财 specifically wishes someone prosperity.']
        },
        {
          ask: ['在拜年练习中，主人递给你一个红包。你想道谢，怎么说？', 'In a role-play, the host offers a red envelope. How do you thank them?'],
          choices: ['家人', '福', '谢谢！'],
          correct: 2,
          explain: ['“谢谢”用来表达感谢。红包寄托着对收礼人的美好祝愿。', '谢谢 (xièxie) expresses gratitude. The red envelope carries wishes for good fortune.']
        }
      ]
    },
    {
      key: 'zodiac',
      items: [
        {
          ask: ['传统的一个时辰有多长？', 'How long is one traditional time period, or 时辰?'],
          choices: [['十二小时', 'Twelve hours'], ['一小时', 'One hour'], ['两小时', 'Two hours']],
          correct: 2,
          explain: ['一天分为十二个时辰，对应十二地支，每个时辰是两小时。', 'The twelve Earthly Branches divide a day into twelve periods of two hours each.']
        },
        {
          ask: ['哪一项属于民间传说？', 'Which part of this lesson is folklore?'],
          choices: [
            ['动物赛跑决定生肖顺序', 'A race decided the animals’ order.'],
            ['生肖对应十二地支', 'The animals correspond to the twelve Earthly Branches.'],
            ['天干地支搭配，六十年一循环', 'Stems and branches form a 60-year cycle.']
          ],
          correct: 0,
          explain: ['生肖赛跑是讲述动物顺序的故事。天干和地支的组合用来记录时间。', 'The Great Race tells a story about the animals’ order. The stems and branches are a way to keep time.']
        },
        {
          ask: ['角色卡上画着龙。同伴问“你属什么？”你替角色怎么回答？', 'Your character card shows a dragon. How do you answer 你属什么？ in character?'],
          choices: ['我属虎。', '我属龙。', '我属鼠。'],
          correct: 1,
          explain: ['“我属”后面接生肖动物。“龙”读 lóng。只需按角色卡回答。', 'Add the animal after 我属 (wǒ shǔ). 龙 (lóng) means dragon. Use only the pretend sign on the card.']
        }
      ]
    },
    {
      key: 'tea',
      items: [
        {
          ask: ['20世纪80年代，珍珠奶茶在哪里兴起？', 'Where did bubble tea emerge in the 1980s?'],
          choices: [['台湾', 'Taiwan'], ['香港', 'Hong Kong'], ['广东', 'Guangdong']],
          correct: 0,
          explain: ['珍珠奶茶在台湾兴起。有几家茶店都说自己最先推出这款饮料。', 'It emerged in Taiwan. Several tea shops claim to have invented it.']
        },
        {
          ask: ['奶茶里有嚼劲的珍珠主要用什么做？', 'What gives the classic drink its chewy pearls?'],
          choices: [['茶叶', 'Tea leaves'], ['木薯淀粉', 'Cassava starch'], ['牛奶', 'Milk']],
          correct: 1,
          explain: ['把木薯粉团搓成小球，煮熟后就成了珍珠。', 'Cassava starch is made into dough, rolled into small balls and boiled to make tapioca pearls.']
        },
        {
          ask: ['店员问“大杯还是小杯？”你想要小杯、少放冰块，怎么回答？', 'The server asks 大杯还是小杯？ How do you ask for a small cup with less ice?'],
          choices: ['大杯，少冰。', '小杯，无糖。', '小杯，少冰。'],
          correct: 2,
          explain: ['“小杯”说明杯型，“少冰”说明冰量。“无糖”说的是甜度。', '小杯 (xiǎobēi) gives the size. 少冰 (shǎobīng) asks for less ice. 无糖 means no sugar.']
        }
      ]
    },
    {
      key: 'dimSum',
      items: [
        {
          ask: ['粤语里的 yum cha 字面上是什么意思？', 'What does the Cantonese expression yum cha literally mean?'],
          choices: [['点菜', 'Order dishes'], ['饮茶', 'Drink tea'], ['分享点心', 'Share small dishes']],
          correct: 1,
          explain: ['“饮茶”就是喝茶。在粤式茶楼里，大家常边喝茶边分享点心。', '饮茶 means to drink tea. In Cantonese teahouses, people often share small dishes over tea.']
        },
        {
          ask: ['菜单上的 har gow 对应哪个普通话菜名？', 'Which Mandarin dish name matches har gow on the menu?'],
          choices: ['叉烧包', '烧卖', '虾饺'],
          correct: 2,
          explain: ['虾饺读 xiājiǎo。烧卖对应 siu mai，叉烧包对应 char siu bao。', '虾饺 (xiājiǎo) means shrimp dumplings. 烧卖 is siu mai, and 叉烧包 is char siu bao.']
        },
        {
          ask: ['你和朋友要两份虾饺。怎么向服务员点餐？', 'You and a friend want two servings of shrimp dumplings. What do you say?'],
          choices: ['请来两份虾饺。', '我要一份虾饺。', '请给我一杯茶，谢谢。'],
          correct: 0,
          explain: ['“两份”是两人点的份数。点心用“份”，点茶可以用“杯”。', '两份 (liǎng fèn) means two servings. Use 份 for portions of food and 杯 for cups of tea.']
        }
      ]
    }
  ];
  // Each short check puts the week's language into a new exchange.
  const item = (zh,en,choices,correct,z,e) => ({ask:[zh,en],choices,correct,explain:[z,e]});
  const exchanges = {
    1:item('早晨见到老师，怎么问好？','How would you greet your teacher in the morning?',
      ['再见！','老师好！','谢谢！'],1,'用“老师好”向老师问好。','老师好 addresses a teacher directly.'),
    2:item('你介绍了自己的昵称，怎么请同伴也介绍一下？','You have shared a nickname. How do you invite your partner to take a turn?',
      ['你呢？','几盏？','在哪儿？'],0,'“你呢”把同一个问题交给对方。','你呢 means “How about you?”'),
    3:item('你看见三盏花灯。朋友问“有几盏灯？”','You see three lanterns. How would you answer 有几盏灯？',
      ['有两盏。','有三杯。','有三盏。'],2,'数灯用“盏”，三盏就是三只灯。','Use 盏 to count lanterns. 三 means three.'),
    4:item('同伴指着一支毛笔问“这是什么？”','A classmate points to a writing brush and asks 这是什么？',
      ['这是纸。','这是毛笔。','这是茶。'],1,'毛笔用来写字或画画。','A 毛笔 is a brush for writing or painting.'),
    5:item('海报写着“周六舞狮”。怎么回答“周几有舞狮？”','The poster says 周六舞狮. Which day should you tell a friend?',
      ['周日。','周五。','周六。'],2,'周六是星期六。','周六 means Saturday.'),
    6:item('你想在迎新日介绍自己，再问桌上的物品是什么。怎么说？','At the open house, introduce yourself and ask about an object.',
      ['你好，我叫小雨。这是什么？','你好，我叫小雨。再见！','你好，这是什么？'],0,'“我叫”后面说昵称，再用“这是什么”提问。','我叫 introduces your name and 这是什么 asks about the object.'),
    7:item('小雨正和家人吃晚饭。哪句话符合这个场景？','Xiaoyu is having dinner with family. Which description fits?',
      ['小雨和家人一起喝茶。','小雨和家人一起吃饭。','小雨和同学一起吃饭。'],1,'“和家人一起”说明同伴，“吃饭”说明活动。','和家人一起 tells us who is there. 吃饭 describes the meal.'),
    10:item('你喜欢甜月饼。有人问“你喜欢哪种月饼？”','You prefer sweet mooncakes. How would you answer 你喜欢哪种月饼？',
      ['我喜欢甜的。','我喜欢咸的。','我不喜欢月饼。'],0,'甜是甜味，咸是咸味。','甜 means sweet. 咸 means salty.'),
    12:item('朋友问中秋节你们做什么。怎么介绍赏月的习俗？','How would you tell a friend about moon viewing at Mid-Autumn Festival?',
      ['我们一起看舞狮。','我们一起赏月。','我们一起看龙舟。'],1,'“赏月”就是欣赏月亮。','赏月 means to enjoy looking at the moon.'),
    14:item('摊主说“一个苹果三元”。你要买两个，怎么回答？','The vendor says 一个苹果三元. How do you ask for two apples?',
      ['多少钱？','我要三个。','我要两个。'],2,'三元是单价，两个是要买的数量。','三元 is the price of one. 两个 is the quantity you want.'),
    15:item('你想看看远处那把蓝色折扇，怎么说？','Ask to see the blue fan over there.',
      ['我想看那把蓝色的扇子。','我想看那把红色的扇子。','我想看这把蓝色的扇子。'],0,'“那把”表示远处的那一把，“蓝色”说明颜色。','那把 points to the one over there. 蓝色 tells us the color.'),
    16:item('朋友说“书店在茶楼旁边”。你去哪里找书店？','Your friend says 书店在茶楼旁边. Where should you look?',
      ['茶楼里面。','茶楼旁边。','茶楼对面。'],1,'“旁边”表示在一侧。','旁边 means next to. 对面 means across from.'),
    17:item('你们约好下午两点在桥边见。怎么确认？','Confirm your plan to meet by the bridge at 2 p.m.',
      ['上午两点，桥边见。','下午三点，桥边见。','下午两点，桥边见。'],2,'“下午两点”是时间，“桥边”是地点。','下午两点 gives the time and 桥边 gives the place.'),
    18:item('店员问“还要什么？”你想加一杯茶。','The vendor asks 还要什么？ Add a cup of tea.',
      ['再来一杯茶，谢谢。','不用了，谢谢。','再来两杯茶。'],0,'“再来”可以用来追加点单。“一杯”说明数量。','再来 adds to an order. 一杯 means one cup.'),
    19:item('介绍红包时，哪句话也提到了使用场合？','Which line names the red envelope and connects it to an occasion?',
      ['这是红包。','这是红包。过年的时候，有人送红包。','这个红包是红色的。'],1,'“过年的时候”点明了送红包的一个场合。','过年的时候 connects the gift to New Year.'),
    20:item('两桌人都喝茶，只有一桌吃点心。怎么比较？','Both tables have tea. Only one has dim sum. Which comparison fits?',
      ['大家都吃点心。','大家都不喝茶。','大家都喝茶，有的人还吃点心。'],2,'“都”表示全部，“有的人”表示一部分。','都 includes everyone. 有的人 means some people.'),
    21:item('先带朋友看舞狮，然后喝茶。怎么介绍路线？','Tell your friend you will see the lion dance first and then have tea.',
      ['先喝茶，再看舞狮。','先看舞狮，再喝茶。','先看龙舟，再喝茶。'],1,'“先”说第一站，“再”说下一站。','先 introduces the first stop. 再 introduces the next one.'),
    22:item('哪句话既说了展示主题，又说了选择的原因？','Which sentence gives a presentation topic and a reason for choosing it?',
      ['我选月饼，因为我喜欢甜的。','我选月饼。','我喜欢甜的。'],0,'“我选”引出主题，“因为”引出理由。','我选 introduces the choice and 因为 introduces the reason.'),
    23:item('没听清同伴的问题，怎么礼貌地请对方重复？','You missed your partner’s question. How do you politely ask them to repeat it?',
      ['你喜欢什么？','谢谢，再见！','请再说一遍，好吗？'],2,'“再说一遍”是请对方重复刚才的话。','再说一遍 asks someone to say something again.'),
    24:item('展示结束后，同伴问“你为什么选这个？”怎么联系个人经历回答？','A classmate asks 你为什么选这个？ Which answer offers a personal connection?',
      ['这是月饼。','因为它让我想到家人。','你呢？'],1,'“让我想到”把展示的物品和自己的经历联系起来。','让我想到 means “reminds me of.” Here the object brings family to mind.')
  };
  const weeks = stageOneWeeks.map((week,i)=>week.sample ? topics.find(t=>t.key===week.sample)
    : {key:String(i+1),items:[exchanges[i+1]]});
  let topic;
  let answers = [];
  let checked = false;
  function reset() {
    answers = [];
    checked = false;
  }
  const label = item => esc(Array.isArray(item) ? L(...item) : item);
  function body() {
    const student = role === 'student';
    const options = topic.items.map((q, i) => {
      const answer = label(q.choices[q.correct]);
      const explanation = label(q.explain);
      const number = i + 1;
      const question = label(q.ask);
      if (!student) return `<div class="quizquestion"><h3>${number}. ${question}</h3>
        <p><b>${answer}</b></p><p>${explanation}</p></div>`;
      const responses = q.choices.map((choice, j) =>
        `<label class="quizoption"><input type="radio" name="discovery-${i}" value="${j}" required
          ${answers[i] === j ? 'checked' : ''} ${checked ? 'disabled' : ''}><span>${label(choice)}</span></label>`).join('');
      const result = answers[i] === q.correct ? L('答对了', 'Correct') : L('参考答案', 'Model answer');
      return `<fieldset class="quizquestion" style="min-inline-size:0"><legend>${number}. ${question}</legend>${responses}
        ${checked ? `<div class="feedback"><b>${result} · ${answer}</b><p>${explanation}</p></div>` : ''}</fieldset>`;
    }).join('');
    if (!student) return `<h3>${L('参考答案与讲解','Model answers and explanations')}</h3>${options}`;
    return `<form id="s1-check-form">
      ${checked ? `<h3 tabindex="-1" id="s1-check-feedback">${L('练习反馈','Practice feedback')}</h3>` : ''}
      ${options}
      <div class="actions">
        ${checked ? '' : `<button type="submit" class="btn">${L('检查答案', 'Check answers')}</button>`}
        <button type="button" class="btn secondary" id="s1-check-reset">${checked ? L('再试一次', 'Try again') : L('重新选择', 'Reset answers')}</button>
      </div></form>`;
  }

  const originalQuizzes = quizzes;
  quizzes = function () {
    const n=stageOne.selected();
    if(topic!==weeks[n-1]){topic=weeks[n-1];reset();}
    return heading('每周中文自测','Weekly Mandarin check',stageOne.weekLabel(n)+' · '+label(stageOneWeeks[n-1].title))+
    `<section class="card pad" aria-labelledby="s1-check-title" style="overflow-wrap:anywhere">
      <h2 id="s1-check-title">${L('文化探索自测', 'Cultural discovery self-checks')}</h2>
      <label for="s1-check-topic">${L('选择周次与课题', 'Choose a week and topic')}</label>
      <select id="s1-check-topic" style="max-width:100%">${weeks.map((t,i) => `<option value="${t.key}" ${topic === t ? 'selected' : ''}>${stageOne.weekLabel(i+1)} · ${label(stageOneWeeks[i].title)}</option>`).join('')}</select>
      <p>${L('情境题不计分。切换课题或刷新页面会清空本次作答。', 'These questions are ungraded. Switching topics or reloading clears your answers.')}</p>
      <div id="s1-check-body">${body()}</div>
      <div class="actions">${stageOne.openButton(n,L('回到本周课程','Back to weekly plan'))}</div>
    </section>
    ${window.GraysonPractice?.panel(n)||''}
    <details class="card pad s1-details" id="s1-extra-quiz" ${document.getElementById('s1-extra-quiz')?.open?'open':''}>
      <summary>${L('补充练习 · 问候小测与历史成绩','Extra practice · Greetings quiz and past scores')}</summary>
      ${originalQuizzes()}
    </details>`;
  };
  function refresh(focus) {
    const panel = document.getElementById('s1-check-body');
    if (!panel) return;
    panel.innerHTML = body();
    if (focus) panel.querySelector(focus)?.focus();
  }
  app.addEventListener('change', event => {
    const el = event.target;
    if (el.id === 's1-check-topic') {
      const index=weeks.findIndex(t=>t.key===el.value);
      if(index<0)return;
      sessionStorage.setItem('grayson-stage1-week',String(index+1));
      render().then(()=>document.getElementById('s1-check-topic')?.focus({preventScroll:true}));
    } else if (el.form?.id === 's1-check-form' && role === 'student' && !checked) {
      answers = topic.items.map((_, i) => Number(el.form.elements.namedItem('discovery-' + i).value || -1));
    }
  });
  app.addEventListener('submit', event => {
    if (event.target.id !== 's1-check-form') return;
    event.preventDefault();
    if (role !== 'student' || checked || !event.target.reportValidity()) return;
    const form = new FormData(event.target);
    answers = topic.items.map((_, i) => Number(form.get('discovery-' + i)));
    checked = true;
    refresh('#s1-check-feedback');
  });
  app.addEventListener('click', event => {
    if (event.target.id !== 's1-check-reset' || role !== 'student') return;
    reset();
    refresh('input[type="radio"]');
  });
  document.addEventListener('grayson-render', () => {
    if (role !== 'student') reset();
  });
})();
