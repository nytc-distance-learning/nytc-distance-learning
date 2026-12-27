// Learning Mandarin Through Cultural Discovery, Stage 1, pp. 8–15.
// Copy is [zh, en]. Language cards are [simplified, traditional, pinyin, English].
// Each lesson follows Recognize, Discover, Learn, Reinforce, Apply, Review.
const stageOneSamples = {
  newYear: {
    question: ['为什么春节的公历日期每年都不一样？', 'Why does Lunar New Year fall on a different Gregorian date each year?'],
    outcome: ['我能解释春节日期变化的一个原因，并用中文互相拜年。', 'I can explain one reason the date changes and exchange New Year greetings in Mandarin.'],
    context: [
      '农历按月相划分月份，用闰月让月份与季节保持协调。二十四节气反映太阳周年运动，过去农民常按节气安排播种和收获。春节迎新春，许多家庭会团聚、挂红饰、送红包，祝愿彼此有福气。',
      'The Chinese calendar follows moon phases for its months and adds leap months to stay in step with the seasons. The 24 solar terms mark the sun’s yearly cycle and helped farmers plan planting and harvests. At Spring Festival, many families reunite, decorate in red and exchange red envelopes with wishes for good fortune.'
    ],
    words: [
      ['春节', '春節', 'chūnjié', 'Spring Festival'],
      ['新年', '新年', 'xīnnián', 'new year'],
      ['红包', '紅包', 'hóngbāo', 'red envelope'],
      ['福', '福', 'fú', 'blessing, good fortune'],
      ['家人', '家人', 'jiārén', 'family members'],
      ['谢谢', '謝謝', 'xièxie', 'thank you']
    ],
    phrases: [
      ['新年快乐！', '新年快樂！', 'Xīnnián kuàilè!', 'Happy New Year!'],
      ['恭喜发财！', '恭喜發財！', 'Gōngxǐ fācái!', 'Wishing you prosperity!'],
      ['谢谢！', '謝謝！', 'Xièxie!', 'Thank you!']
    ],
    steps: [
      ['想一想元旦的庆祝方式。看到红包、灯笼和舞狮时，你会想到哪些相似或不同的庆祝活动？', 'Think about January 1 celebrations. What looks familiar or different when you see red envelopes, lanterns and lion dances?'],
      ['在两年的日历上找出元旦和农历正月初一。比较月相、闰月和节气的作用，聊聊为什么叫“春节”，以及团圆和红包的意义。', 'Find January 1 and the first day of the first lunar month on two years of calendars. Compare moon phases, leap months and solar terms. Discuss the name Spring Festival, reunions and red envelopes.'],
      ['听读六个词。用“春节”和“家人”介绍团圆的场景，再练习说一句祝福和一句感谢。', 'Listen to and repeat the six words. Use 春节 and 家人 to describe a reunion, then practice a greeting and a thank-you.'],
      ['把红包、福字和团圆照与相应的中文词语配对，说说每样东西代表什么。', 'Match a red envelope, a 福 decoration and a reunion picture to the Chinese words. What does each represent?'],
      ['模拟走亲访友。客人说“新年快乐！”，主人回祝“恭喜发财！”，递上纸做的红包。客人道谢后交换角色。', 'Act out a family visit. The visitor says 新年快乐！ The host replies 恭喜发财！ and offers a pretend red envelope. Say 谢谢！ and swap roles.'],
      ['解释春节公历日期变化的一个原因，再向同伴拜年，听听对方怎么回答。', 'Give one reason the Gregorian date changes. Greet a partner in Mandarin and listen for the reply.']
    ],
    activity: ['写下或录下一段拜年对话，包括祝福和道谢。再用你熟悉的语言解释春节日期为什么会变。', 'Write or record a New Year exchange with a greeting and a thank-you. Explain why the date changes in a language you know well.']
  },
  tea: {
    question: ['珍珠奶茶是什么？它起源于哪里？怎么用中文点一杯？', 'What is bubble tea, where did it come from and how do we order it in Mandarin?'],
    outcome: ['我能介绍珍珠奶茶的台湾起源，并用中文按自己的喜好点一杯饮料。', 'I can explain how bubble tea began in Taiwan and order a drink the way I like it in Mandarin.'],
    context: [
      '珍珠奶茶在20世纪80年代的台湾兴起，有几家茶店都说自己最先推出这款饮料。经典款有茶、奶和用木薯淀粉制成的珍珠。茶底、配料、甜度和冰量都可以选，这也是它在世界各地受欢迎的原因之一。',
      'Bubble tea emerged in Taiwan in the 1980s. Several shops claim to have invented it. Classic milk tea combines tea, milk and chewy tapioca pearls made from cassava starch. Choices of tea, toppings, sweetness and ice helped the drink catch on around the world.'
    ],
    words: [
      ['珍珠奶茶', '珍珠奶茶', 'zhēnzhū nǎichá', 'pearl milk tea'],
      ['茶', '茶', 'chá', 'tea'],
      ['糖', '糖', 'táng', 'sugar'],
      ['冰', '冰', 'bīng', 'ice'],
      ['大杯', '大杯', 'dàbēi', 'large cup'],
      ['小杯', '小杯', 'xiǎobēi', 'small cup']
    ],
    phrases: [
      ['我要一杯……', '我要一杯……', 'Wǒ yào yì bēi…', 'I’d like a cup of…'],
      ['无糖', '無糖', 'wútáng', 'no sugar'],
      ['少冰', '少冰', 'shǎobīng', 'less ice'],
      ['大杯还是小杯？', '大杯還是小杯？', 'Dàbēi háishi xiǎobēi?', 'Large or small?']
    ],
    steps: [
      ['说出你见过的饮料和配料。你想尝试哪一种？为什么有人喜欢自己挑配料？', 'Name drinks and toppings you have seen. Which would you try? Why might people enjoy choosing their own toppings?'],
      ['从台湾茶店的故事说起，比较不同茶底、牛奶、水果、芋头和黑糖。用图示说明木薯粉团怎样搓成小球、煮成珍珠。', 'Explore Taiwanese tea shops in the 1980s. Compare tea bases, milk, fruit, taro and brown sugar. Sketch how cassava dough is rolled into balls and boiled to make pearls.'],
      ['读出六个词，把它们分成饮料、配料和杯型。用“我要一杯……”点单，再加上“无糖”或“少冰”。', 'Read the six words and sort them into drinks, ingredients and sizes. Start with 我要一杯…… and add 无糖 or 少冰.'],
      ['听同伴读点单要求，选出对应的杯型、饮料、甜度和冰量，再读回去确认。', 'Listen to a partner’s order. Match the size, drink, sweetness and ice, then read the order back.'],
      ['用小菜单模拟点单。饮料有珍珠奶茶和水果茶，杯型有大杯和小杯。店员追问杯型，顾客回答并提出甜度或冰量要求。交换角色。', 'Open a pretend tea shop serving pearl milk tea and fruit tea in two sizes. The server asks 大杯还是小杯？ The customer answers and requests a sweetness or ice level. Switch roles.'],
      ['说出珍珠奶茶的起源地和一种原料，再独立点一杯自己喜欢的饮料。', 'Name the birthplace of bubble tea and one ingredient. Then place your own order without a script.']
    ],
    activity: ['写下或录下一段茶店对话。点一杯饮料，回答杯型问题，再用“无糖”或“少冰”说明喜好。最后说说珍珠奶茶起源于哪里，并列出一种原料。', 'Write or record a tea-shop exchange. Order a drink, answer the size question and ask for 无糖 or 少冰. Name where bubble tea originated and one ingredient.']
  },
  zodiac: {
    question: ['十二生肖除了象征意义，还怎样帮助人们记录时间？', 'How do the twelve zodiac animals help people keep track of time?'],
    outcome: ['我能区分生肖传说和传统计时方法，并用中文询问和回答生肖。', 'I can distinguish a zodiac legend from a way of keeping time and ask and answer a zodiac question in Mandarin.'],
    context: [
      '鼠、牛、虎、兔、龙、蛇、马、羊、猴、鸡、狗、猪依次对应十二地支。地支还可以表示一天中的十二个时辰，每个时辰相当于两小时。十天干与十二地支按顺序搭配，六十年一循环。生肖赛跑是民间传说，生肖不能决定人的性格。',
      'Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat or Sheep, Monkey, Rooster, Dog and Pig correspond to the twelve Earthly Branches. Each branch also marks a two-hour period. Pairing the ten Heavenly Stems with the twelve branches gives a 60-year cycle. The Great Race is folklore. A sign does not determine personality.'
    ],
    words: [
      ['生肖', '生肖', 'shēngxiào', 'Chinese zodiac'],
      ['年', '年', 'nián', 'year'],
      ['属', '屬', 'shǔ', 'to have a zodiac sign'],
      ['鼠', '鼠', 'shǔ', 'rat'],
      ['虎', '虎', 'hǔ', 'tiger'],
      ['龙', '龍', 'lóng', 'dragon']
    ],
    phrases: [
      ['你属什么？', '你屬什麼？', 'Nǐ shǔ shénme?', 'What’s your zodiac sign?'],
      ['我属龙。', '我屬龍。', 'Wǒ shǔ lóng.', 'My sign is the Dragon.']
    ],
    steps: [
      ['找出十二生肖中你认识的动物。在哪里见过这些图案？', 'Identify familiar animals in the zodiac. Where have you seen their images?'],
      ['听生肖赛跑的故事，再看计时图。比较传说与历法，找出十二地支、每两小时一个时辰和六十年循环之间的联系。', 'Compare the Great Race story with a time chart. Which details are folklore? Trace the twelve Earthly Branches, the two-hour periods and the 60-year cycle.'],
      ['按顺序认读十二种动物，重点练习六个词。比较“属”和“鼠”的读音和意思，再用“我属……”说出角色卡上的生肖。', 'Identify all twelve animals in order and practice the six words. Compare the sounds and meanings of 属 and 鼠. Say 我属…… using a pretend sign.'],
      ['画一个十二格的圆，把鼠、虎、龙分别放在第一、第三、第五格。对照地支图，找出子、寅、辰。', 'Draw a wheel with twelve spaces. Place Rat, Tiger and Dragon in positions one, three and five. Match them to 子, 寅 and 辰 on a branch chart.'],
      ['抽一张虚构角色卡，轮流问“你属什么？”并用“我属龙。”等句子回答。对照生肖年历，找出下一个同生肖的年份。只用角色卡上的信息。', 'Choose a fictional character card. Take turns asking 你属什么？ and answering with a line like 我属龙。 Find the next year with that animal on a zodiac calendar. Use only the card details.'],
      ['举例说明生肖或地支怎样表示时间，再说出故事中一个属于传说的情节。', 'Give an example of how an animal or branch marks time. Name one detail that belongs to the legend.']
    ],
    activity: ['给两个虚构角色各选一个生肖，写下或录下一问一答。再说说地支怎样表示时间，以及哪部分是民间传说。无需提供生日或出生年份。', 'Choose pretend signs for two characters. Write or record a question and answer, then explain one use of the branches in timekeeping. Identify one detail from folklore. Leave out birthdays and birth years.']
  },
  dimSum: {
    question: ['大家一起去茶楼饮茶时会做什么？怎么用中文点餐？', 'What happens when people gather for dim sum, and how do we order in Mandarin?'],
    outcome: ['我能认出一种常见点心，介绍一种饮茶习惯，并用中文礼貌地点餐。', 'I can identify a dim sum dish, explain a dining custom and order politely in Mandarin.'],
    context: [
      '在中国南方和香港的粤式茶楼里，人们常常一边喝茶，一边分享几样小点心。粤语里的“饮茶”也叫 yum cha。客人可以看菜单点餐，有些茶楼还会推着点心车让客人挑选。',
      'In Cantonese teahouses in southern China and Hong Kong, people often share small dishes over tea. The Cantonese expression yum cha means “drink tea.” Guests can order from a menu, and some teahouses bring dishes around on carts.'
    ],
    words: [
      ['点心', '點心', 'diǎnxin', 'dim sum'],
      ['茶', '茶', 'chá', 'tea'],
      ['虾饺', '蝦餃', 'xiājiǎo', 'shrimp dumpling'],
      ['烧卖', '燒賣', 'shāomài', 'siu mai'],
      ['叉烧包', '叉燒包', 'chāshāobāo', 'barbecued pork bun'],
      ['谢谢', '謝謝', 'xièxie', 'thank you']
    ],
    phrases: [
      ['我要一份……', '我要一份……', 'Wǒ yào yí fèn…', 'I’d like one serving of…'],
      ['请来两份虾饺。', '請來兩份蝦餃。', 'Qǐng lái liǎng fèn xiājiǎo.', 'Two orders of shrimp dumplings, please.'],
      ['请给我一杯茶，谢谢。', '請給我一杯茶，謝謝。', 'Qǐng gěi wǒ yì bēi chá, xièxie.', 'A cup of tea, please. Thank you.']
    ],
    steps: [
      ['观察饺子、包子和竹蒸笼。想一想你熟悉的共享餐点，大家怎样分着吃？', 'Look for dumplings, buns and bamboo steamers. Think of another shared meal. How do people share the food?'],
      ['走进模拟粤式茶楼，找出虾饺、烧卖、叉烧包、肠粉和蛋挞。比较蒸、烤、炸的做法，聊聊给别人倒茶和分享点心的习惯。', 'Explore a Cantonese teahouse menu. Find shrimp dumplings, siu mai, pork buns, rice noodle rolls and egg tarts. Compare steaming, baking and frying. Discuss pouring tea for others and sharing dishes.'],
      ['练习六个词，听听 har gow、siu mai 和 char siu bao 对应的普通话说法。用“份”点点心，用“杯”点茶。', 'Practice the six words. Listen for the Mandarin equivalents of har gow, siu mai and char siu bao. Count servings with 份 and cups with 杯.'],
      ['把点心照片和菜单上的粤语菜名、普通话读音配对。指着一道菜，用普通话报出菜名。', 'Match dish photos with Cantonese menu names and Mandarin pronunciations. Point to one dish and name it in Mandarin.'],
      ['模拟茶楼点餐。用“我要一份……”点菜，请同伴再选一道。向服务员要茶，确认份数，分享点心并道谢。交换角色再试一次。', 'Role-play ordering from a menu or cart. Start with 我要一份…… and invite a partner to pick another dish. Ask for tea, confirm quantities, share the dishes and thank the server. Swap roles.'],
      ['说出一道点心的名字，介绍一种饮茶礼仪，再礼貌地点这道菜。', 'Name one dish and a tea-table custom. Finish by ordering the dish politely.']
    ],
    activity: ['为两人设计一份茶楼订单。写下或录下点两种点心、说明份数、要茶和道谢的对话。说出一种茶楼用餐习惯。', 'Plan a dim sum order for two. Write or record an exchange that includes two dishes, quantities, a request for tea and a thank-you. Describe one teahouse custom.']
  }
};
