'use strict';
// The four Stage 1 sample lessons give this practice its prompts and language.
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
  let topic = topics[0];
  let answers = [];
  let checked = false;
  function reset() {
    answers = [];
    checked = false;
  }
  const label = item => esc(Array.isArray(item) ? L(...item) : item);
  const title = item => label(stageOneWeeks.find(week => week.sample === item.key).title);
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
    return originalQuizzes() + `<section class="card pad" aria-labelledby="s1-check-title" style="overflow-wrap:anywhere">
      <h2 id="s1-check-title">${L('文化探索自测', 'Cultural discovery self-checks')}</h2>
      <p>${L('每个主题有三道练习题，不计分。切换主题或刷新页面会清空本次答案。', 'Each topic has three ungraded questions. Changing topics or refreshing clears these answers.')}</p>
      <label for="s1-check-topic">${L('选择主题', 'Choose a topic')}</label>
      <select id="s1-check-topic" style="max-width:100%">${topics.map(t => `<option value="${t.key}" ${topic === t ? 'selected' : ''}>${title(t)}</option>`).join('')}</select>
      <div id="s1-check-body">${body()}</div>
    </section>`;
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
      const next = topics.find(t => t.key === el.value);
      if (!next) return;
      topic = next;
      reset();
      refresh();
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
