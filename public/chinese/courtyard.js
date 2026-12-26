/* The public lesson and the classroom share the same six course motifs.
   Keep all role, code, media, and navigation behavior in the existing app. */
(() => {
  'use strict';
  const motifs = [
    ['lion', '舞狮', 'wǔ shī', 'Lion dance', '小狮子跳起来了！', 'Xiǎo shīzi tiào qǐlai le!', 'The little lion jumped up!'],
    ['porcelain', '青花瓷', 'qīng huā cí', 'Blue and white porcelain', '白瓷瓶上有蓝色的花。', 'Bái cípíng shang yǒu lánsè de huā.', 'There are blue flowers on the white vase.'],
    ['music', '民族乐器', 'mín zú yuè qì', 'Musical instruments', '你吹竹笛，我弹琵琶。', 'Nǐ chuī zhúdí, wǒ tán pípa.', 'You play the bamboo flute and I play the pipa.'],
    ['knot', '中国结', 'zhōng guó jié', 'Chinese knot', '我们一起编中国结。', 'Wǒmen yìqǐ biān Zhōngguójié.', 'Let’s tie a Chinese knot together.'],
    ['garden', '园林', 'yuán lín', 'Garden', '过了小桥，就到亭子了。', 'Guò le xiǎoqiáo, jiù dào tíngzi le.', 'Cross the little bridge to reach the pavilion.'],
    ['flower', '剪纸', 'jiǎn zhǐ', 'Paper cutting', '把纸对折，剪一朵花。', 'Bǎ zhǐ duìzhé, jiǎn yì duǒ huā.', 'Fold the paper in half and cut out a flower.']
  ];
  const routeMotifs = {
    home:'garden', cooperation:'knot', modules:'garden', assignments:'music', quizzes:'lion',
    schedule:'garden', work:'music', portfolio:'flower', progress:'garden', gradebook:'porcelain',
    announcements:'lion', messages:'knot', inbox:'knot', library:'porcelain', syllabus:'garden',
    files:'flower', settings:'porcelain', learninglab:'music', capstone:'lion', features:'knot',
    enrichment:'music', manage:'knot', guide:'garden', studio:'music'
  };
  function phraseLesson(home) {
    const lesson = document.createElement('section');
    lesson.className = 'pattern-lesson';
    lesson.setAttribute('aria-labelledby', 'pattern-title');
    lesson.innerHTML = '<div class="pattern-lead"><h2 id="pattern-title">'+
      L('看图说中文','Chinese in pictures')+'</h2><p>'+ L('选一个图案，试着说一句。','Choose a picture and try saying the sentence.')+
      '</p></div><div class="pattern-picks" role="group" aria-labelledby="pattern-title"></div>'+
      '<div class="pattern-phrase" role="status" aria-atomic="true"></div>';
    const picks = lesson.querySelector('.pattern-picks');
    const line = lesson.querySelector('.pattern-phrase');
    function select(index) {
      const [,zh,,en,sentence,pinyin,translation] = motifs[index];
      for (const [i,b] of Array.from(picks.children).entries()) b.setAttribute('aria-pressed', String(i===index));
      line.innerHTML = '<div><b lang="zh-CN">'+sentence+'</b><span lang="zh-Latn">'+pinyin+'</span></div><span lang="en">'+translation+'</span>';
      line.setAttribute('aria-label', L(zh,en));
      if (index !== 0 || lesson.isConnected) {
        const motion = !document.hidden && !matchMedia('(prefers-reduced-motion:reduce)').matches &&
          document.documentElement.dataset.motion !== 'off' && !document.querySelector('dialog[open]');
        if (motion) line.animate?.([{opacity:.65},{opacity:1}], {duration:170,easing:'ease-out'});
      }
    }
    motifs.forEach(([name,zh,pinyin,en],i) => {
      const b = document.createElement('button');
      b.type='button';
      b.innerHTML = '<img width="84" height="84" decoding="async" src="patterns/'+name+'.svg?v=festival2" alt=""><b lang="zh-CN">'+zh+
        '</b><small lang="zh-Latn">'+pinyin+'</small>'+L('', '<small>'+en+'</small>');
      b.addEventListener('click', () => select(i));
      picks.append(b);
    });
    select(0);
    home.querySelector('.kids-hero').after(lesson);
  }
  function mount() {
    const app = document.getElementById('app');
    const home = app.querySelector('.public-home');
    const main = app.querySelector('.shell>main');
    if(main) {
      const motif = routeMotifs[view] || 'garden';
      main.dataset.courseMotif = motif;
      const side = app.querySelector('.shell>aside');
      if(side) side.dataset.courseMotif = motif;
    }
    if(!home || home.hasAttribute('data-courtyard')) return;
    home.dataset.courtyard = '';
    const links = home.querySelector('.public-links');
    const signature = app.querySelector('.topbar .partner-signature');
    if (signature) {
      const masthead = document.createElement('header');
      masthead.className = 'entry-masthead';
      links.before(masthead);
      masthead.append(signature,links);
    }
    const language = app.querySelector('.topbar .langbtn');
    if(language) links.append(language);
    const enter = links.querySelector('.public-enter');
    if(enter) enter.textContent=L('输入课堂代码','Class code');
    home.querySelector('.kids-demo summary').textContent=L('查看学生、老师和家长的体验代码','View all three demo codes');
    home.querySelector('.kids-hero-description').textContent=L('听一句，跟着说，把今天的故事讲给大家。','Listen, say it out loud, and share a story from your day.');
    const watch = document.createElement('a');
    watch.href='#class-film';
    watch.className='watch-film';
    watch.textContent=L('观看课堂短片','Watch the classroom film');
    const film = home.querySelector('.public-film');
    film.id='class-film';
    links.querySelector('a').before(watch);
    // The document base for GitHub Pages is the shared parent of all six entries.
    for(const a of home.querySelectorAll('a[href^="#"]')){
      const hash = a.getAttribute('href');
      a.href=new URL(hash, location.href).href;
      if(hash==='#code-entry') a.addEventListener('click', e=>{
        if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
        const form = home.querySelector('#loginform');
        const input = form.querySelector('[data-shadcn-entry]')?.shadowRoot?.querySelector('input') || form.querySelector('#code');
        if(!input) return;
        e.preventDefault();
        form.scrollIntoView({block:'center'});
        input.focus({preventScroll:true});
      });
    }
    const more = document.createElement('details');
    more.className='mobile-links';
    const menu=document.createElement('summary');
    menu.textContent=L('了解课程','Explore the course');
    more.append(menu);
    for(const a of links.querySelectorAll('a:not(.public-enter,.public-demo-tab)')){
      const copy=a.cloneNode(true);
      copy.addEventListener('click',()=>{more.open=false});
      more.append(copy);
    }
    links.append(more);
    phraseLesson(home);
  }
  document.addEventListener('grayson-render',mount);
  mount();
})();
