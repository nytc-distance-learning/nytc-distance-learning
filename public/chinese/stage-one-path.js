'use strict';
// Each row adds a familiar starting point, a cultural clue, a partner challenge
// and a personal connection. The course file owns the model and both activities.
window.GraysonPath = (() => {
  const prompts = [
    [
      ['进教室时，遇见老师和同学，你会怎么打招呼？','How would you greet your teacher and a classmate at the door?'],
      ['听“你好”和“老师好”。哪句点出了对方的身份？','Listen for the person’s role in 你好 and 老师好.'],
      ['同伴换成老师的角色，试着换一句问候。','Your partner is now the teacher. Change your greeting.'],
      ['下次来中文社团，你想先对谁说哪句话？','Who will you greet first at Mandarin club, and what will you say?']
    ],
    [
      ['社团有两张名牌，小雨和阿林。你想扮演谁？','Two name tags say 小雨 and 阿林. Who would you like to play?'],
      ['找出昵称开头的“小”和“阿”，听听同伴怎么称呼角色。','Notice 小 and 阿 at the start of these nicknames. Listen to a partner address each character.'],
      ['交换名牌，听到新昵称时挥手回应。','Swap name tags and wave when you hear your new character’s name.'],
      ['哪两个字能让新同学也有机会介绍自己？','Which two characters give a new classmate a chance to introduce themselves?']
    ],
    [
      ['一排挂两盏花灯，再挂一盏，现在有几盏？','Two lanterns hang in a row. Add one more. How many are there now?'],
      ['灯会上有人说“三盏灯”。找出数字和灯之间的量词。','A festival visitor says 三盏灯. Find the counting word between the number and 灯.'],
      ['把一盏花灯移到另一个摊位，请同伴重新数一数。','Move one lantern to a different stall and ask your partner to recount both stalls.'],
      ['在学校办灯会，你想挂几盏灯？用中文报出数量。','How many lanterns would you hang at a school festival? Give the count in Mandarin.']
    ],
    [
      ['写一个大大的“一”，你会选铅笔还是毛笔？','Would you use a pencil or a writing brush to make a large 一?'],
      ['看毛笔蘸墨落在纸上的动作。哪一步会影响笔画的粗细？','Watch a brush take up ink and touch paper. What changes the width of the stroke?'],
      ['只做蘸墨的动作，让同伴猜手里拿的是什么。','Mime dipping a tool into ink. Let a partner guess what you are holding.'],
      ['你的书桌上有什么也能用“这是……”来介绍？','What could you introduce on your desk using 这是…?']
    ],
    [
      ['舞狮演出在周六，朋友周日来，能看到吗？','The lion dance is on Saturday. Will a friend who comes on Sunday see it?'],
      ['比较舞狮海报上的“周日”和日历上的“星期天”。它们指同一天吗？','Compare 周日 on a lion dance poster with 星期天 on a calendar. Are they the same day?'],
      ['故意说错一天，请同伴对照海报帮你更正。','Say the wrong day on purpose. Ask your partner to check the poster and correct you.'],
      ['约朋友看演出时，你会怎样确认日期？','How would you double-check the day of a show with a friend?']
    ],
    [
      ['迎新日有花灯、书法和舞狮。你先去哪一站？','Lanterns, calligraphy or a lion dance? Where will you stop first at the open house?'],
      ['找一个可以问数量的摊位，再找一处适合问日期的活动。','Find one display where a count matters and one event where a date matters.'],
      ['听同伴说出一个活动，马上换成合适的问题。','Listen for the activity your partner names and change your question to fit.'],
      ['如果你是新同学，哪句话能帮你加入活动？','As a newcomer, which phrase could help you join in?']
    ],
    [
      ['两个人一起吃饭，桌上只有一大盘菜，可以怎样分？','Two diners share one large dish. How could they serve it?'],
      ['比较每人一份和全桌分享的吃法。想想同一家人什么时候会用不同方式。','Compare individual portions and shared dishes. When might one family use both?'],
      ['同伴只说一道菜，追问还有谁一起吃。','Your partner names a dish. Ask who else is at the table.'],
      ['想象一次聚餐，用“一起”说一句话。','Imagine a shared meal and describe it with 一起.']
    ],
    [
      ['元旦在一月一日，为什么春节的公历日期会变？','January 1 stays put. Why does Lunar New Year move on the Gregorian calendar?'],
      ['对照两年的农历正月初一，找出月相和公历日期的关系。','Compare the first day of two lunar years. How do moon phases relate to the dates?'],
      ['听到祝福，先回应，再向来访的客人道谢。','Reply to a New Year wish, then thank the visitor.'],
      ['选一句祝福，想想可以在什么场合送给朋友。','Choose a greeting and name an occasion when you could offer it to a friend.']
    ],
    [
      ['你在哪里见过龙、虎或兔的图案？','Where have you seen a dragon, tiger or rabbit design?'],
      ['比较生肖赛跑的故事和时辰表。哪一个能用来查时间？','Compare the zodiac race story with a traditional time chart. Which one can help tell time?'],
      ['交换虚构角色卡，用新的属相回答，保留自己的生日信息。','Swap fictional cards and answer for the new character. Keep your birthday private.'],
      ['你会怎样向朋友说明生肖传说和计时的区别？','How would you explain the difference between a zodiac legend and a way to tell time?']
    ],
    [
      ['月饼有甜的和咸的，你想先尝哪一种？','Would you try a sweet or savory mooncake first?'],
      ['看看中秋赏月和分享月饼的场景。人们用什么方式表达团聚？','Look at moon watching and sharing mooncakes. How do these activities bring people together?'],
      ['请同伴改变口味选择，再为对方挑一次月饼。','Your partner changes their mind. Choose another mooncake to match.'],
      ['你愿意和朋友分享哪种食物？用“我喜欢……”说说。','What food would you share with a friend? Start with 我喜欢….']
    ],
    [
      ['一杯珍珠奶茶里，哪些配料是你认识的？','Which ingredients in bubble tea do you recognize?'],
      ['回到台湾茶店的故事。木薯淀粉怎样变成一颗颗珍珠？','Revisit the Taiwanese tea shop story. How does cassava starch become pearls?'],
      ['顾客改要少冰，店员把整份订单再读一遍。','The customer asks for less ice. Read the whole order back.'],
      ['下次在茶店，你会怎样说出自己的喜好？','How would you explain your preferences at a tea shop?']
    ],
    [
      ['看到月饼、红包和圆桌，你会想到哪些活动？','What activities come to mind when you see a mooncake, a red envelope and a round table?'],
      ['比较春节团聚和中秋赏月。哪些活动可以和别人一起做？','Compare a New Year reunion with Mid-Autumn moon watching. What can people do together?'],
      ['换一个节日，用“……的时候”重新介绍活动。','Switch celebrations and describe the new activity using …的时候.'],
      ['你还想向朋友了解哪一种习俗？试着问一句。','Which custom would you like to learn more about? Ask a friend one question.']
    ],
    [
      ['在茶楼看到一笼虾饺，你会怎样请朋友一起尝？','How would you invite a friend to share a basket of shrimp dumplings?'],
      ['听“har gow”和“虾饺”。同一道点心在粤语和普通话里怎么说？','Listen to har gow and 虾饺. How does this dish sound in Cantonese and Mandarin?'],
      ['同伴要两份点心和一杯茶，复述时留心“份”和“杯”。','Repeat an order for two portions of dim sum and one cup of tea. Listen for 份 and 杯.'],
      ['你想在下一次聚餐试试哪一种茶楼礼仪？','Which teahouse courtesy could you try at another meal?']
    ],
    [
      ['苹果标价三元，怎样问摊主这是几个苹果的价格？','An apple sign says three yuan. How could you check how many apples that buys?'],
      ['读“一元”和“一个”，找出表示价钱和数量的不同词。','Compare 一元 with 一个. Which word marks price and which counts items?'],
      ['摊主换一张价签，顾客听完新价格再决定买几个。','Change the price tag. Let the customer hear the new price and choose a quantity.'],
      ['换成你喜欢的水果，再用中文问一次价。','Ask the price again using a fruit you like.']
    ],
    [
      ['两把扇子都是蓝色的，还能怎样说清你想看哪把？','Both fans are blue. What else could identify the one you want?'],
      ['看看折扇上的花鸟和山水，找出一处能帮助辨认扇面的细节。','Compare flowers and birds with a landscape on two fans. Find one detail that sets them apart.'],
      ['同伴指错了扇子，补充一个图案线索。','Your partner points to the wrong fan. Add a clue about the design.'],
      ['下次挑选礼物，你会用哪两个线索描述它？','Which two clues could describe a gift you would like to pick out?']
    ],
    [
      ['书店在茶楼旁边。先看到茶楼，你会往哪里找？','The bookstore is next to a teahouse. If you spot the teahouse, where will you look?'],
      ['比较街区图上的“书店”和“茶楼”。哪两个字提示了各自的用途？','Compare 书店 and 茶楼 on a neighborhood map. Which characters hint at what people find inside?'],
      ['把书店移到公园旁边，请同伴更新指路的话。','Move the bookstore next to the park. Ask your partner to update the directions.'],
      ['在想象的校园里，用“旁边”帮新同学找到图书馆。','Use 旁边 to help a new student find the library on an imaginary campus.']
    ],
    [
      ['龙舟赛下午两点开始，约朋友几点见合适？','A dragon boat race starts at two. When would you meet a friend?'],
      ['读端午龙舟赛海报，分清开赛时间和朋友约定的见面时间。','Read a Dragon Boat Festival notice. Separate the race start from the time friends plan to meet.'],
      ['同伴两点没空，提出另一个时间并确认地点。','Your partner is busy at two. Suggest a new time and confirm the place.'],
      ['约人看比赛时，哪两件事要再确认一次？','What two details should you confirm before meeting for a race?']
    ],
    [
      ['夜市里点了小吃，摊主问“还要什么”，你怎么回答？','You order a snack at a night market. How will you answer 还要什么?'],
      ['看菜单上的“一份点心”和“一杯茶”。量词怎样帮摊主确认订单？','Compare 一份点心 and 一杯茶. How do measure words help a seller check an order?'],
      ['加一杯茶，再请同伴核对点心的份数。','Add a cup of tea and ask your partner to check the number of snack portions.'],
      ['下次点餐，你会怎样礼貌地结束对话？','How would you politely end your next food order?']
    ],
    [
      ['看到红包、灯笼或折扇，你最想问什么？','What would you ask about a red envelope, lantern or folding fan?'],
      ['比较红包的用途和它传达的祝愿，想想物品怎样表达心意。','Compare what a red envelope holds with the wishes it conveys.'],
      ['同伴换一件展品，讲解员说出使用场合。','Switch exhibits. Ask the guide to describe when someone might use the new object.'],
      ['哪件日常物品也能让你想起一个特别的日子？','Which everyday object reminds you of a special day?']
    ],
    [
      ['朋友聚餐和茶楼饮茶，桌上可能都有什么？','What might you see at both a meal with friends and a dim sum gathering?'],
      ['观察两桌人怎样分享食物。用“有的人”给不同的习惯留出空间。','Compare how two groups share food. Use 有的人 to allow for different customs.'],
      ['听一个新例子，判断句子该用“都”还是“有的”。','Listen to a new example and decide whether 都 or 有的 fits.'],
      ['同伴说的哪个细节让你对聚餐有了新想法？','Which detail from a partner changed how you think about sharing a meal?']
    ],
    [
      ['文化节有舞狮和茶摊，你会先去哪儿？','Would you start a festival visit at the lion dance or the tea stall?'],
      ['表演有开场时间，茶摊随时能去。想想怎样安排路线。','The show has a start time. The tea stall stays open. How might that shape your route?'],
      ['朋友想先喝茶，用“先”和“再”重新安排路线。','Your friend wants tea first. Change the route using 先 and 再.'],
      ['安排一次出游时，你会先问朋友什么？','What would you ask a friend before planning an outing?']
    ],
    [
      ['哪件课堂物品最值得介绍给没来过的朋友？','Which object would you introduce to someone new to the class?'],
      ['把一个文化细节和选它的个人理由分开说。','Separate a cultural detail about your topic from your reason for choosing it.'],
      ['同伴说出主题，你用“因为”补上理由。','Let a partner name the topic. Add a reason using 因为.'],
      ['听完同伴的问题，你想给展示卡补上什么？','After hearing a partner’s question, what will you add to your presentation card?']
    ],
    [
      ['排练时没听清同伴的问题，可以怎么说？','What could you say if you missed a question during rehearsal?'],
      ['听同伴介绍习俗，分辨哪句讲背景，哪句讲生活中的例子。','Listen to a partner describe a custom. Identify a background detail and an everyday example.'],
      ['请对方重复问题，再用自己的话确认。','Ask for the question again, then check it in your own words.'],
      ['哪条建议让你的介绍更清楚了？说说改前和改后的句子。','Which suggestion helped? Share the sentence before and after your change.']
    ],
    [
      ['回想第一次上课，你现在能用中文讲清什么了？','Think back to the first class. What can you now explain in Mandarin?'],
      ['用一个生活场景说明你选择的习俗或物品有什么意义。','Use an everyday scene to show why your chosen custom or object matters.'],
      ['请听众追问“为什么”，补充一个具体例子。','Invite a listener to ask 为什么 and give a specific example.'],
      ['听完同伴的展示，你想在生活中试用哪句中文？','Which phrase from a peer’s presentation will you try in daily life?']
    ]
  ];

  const question = n => prompts[n-1] ? L(...prompts[n-1][0]) : '';
  function plan(n, slot) {
    const week = stageOneWeeks[n-1], row = prompts[n-1];
    if (!week || !row || !['A','B'].includes(slot)) return [];
    const sample = stageOneSamples[week.sample];
    if (slot === 'A' && sample) return sample.steps.map(pair => L(...pair));
    const [,context,challenge,connect] = row;
    const line = week.line[0];
    if (slot === 'A') return [
      question(n),
      L(...context),
      L(...week.a),
      L('把本周三个词语和词义配对，再听同伴读一遍。','Match the three weekly expressions to their meanings. Listen as a partner reads them.'),
      L('用这句示范开始对话，再换一个细节试一次。','Start with the model line, then try it again with one detail changed.')+' '+line,
      L(...connect)
    ];
    return [
      L('听开头，试着把这句话补完整。','Listen to the opening and try to finish this line.')+' '+line,
      L(...context),
      L('轮流说示范句，请同伴用中文回应或追问。','Take turns saying the model line. Invite a reply or follow-up in Mandarin.')+' '+line,
      L(...challenge),
      L(...week.b),
      L(...week.check)+' '+L(...connect)
    ];
  }
  return {plan,question};
})();
