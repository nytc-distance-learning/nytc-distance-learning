// Stage 1 pairs a cultural encounter (A) with a second, practical exchange (B).
// Text pairs are [Chinese, English]. Each model line adds traditional characters and pinyin.
const stageOneWeeks = [
  // Weeks 1–6 · Foundations
  {
    title: ['第一次见面', 'Meeting for the first time'],
    a: ['听两段校园问候，比较同学见面和学生向老师问好的说法。跟读“你好”和“老师好”。', 'Listen to two school greetings. Compare how students greet a classmate and a teacher, then echo 你好 and 老师好.'],
    b: ['模拟中文社团迎新，一人做接待员，一人扮演同学或老师。根据对方的身份问好、回应，再道别。', 'Welcome a visitor to the Mandarin club. Take turns playing the host and a student or teacher, greeting each other and saying goodbye.'],
    line: ['你好！再见！', '你好！再見！', 'Nǐ hǎo! Zàijiàn!', 'Hello! Goodbye!'],
    check: ['选一个角色，说一句合适的问候语和一句告别语。', 'Choose a role and say a greeting and a goodbye that fit the scene.']
  },
  {
    title: ['中文社团的名牌', 'Name tags at the Mandarin club'],
    a: ['读“小雨”和“阿林”两张虚构名牌，听听中文昵称的读音。用“我叫……”介绍角色。', 'Read the fictional name tags 小雨 and 阿林. Listen to how the Chinese nicknames sound and introduce a character with 我叫….'],
    b: ['和同伴各选一张名牌，互相问好、介绍角色，再用“你呢”把话题交给对方。', 'Pick a name tag each. Greet your partner, introduce your character and invite a reply with 你呢.'],
    line: ['我叫小雨。你呢？', '我叫小雨。你呢？', 'Wǒ jiào Xiǎoyǔ. Nǐ ne?', 'I’m Xiaoyu. How about you?'],
    check: ['用虚构昵称介绍自己，再邀请同伴回答。', 'Introduce yourself with a fictional nickname and invite your partner to answer.']
  },
  {
    title: ['花灯有几盏？', 'How many lanterns?'],
    a: ['从灯会图中找出一到十的汉字数字。数一数花灯，练习用“几盏”和数量回答。', 'Find Chinese numerals from one to ten in a lantern festival scene. Count lanterns and ask how many with 几盏.'],
    b: ['两人看不同的灯会摊位图，轮流询问每个摊位有几盏灯，再找出数量不同的地方。', 'Compare two versions of a festival map without showing them. Ask how many lanterns each stall has and find a difference.'],
    line: ['有几盏灯？有三盏。', '有幾盞燈？有三盞。', 'Yǒu jǐ zhǎn dēng? Yǒu sān zhǎn.', 'How many lanterns are there? Three.'],
    check: ['问一次数量，再听同伴的回答，指出相应的数字。', 'Ask for a count and point to the numeral that matches your partner’s answer.']
  },
  {
    title: ['书法桌上的物品', 'On the calligraphy table'],
    a: ['观察毛笔、墨和纸在书法中的用途。指着一件物品，练习“这是什么”和“这是……”。', 'See how a brush, ink and paper are used in calligraphy. Point to one item and practice 这是什么 and 这是….'],
    b: ['一人只描述或模仿物品的用途，另一人猜物品并用中文确认。交换角色再猜一件。', 'Mime how a tool is used. Your partner picks the matching object and checks its name in Mandarin. Switch roles for a second object.'],
    line: ['这是什么？这是毛笔。', '這是什麼？這是毛筆。', 'Zhè shì shénme? Zhè shì máobǐ.', 'What’s this? It’s a writing brush.'],
    check: ['指认两件书法用品，并用“这是……”说出其中一件。', 'Identify two calligraphy supplies and name one in a full 这是… sentence.']
  },
  {
    title: ['周几去看舞狮？', 'When is the lion dance?'],
    a: ['看社区舞狮海报，找出“周六”和“周日”。用“周几”询问活动日期，比较“周日”和“星期天”这两种说法。', 'Read a community lion dance poster. Find 周六 and 周日, ask which day with 周几 and compare 周日 with 星期天.'],
    b: ['一人拿演出日程，一人拿缺少日期的邀请卡。问清演出在周几，再复述日期确认。', 'One partner has the performance schedule and the other has an invitation missing the day. Ask for the day, then repeat it to check.'],
    line: ['周几有舞狮？周六。', '週幾有舞獅？週六。', 'Zhōu jǐ yǒu wǔshī? Zhōuliù.', 'What day is the lion dance? Saturday.'],
    check: ['问出活动日期，再说出海报上对应的星期。', 'Ask which day the event takes place and say the day shown on the poster.']
  },
  {
    title: ['文化社团迎新日', 'Culture club open house'],
    a: ['回看灯会、书法和舞狮活动卡，把问候、自我介绍和一个简单问题连起来。', 'Revisit the lantern, calligraphy and lion dance cards. Combine a greeting, a character introduction and one simple question.'],
    b: ['一人做社团成员，一人做新同学。用虚构昵称介绍自己，再问一种物品、数量或活动日期，听完回答后交换角色。', 'Role-play a club member and a visitor. Use a fictional name, ask about an object, count or event day, listen to the answer and switch roles.'],
    line: ['你好，我叫阿林。这是什么？', '你好，我叫阿林。這是什麼？', 'Nǐ hǎo, wǒ jiào Ālín. Zhè shì shénme?', 'Hi, I’m Alin. What’s this?'],
    check: ['用中文问好、用昵称介绍自己并提出一个简单问题。', 'Greet someone in Mandarin, introduce yourself with a nickname and ask one simple question.']
  },

  // Weeks 7–12 · Everyday contexts
  {
    title: ['一家人一起吃饭', 'A family meal'],
    a: ['看两幅虚构家庭的用餐图，认识“家人”“一起”和“吃饭”。比较两张桌上的食物和人们分享食物的方式。', 'Look at two fictional families at mealtime. Learn 家人, 一起 and 吃饭 as you compare the dishes and how people share them.'],
    b: ['同伴从用餐图中挑一张，回答“谁在一起吃饭”。再补充一道菜，让你猜出是哪张图。', 'Choose a meal scene in secret. Answer who is eating together, then name a dish so your partner can identify the picture.'],
    line: ['他们和家人一起吃饭。', '他們和家人一起吃飯。', 'Tāmen hé jiārén yìqǐ chīfàn.', 'They’re eating with their family.'],
    check: ['根据场景图说出谁在一起做什么。', 'Use the scene to say who is doing something together and what they are doing.']
  },
  {
    title: ['春节与团圆', 'Lunar New Year'],
    sample: 'newYear',
    a: ['对照两年的公历和农历，找出春节日期变化的原因。认识节气、团圆和红包，练习新年祝福。', 'Compare two years of Gregorian and traditional Chinese calendar dates. Explore solar terms, reunions and red envelopes, then practice a New Year greeting.'],
    b: ['模拟春节拜访，轮流当主人和客人。互送祝福，用道具红包练习道谢，再向同伴解释日期为什么会变。', 'Act out a New Year visit as host and guest. Exchange wishes, thank the host for a pretend red envelope and explain why the Gregorian date changes.'],
    line: ['新年快乐！谢谢你的红包。', '新年快樂！謝謝你的紅包。', 'Xīnnián kuàilè! Xièxie nǐ de hóngbāo.', 'Happy New Year! Thank you for the red envelope.'],
    check: ['说出春节公历日期变化的一个原因，再用中文送上一句祝福。', 'Give one reason the Gregorian date varies, then offer a New Year wish in Mandarin.']
  },
  {
    title: ['十二生肖与时间', 'The Chinese zodiac'],
    sample: 'zodiac',
    a: ['把十二种动物按顺序排列，比较生肖传说和地支计时。练习用“属”问答虚构人物的生肖。', 'Put the twelve animals in order. Compare a zodiac legend with timekeeping using the Earthly Branches, then ask about a fictional character’s sign with 属.'],
    b: ['抽一张虚构生肖卡，和同伴互问属相，再在时辰图上找到对应的动物。只用角色卡上的信息。', 'Draw imaginary zodiac cards. Ask each other about your characters’ signs and find the matching animals on a traditional time chart. Use only the cards.'],
    line: ['你属什么？我属龙。', '你屬什麼？我屬龍。', 'Nǐ shǔ shénme? Wǒ shǔ lóng.', 'What’s your zodiac sign? I’m a Dragon.'],
    check: ['用角色卡完成一次生肖问答，再举一个生肖与计时有关的例子。', 'Ask and answer about the signs on the cards, then give one example of their link to timekeeping.']
  },
  {
    title: ['中秋的味道', 'Mid-Autumn Festival flavors'],
    a: ['观察中秋赏月、分享月饼的场景。比较两种口味，练习“甜”“咸”和“我喜欢……”。', 'Explore a Mid-Autumn scene with moon viewing and shared mooncakes. Compare two fillings using 甜, 咸 and 我喜欢….'],
    b: ['用甜味和咸味月饼卡做一次试吃投票。问同伴喜欢哪一种，再为对方选一张卡。', 'Run a taste poll with sweet and savory mooncake cards. Ask which kind your partner prefers and choose a card for them.'],
    line: ['你喜欢哪种月饼？我喜欢甜的。', '你喜歡哪種月餅？我喜歡甜的。', 'Nǐ xǐhuan nǎ zhǒng yuèbǐng? Wǒ xǐhuan tián de.', 'Which kind of mooncake do you like? I like sweet ones.'],
    check: ['说出一个中秋习俗，并用中文表达一种口味偏好。', 'Name a Mid-Autumn custom and express a flavor preference in Mandarin.']
  },
  {
    title: ['一杯珍珠奶茶', 'Bubble tea'],
    sample: 'tea',
    a: ['了解珍珠奶茶如何在20世纪80年代的台湾兴起，看看木薯淀粉怎样变成珍珠。读菜单上的杯型、糖量和冰量。', 'Explore how bubble tea emerged in Taiwan in the 1980s and how tapioca pearls are made. Read the size, sugar and ice choices on a menu.'],
    b: ['轮流扮演店员和顾客。顾客点一杯饮料，店员追问糖量或冰量，再复述订单。', 'Take turns as cashier and customer. Order a drink, ask a follow-up about sugar or ice and repeat the order to confirm it.'],
    line: ['我要一杯珍珠奶茶，少冰。', '我要一杯珍珠奶茶，少冰。', 'Wǒ yào yì bēi zhēnzhū nǎichá, shǎo bīng.', 'I’d like a bubble tea with less ice.'],
    check: ['指出珍珠奶茶的发源地，说出一种原料，再用中文点一杯符合自己口味的饮料。', 'Name the drink’s place of origin and one ingredient, then order a drink in Mandarin with a choice of size, sugar or ice.']
  },
  {
    title: ['向朋友介绍一种习俗', 'Sharing a tradition'],
    a: ['从春节、中秋和家庭聚餐中选一个场景，用“……的时候”和“一起”说说图中人们的活动。', 'Choose a New Year, Mid-Autumn or family meal scene. Use …的时候 and 一起 to describe what people do together.'],
    b: ['和同伴互换场景卡，问对方喜欢哪项活动或哪种食物。听完后，说出两张卡的一个共同点。', 'Exchange scene cards and ask what activity or food your partner likes. After listening, find one thing the scenes share.'],
    line: ['中秋节的时候，我们一起赏月。', '中秋節的時候，我們一起賞月。', 'Zhōngqiū Jié de shíhou, wǒmen yìqǐ shǎngyuè.', 'At the Mid-Autumn Festival, we look at the moon together.'],
    check: ['用中文描述一个习俗或表达一种偏好，再回答同伴的一个问题。', 'Describe a tradition or express a preference in Mandarin, then answer a partner’s question.']
  },

  // Weeks 13–18 · Practical interaction
  {
    title: ['茶楼里的广式点心', 'Cantonese dim sum'],
    sample: 'dimSum',
    a: ['走进广东和香港的茶楼，了解饮茶和分享点心的习惯。把常见的粤语菜名和普通话说法配对，练习用“份”点餐。', 'Explore tea and shared plates in Cantonese teahouses in Guangdong and Hong Kong. Match Cantonese dish names to Mandarin and order by the serving with 份.'],
    b: ['用模拟菜单轮流点餐和接单。确认份数，请对方上茶，再邀请同伴一起分享点心。', 'Take turns ordering and serving from a mock menu. Confirm the number of portions, request tea and invite your partner to share.'],
    line: ['我要一份虾饺。请给我一杯茶。', '我要一份蝦餃。請給我一杯茶。', 'Wǒ yào yí fèn xiājiǎo. Qǐng gěi wǒ yì bēi chá.', 'I’d like one serving of shrimp dumplings. May I have a cup of tea?'],
    check: ['说出一种茶楼习俗，再用普通话礼貌地点一道点心并说明份数。', 'Name a teahouse custom and politely order a dish in Mandarin, including the quantity.']
  },
  {
    title: ['在市场买水果', 'Shopping at a fruit stand'],
    a: ['观察市场摊位和中文价签，找出“苹果”“橙子”和“元”。用“多少钱”问价，听数字找价签。', 'Read fruit labels and prices at a market stall. Find 苹果, 橙子 and 元, then match the prices you hear to the tags using 多少钱.'],
    b: ['顾客拿水果购物单，摊主拿价格表。问清单价，再说要买几个，最后换角色。', 'The shopper has a fruit list and the vendor has a price sheet. Ask the price per piece, say how many you want and switch roles.'],
    line: ['一个苹果多少钱？三元。', '一個蘋果多少錢？三元。', 'Yí ge píngguǒ duōshao qián? Sān yuán.', 'How much is one apple? Three yuan.'],
    check: ['选一种水果问价，听完报价后说出要买的数量。', 'Ask the price of a fruit and respond to the price with the quantity you want.']
  },
  {
    title: ['挑一把折扇', 'Choosing a folding fan'],
    a: ['看折扇上的花鸟和山水图案，比较“这把”和“那把”。用颜色或图案说清楚想看哪一把。', 'Compare flowers, birds and landscapes on folding fans. Use 这把 and 那把 with a color or design to identify a fan.'],
    b: ['摊主展示几把纸扇，顾客描述想看的那把。摊主故意指向另一把，请顾客礼貌地澄清。', 'A seller displays several paper fans. Describe one, then politely clarify your choice when the seller points to another.'],
    line: ['我想看那把蓝色的扇子。', '我想看那把藍色的扇子。', 'Wǒ xiǎng kàn nà bǎ lánsè de shànzi.', 'I’d like to see that blue fan.'],
    check: ['用两个线索说明你选哪把扇子，让同伴找出来。', 'Give two clues in Mandarin so a partner can pick out your fan.']
  },
  {
    title: ['在社区里问路', 'Finding your way around'],
    a: ['在虚构街区的双语地图上找茶楼、书店和公园。用“在哪儿”和“旁边”说出地标的位置。', 'Find a teahouse, bookstore and park on a fictional bilingual neighborhood map. Ask where a place is with 在哪儿 and locate it with 旁边.'],
    b: ['同伴的地图上少了一个地标。一个人问路，另一个人借助附近的建筑回答，再核对地图。', 'One partner’s map is missing a landmark. Ask where it is, describe its location using a nearby building and compare maps.'],
    line: ['请问，书店在哪儿？在茶楼旁边。', '請問，書店在哪兒？在茶樓旁邊。', 'Qǐngwèn, shūdiàn zài nǎr? Zài chálóu pángbiān.', 'Excuse me, where is the bookstore? Next to the teahouse.'],
    check: ['礼貌地问路，再根据同伴的回答找出正确的位置。', 'Ask for directions politely and identify the correct place from the reply.']
  },
  {
    title: ['约好看龙舟', 'Meeting for a dragon boat race'],
    a: ['阅读端午龙舟赛海报，找出比赛时间和地点。复习星期，学习“几点”和“见”。', 'Read a Dragon Boat Festival race poster for the time and place. Review days of the week and learn 几点 and 见.'],
    b: ['同伴各拿一张不同的空闲时间表，商量几点、在哪里见面。时间冲突时，提出另一个时间。', 'Compare two fictional schedules. Agree when and where to meet, offering another time if the first one conflicts.'],
    line: ['我们几点见？下午两点见。', '我們幾點見？下午兩點見。', 'Wǒmen jǐ diǎn jiàn? Xiàwǔ liǎng diǎn jiàn.', 'When should we meet? Let’s meet at two in the afternoon.'],
    check: ['确认碰面时间和地点，再复述一次双方的约定。', 'Confirm a meeting time and place, then repeat what you agreed on.']
  },
  {
    title: ['夜市点餐挑战', 'Ordering at a night market'],
    a: ['看夜市摊位菜单，找出饮料和点心的量词。练习听懂“要几份”和“还要什么”。', 'Read a night market menu and spot the measure words for drinks and snacks. Listen for questions about quantities and what else to order.'],
    b: ['顾客点餐，摊主追问数量、口味或是否还要别的。顾客回答后核对订单，再交换角色。', 'Place an order. The vendor asks about quantity, flavor or another item. Answer, check the order together and switch roles.'],
    line: ['还要什么？再来一杯茶，谢谢。', '還要什麼？再來一杯茶，謝謝。', 'Hái yào shénme? Zài lái yì bēi chá, xièxie.', 'Anything else? A cup of tea as well, please.'],
    check: ['用中文点一份食品或饮料，回答店员的一个追问并确认订单。', 'Order a food or drink in Mandarin, answer one follow-up question and confirm the order.']
  },

  // Weeks 19–24 · Integration
  {
    title: ['从一件物品讲起', 'A story behind an object'],
    a: ['回看红包、灯笼和折扇，选择一件作为展示主题。用“这是……”介绍物品，再说人们什么时候会用它。', 'Revisit red envelopes, lanterns and fans. Choose an object for a presentation, name it with 这是… and explain when people might use it.'],
    b: ['一人做讲解员，一人做参观者。讲解员介绍物品，参观者追问用途或出现的场合。', 'Play gallery guide and visitor. Introduce your object and answer a visitor’s question about when or how it is used.'],
    line: ['这是红包。过年的时候，有人送红包。', '這是紅包。過年的時候，有人送紅包。', 'Zhè shì hóngbāo. Guònián de shíhou, yǒurén sòng hóngbāo.', 'This is a red envelope. Some people give them at New Year.'],
    check: ['说出物品名称，再补一句说明它和某个场合的关系。', 'Name the object and add one sentence connecting it to an occasion.']
  },
  {
    title: ['两张餐桌的故事', 'Two tables, two traditions'],
    a: ['比较茶楼饮茶和朋友聚餐的图片，用“都”和“有的”说出相同点和不同点。描述图中所见，给不同习惯留出空间。', 'Compare a dim sum gathering with a meal among friends. Use 都 and 有的 to describe what you see while allowing for different customs.'],
    b: ['请同伴选一个熟悉或想象中的聚餐场景，问大家怎样分享食物。听后说出与茶楼场景的一处相同和一处不同。', 'Invite your partner to choose a familiar or imagined meal. Ask how people share food and compare one similarity and one difference with the teahouse scene.'],
    line: ['大家都喝茶，有的人还吃点心。', '大家都喝茶，有的人還吃點心。', 'Dàjiā dōu hē chá, yǒu de rén hái chī diǎnxin.', 'Everyone here drinks tea, and some people also have dim sum.'],
    check: ['根据两个具体场景做一次比较，并礼貌地询问同伴的看法。', 'Compare two specific scenes and politely ask for your partner’s perspective.']
  },
  {
    title: ['带朋友逛文化节', 'Guiding a festival visitor'],
    a: ['在文化节地图上选两个站点，用“先”和“再”介绍参观顺序。为每一站准备一个能用上中文的任务。', 'Choose two stops on a festival map and sequence them with 先 and 再. Plan a Mandarin exchange for each stop.'],
    b: ['向同伴推荐一条路线，听对方的喜好后调整顺序。在其中一站完成问价、问路或点餐。', 'Recommend a route and adapt it to your visitor’s preferences. At one stop, ask a price, get directions or order something.'],
    line: ['我们先看舞狮，再去喝茶。', '我們先看舞獅，再去喝茶。', 'Wǒmen xiān kàn wǔshī, zài qù hē chá.', 'Let’s watch the lion dance first and then go for tea.'],
    check: ['介绍两个站点的顺序，再完成一段与其中一站有关的对话。', 'Sequence two stops and perform a short exchange at one of them.']
  },
  {
    title: ['我的文化展示草稿', 'Planning a cultural presentation'],
    a: ['为期末综合项目选择节庆、饮食、生肖或熟悉的文化物品。挑一张图，整理一条文化背景和一句实用中文。', 'Choose a celebration, food, zodiac sign or familiar cultural object for the Final Capstone Project. Pair an image with one cultural detail and a practical Mandarin phrase.'],
    b: ['向同伴试讲，用“我选……，因为……”解释选择。请同伴指出还想知道什么，再补充一个例子。', 'Share your draft with a partner. Explain your choice using 我选…，因为…, ask what they still wonder about and add an example.'],
    line: ['我选月饼，因为我喜欢甜的。', '我選月餅，因為我喜歡甜的。', 'Wǒ xuǎn yuèbǐng, yīnwèi wǒ xǐhuan tián de.', 'I chose mooncakes because I like sweet things.'],
    check: ['准备一张展示卡，写上主题、一个文化细节和一句能在生活中使用的中文。', 'Prepare a presentation card with a topic, one cultural detail and a Mandarin phrase for everyday use.']
  },
  {
    title: ['展示彩排与同伴提问', 'Rehearsal and peer questions'],
    a: ['听一段简短的文化介绍，找出主题和生活中的例子。练习用“请再说一遍”请求对方重复问题。', 'Listen to a short cultural talk and identify its topic and everyday example. Practise asking someone to repeat a question with 请再说一遍.'],
    b: ['两人轮流展示并提问。听众说出一个听懂的细节，讲解者根据反馈改进一句话。', 'Take turns presenting and asking a question. The listener shares one detail they understood, and the speaker revises one sentence using that feedback.'],
    line: ['请再说一遍，好吗？', '請再說一遍，好嗎？', 'Qǐng zài shuō yí biàn, hǎo ma?', 'Could you say that again, please?'],
    check: ['保留一组排练问答，并指出根据同伴反馈改进的地方。', 'Save a rehearsal question and answer and identify one change you made after feedback.']
  },
  {
    title: ['期末综合项目', 'Final Capstone Project'],
    a: ['整理展示卡，用简短的中文介绍一个熟悉的主题。说明它的文化意义，再示范一句在真实场景中用得上的话。', 'Prepare a short Mandarin introduction to a familiar topic. Explain its cultural significance and demonstrate a phrase you could use in a real situation.'],
    b: ['向同伴展示，邀请对方提问并回答。听完同伴的介绍，分享一个发现和一处与日常生活的联系。', 'Present to a peer, invite a question and answer it. Listen to their presentation, then share a discovery and a connection to everyday life.'],
    line: ['你为什么选这个？因为它让我想到家人。', '你為什麼選這個？因為它讓我想到家人。', 'Nǐ wèishénme xuǎn zhège? Yīnwèi tā ràng wǒ xiǎngdào jiārén.', 'Why did you choose this? Because it reminds me of family.'],
    check: ['提交简短的文化介绍、一次同伴问答和一句生活感想。用中文说出主题和实用表达。', 'Share your short cultural presentation, a peer question and answer, and a one-sentence reflection. Use Mandarin for the topic and practical phrase.']
  }
];
