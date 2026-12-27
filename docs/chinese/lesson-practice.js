'use strict';
// Three expressions per week. Sample lessons reuse their own vocabulary.
(() => {
  const decks = [
    [['你好','nǐ hǎo','hello'],['老师好','lǎoshī hǎo','hello, teacher'],['再见','zàijiàn','goodbye']],
    [['我叫','wǒ jiào','my name is'],['名牌','míngpái','name tag'],['你呢','nǐ ne','how about you?']],
    [['花灯','huādēng','festival lantern'],['几盏','jǐ zhǎn','how many lamps?'],['三盏','sān zhǎn','three lamps']],
    [['毛笔','máobǐ','writing brush'],['墨','mò','ink'],['纸','zhǐ','paper']],
    [['舞狮','wǔshī','lion dance'],['周六','zhōuliù','Saturday'],['周日','zhōurì','Sunday']],
    [['社团','shètuán','club'],['同学','tóngxué','classmate'],['这是什么','zhè shì shénme','what is this?']],
    [['家人','jiārén','family members'],['一起','yìqǐ','together'],['吃饭','chīfàn','have a meal']],
    [0,2,5], // Lunar New Year
    [0,4,5], // Zodiac
    [['月饼','yuèbǐng','mooncake'],['甜','tián','sweet'],['咸','xián','salty']],
    [0,2,3], // Bubble tea
    [['中秋节','Zhōngqiū Jié','Mid-Autumn Festival'],['赏月','shǎngyuè','admire the moon'],['习俗','xísú','custom']],
    [0,1,2], // Dim sum
    [['苹果','píngguǒ','apple'],['多少钱','duōshao qián','how much?'],['三元','sān yuán','three yuan']],
    [['扇子','shànzi','fan'],['蓝色','lánsè','blue'],['我想看','wǒ xiǎng kàn','I would like to see']],
    [['书店','shūdiàn','bookstore'],['旁边','pángbiān','next to'],['茶楼','chálóu','teahouse']],
    [['龙舟','lóngzhōu','dragon boat'],['几点','jǐ diǎn','what time?'],['下午','xiàwǔ','afternoon']],
    [['夜市','yèshì','night market'],['还要什么','hái yào shénme','anything else?'],['一杯茶','yì bēi chá','a cup of tea']],
    [['过年','guònián','celebrate the New Year'],['送','sòng','give a gift'],['红包','hóngbāo','red envelope']],
    [['大家','dàjiā','everyone'],['喝茶','hē chá','drink tea'],['有的人','yǒu de rén','some people']],
    [['先','xiān','first'],['再','zài','then'],['文化节','wénhuàjié','cultural festival']],
    [['我选','wǒ xuǎn','I choose'],['因为','yīnwèi','because'],['喜欢','xǐhuan','like']],
    [['请','qǐng','please'],['再说一遍','zài shuō yí biàn','say it again'],['好吗','hǎo ma','is that okay?']],
    [['为什么','wèishénme','why?'],['想到','xiǎngdào','think of'],['家人','jiārén','family members']]
  ];
  function deck(n) {
    const list = decks[n-1];
    if (!Number.isInteger(n) || !list) return [];
    const sample = stageOneSamples[stageOneWeeks[n-1].sample];
    return !sample ? list : list.map(i => {
      const [word,,py,en] = sample.words[i];
      return [word,py,en];
    });
  }
  function record(n) {
    const entry = data.weekPractice?.[n];
    const missed = deck(n).map(([word])=>word).filter(word =>
      Array.isArray(entry?.missed) && entry.missed.includes(word));
    return {done:entry?.done===true,missed};
  }
  const sessions = new WeakMap();
  const button = (act,label,value='',style='secondary') =>
    `<button type="button" class="btn ${style}" data-word-action="${act}" value="${value}">${label}</button>`;
  const listen = word =>
    `<button type="button" class="btn soft" data-act="speak" data-text="${esc(word)}" aria-label="${L('听发音','Listen to')} ${esc(word)}">${I('play')}${L('听发音','Listen')}</button>`;
  const launch = (missed,done) => `<div class="wp-actions">
    ${button('start',done?L('再练一次','Practice again'):L('开始配对','Match the words'),'','primary')}
    ${missed.length ? button('review',L('重练错词','Review missed words')+' ('+missed.length+')') : ''}
  </div>`;
  function cards(words,state) {
    return `<div class="wp-cards">${words.map(([word,py,en])=>`<div class="wp-card">
      <b lang="zh-Hans">${esc(word)}</b>
      <span class="s1-pinyin" lang="zh-Latn">${esc(py)}</span>
      <span lang="en">${esc(en)}</span>
      ${state.missed.includes(word)?`<small>${L('待复习','To review')}</small>`:''}
      ${listen(word)}
    </div>`).join('')}</div>${launch(state.missed,state.done)}`;
  }
  function panel(n) {
    const words=deck(n);
    if (!words.length) return '';
    const state=record(n);
    return `<section class="card pad" id="week-practice" data-practice-week="${n}" tabindex="-1" aria-labelledby="wp-title">
      <h2 id="wp-title">${L('第 '+n+' 周 · 词语热身','Week '+n+' · Word warm-up')}</h2>
      <p class="meta">${role==='student'?L('跟读三个词语，再选出它们的英文意思。进度保存在本机。','Say each word aloud, then match it to its English meaning. Progress stays on this device.'):L('可陪学生一起练习。此处试做不会更改学生记录。','Try it together. This preview leaves student progress unchanged.')}</p>
      <div class="wp-live" role="status" aria-atomic="true">${state.done?L('已完成本周配对。','This week’s matching practice is complete.'):''}</div>
      <div class="wp-body">${cards(words,state)}</div>
    </section>`;
  }
  function shuffle(values) {
    for(let i=values.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [values[i],values[j]]=[values[j],values[i]];
    }
    return values;
  }
  function persist(n,state) {
    if(role!=='student')return true;
    const previous=data.weekPractice;
    data.weekPractice={...previous,[n]:{missed:[...state.missed],done:state.done}};
    if(save())return true;
    data.weekPractice=previous;
    return false;
  }
  function question(s) {
    const [word,py]=s.words[s.order[s.index]];
    return `<div class="wp-question">
      <h3 tabindex="-1">${L('选择英文意思','Choose the English meaning')} · ${s.index+1} / ${s.order.length}</h3>
      <div class="wp-prompt"><b lang="zh-Hans">${esc(word)}</b><span class="s1-pinyin" lang="zh-Latn">${esc(py)}</span>${listen(word)}</div>
      <div class="wp-options">${shuffle([0,1,2]).map(i=>button('answer',`<span lang="en">${esc(s.words[i][2])}</span>`,i)).join('')}</div>
      <div class="wp-actions">${button('cards',L('返回词卡','Back to cards'),'','soft')}</div>
    </div>`;
  }
  document.addEventListener('click', e=>{
    const btn=e.target.closest('#week-practice [data-word-action]');
    if(!btn)return;
    const el=btn.closest('#week-practice'), n=Number(el.dataset.practiceWeek);
    const body=el.querySelector('.wp-body'),msg=el.querySelector('.wp-live');
    let state=sessions.get(el);
    if(!state){
      state={...record(n),words:deck(n)};
      sessions.set(el,state);
    }
    const act=btn.dataset.wordAction;
    const show=(html,focus)=>{
      body.innerHTML=html;
      body.querySelector(focus)?.focus({preventScroll:true});
    };
    msg.textContent='';
    if(act==='cards') {
      show(cards(state.words,state),'[data-word-action=start]');
    } else if(act==='start'||act==='review') {
      state.review=act==='review';
      state.order=shuffle([0,1,2].filter(i=>!state.review||state.missed.includes(state.words[i][0])));
      if(!state.order.length)return;
      state.index=0;
      state.retry=false;
      show(question(state),'h3');
    } else if(act==='answer') {
      const target=state.order[state.index];
      const [word,,meaning]=state.words[target];
      if(Number(btn.value)!==target) {
        state.retry=true;
        if(!state.missed.includes(word))state.missed.push(word);
        btn.disabled=true;
        btn.closest('.wp-options').querySelector('button:enabled')?.focus({preventScroll:true});
        msg.textContent=L('再试试，听听发音。','Try again. Listen for a clue.');
      } else {
        if(!state.retry)state.missed=state.missed.filter(w=>w!==word);
        const last=state.index+1===state.order.length;
        if(last&&!state.review)state.done=true;
        msg.textContent=L('答对了！','Correct! ')+word+' · '+meaning;
        if(last) {
          msg.textContent+=' '+(state.review?L('本轮复习结束。','Review finished.'):L('配对完成。','Matching complete.'));
          show(cards(state.words,state),state.missed.length?'[data-word-action=review]':'[data-word-action=start]');
        } else {
          show(`<div class="wp-actions">${button('next',L('下一个词','Next word'),'','primary')}${listen(word)}</div>`,'[data-word-action=next]');
        }
      }
      if(!persist(n,state))msg.textContent+=' '+L('进度未能保存。','Progress could not be saved.');
    } else if(act==='next') {
      state.index++;
      state.retry=false;
      show(question(state),'h3');
    }
  });
  window.GraysonPractice=Object.freeze({panel,deck,done:n=>record(n).done,mistakes:n=>record(n).missed});
})();
