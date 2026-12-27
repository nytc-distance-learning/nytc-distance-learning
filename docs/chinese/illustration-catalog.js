/* Each lesson has a stable picture across roles and routes. Index cells row by row. */
(()=>{'use strict';
function catalog(prefix,names){
  return Object.fromEntries(names.split(' ').map((id,i)=>[id,[prefix+'-'+'abc'[Math.floor(i/9)],i%9]]));
}
const pages=catalog('classroom','cooperation schedule manage work modules assignments portfolio progress gradebook announcements messages inbox library syllabus files settings learninglab quizzes capstone features enrichment guide teacher student parent studio');
const courses=catalog('activities','papercut shadowplay newyearart kitewind indigo tiedye inkpaint calligraphy operamask knotart lanternart clayart porcelainart festival story ai sat early exchange garden characters moon dragonboat market recycle');
const pillars=[['classroom-c',8],...Array.from({length:6},(_,i)=>['connections',i])];
const units=Array.from({length:8},(_,i)=>['practice',i+1]);
const welcome=[['activities-c',7],['activities-c',8],['connections',6],['connections',7],['connections',8],['practice',0]];
const weekScenes=Array.from({length:24},(_,i)=>['weeks-'+String(1+4*Math.floor(i/4)).padStart(2,'0'),i%4]);
// Supplemental scenes match the quantities and objects in the model exchanges.
[3,12,19,21].forEach((week,index)=>{weekScenes[week-1]=['weekly-details',index]});
// [Chinese description, English description, Chinese speaking cue, English speaking cue].
const conversations=[
  ["小龙和小兔在校门口挥手。","Dragon and Rabbit wave at the school gate.","遇见新同学，你会怎么说？","How would you greet a new classmate?"],
  ["小虎和小鼠在社团展示名牌。","Tiger and Mouse show their club name tags.","选一个角色，用名牌上的昵称介绍自己。","Choose a character. Introduce yourself with a made-up name."],
  ["小牛在看灯会上的花灯。","Ox looks up at the festival lanterns.","数一数，有几盏花灯？","Count the lanterns. How many do you see?"],
  ["小猴在书法桌前拿起毛笔。","Monkey holds a brush over the calligraphy table.","指一指小猴手里的东西。你会怎么介绍它？","Point to what Monkey is holding. What is it?"],
  ["小鼠用日历确认舞狮的日子。","Mouse checks the date of the lion dance.","你想约同学一起看舞狮。怎么问是哪一天？","Ask a friend what day the lion dance is on."],
  ["小马在社团摊位迎接小羊。","Pony welcomes Sheep at a club booth.","先打招呼，再指着桌上的一件东西提问。","Say hello, then ask about an object on the table."],
  ["小狗和家人围桌吃饭。","Puppy shares a meal with family.","他们和谁一起做什么？","Who is at the table? What are they doing?"],
  ["春节，小龙在院子里把红包送给小兔。","Dragon gives Rabbit a red envelope at New Year.","你收到了红包。先拜年，再道谢。","You just received the envelope. Offer a New Year greeting and say thanks."],
  ["小鼠和小牛在观象台看浑天仪。","Mouse and Ox examine an armillary sphere at the observatory.","选一个虚构角色，和同伴互问属相。","Make up a character and ask a partner about their character’s zodiac animal."],
  ["小兔在满月下品尝月饼。","Rabbit tastes a mooncake under the full moon.","你喜欢甜的还是咸的？问问同伴。","Sweet or savory? Ask your partner which they prefer."],
  ["小猴在台湾茶店把珍珠奶茶递给小牛。","Monkey serves Ox bubble tea in a Taiwanese shop.","轮到你点奶茶了。你想要多少冰？","Order your drink. How much ice would you like?"],
  ["小虎和小蛇在中秋夜赏月。","Tiger and Snake look at the Mid-Autumn moon.","向朋友介绍画里的节日习俗。","Tell a friend about the festival custom in this scene."],
  ["小鸡在广式茶楼给小狗和小羊上点心。","Rooster serves dim sum to Puppy and Sheep in a Cantonese teahouse.","看着蒸笼，点一份点心，再要一杯茶。","Look in the steamer. Order one dish and ask for tea."],
  ["小鼠在市场上给小猴称苹果。","Mouse weighs an apple for Monkey at the market.","问问摊主，一个苹果多少钱？","Ask the seller how much one apple costs."],
  ["小兔展示两把图案不同的折扇。","Rabbit shows two patterned folding fans.","你想看哪一把？说出颜色，让同伴找出来。","Which fan do you want to see? Use its color to help your partner find it."],
  ["小马拿着地图，小牛指向街边的书店。","Pony carries a map as Ox points toward the bookstore.","请同伴用附近的地标帮你找书店。","Ask for the bookstore. Have a partner name a nearby landmark."],
  ["小龙和小狗相约去河边看龙舟。","Dragon and Puppy meet to watch dragon boats by the river.","你们打算几点见面？一人问，一人答。","Arrange a time to meet. Ask, then switch roles."],
  ["小猪在夜市的小吃摊点餐。","Piglet orders at a night market food stall.","摊主问你还要什么。再点一杯饮料吧。","The vendor asks what else you want. Add a drink to your order."],
  ["小羊在展示一个红色的红包。","Sheep presents a red gift envelope.","这是什么？什么时候会用到它？","What is the object? When might someone use it?"],
  ["小蛇比较两张桌子上的茶和食物。","Snake compares the food and tea on two tables.","找一个共同点和一个不同点。","Find one thing the tables share and one difference."],
  ["小猴和小虎在文化节看地图。","Monkey and Tiger plan a route through a culture fair.","带朋友去两个地方。用“先”和“再”说说路线。","Plan two stops for a friend. Say what comes first and next."],
  ["小鼠在准备月饼主题的展示卡。","Mouse prepares a presentation about mooncakes.","选一个文化主题，说说你为什么选它。","Choose a cultural topic and explain why you picked it."],
  ["小猪用折扇试讲，小兔举手提问。","Piglet presents a fan and Rabbit raises a paw.","没听清楚时，怎样礼貌地请同伴重复？","How would you politely ask the presenter to repeat something?"],
  ["小龙在台上向同伴展示文化项目。","Dragon presents a cultural project to classmates.","问同伴为什么选这个主题，再分享你自己的理由。","Ask a classmate why they chose their topic, then share your own reason."]
];
function entry(pair){
 if(!pair)return null;
 const [sheet,index]=pair;
 const side=sheet.startsWith('week')?2:3;
 return {sheet,index,side,src:'illustrations/zodiac/'+sheet+'.webp',x:(index%side)*100/(side-1)+'%',y:Math.floor(index/side)*100/(side-1)+'%'};
}
function week(n){
 const art=entry(weekScenes[n-1]); if(!art)return null;
 const [zh,en,askZh,askEn]=conversations[n-1];
 return {...art,description:[zh,en],prompt:[askZh,askEn]};
}

// Apply the URL immediately to page leads and unit cards. Browsers cache each
// sheet across the cards that share it. Larger secondary galleries still load near the viewport.
const pending=new Set();
function loadArt(node){
  node.style.backgroundImage='url("'+node.dataset.storySrc+'")';
  pending.delete(node);
}
const observer='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    observer.unobserve(entry.target);
    loadArt(entry.target);
  }
},{rootMargin:'400px'}) : null;
document.addEventListener('grayson-render',()=>{
  for(const n of pending)if(!n.isConnected){observer?.unobserve(n);pending.delete(n)}
});
function apply(node,pair,key){
 const art=entry(pair);
 if(!art||node.dataset.illustration===key)return;
 node.classList.add('clear-scene');
 node.dataset.illustration=key;
 node.dataset.sceneSheet=art.sheet;
 node.dataset.sceneIndex=String(art.index);
 node.dataset.storySrc=art.src;
 node.style.setProperty('--scene-x',art.x);
 node.style.setProperty('--scene-y',art.y);
 node.removeAttribute('data-atlas');
 if(!observer||/^(page|unit)-/.test(key)||node.closest('.culture-feature'))loadArt(node);
 else {
   node.style.backgroundImage='none';
   pending.add(node);
   observer.observe(node);
 }
}
window.GraysonIllustrations={pages,courses,pillars,units,weekScenes,week,welcome,entry,apply};
})();
