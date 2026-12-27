import React,{useState} from 'react';
import {HugeiconsIcon} from '@hugeicons/react';
import {ArrowRight01Icon,BookOpen01Icon,Task01Icon,Folder01Icon,Message01Icon,Video01Icon,Tick02Icon} from '@hugeicons/core-free-icons';
import {Button} from '@/components/ui/button';
import {Card,CardHeader,CardTitle,CardDescription,CardContent,CardFooter} from '@/components/ui/card';
import {Badge} from '@/components/ui/badge';
import {Tabs,TabsList,TabsTrigger,TabsContent} from '@/components/ui/tabs';
import {Progress} from '@/components/ui/progress';
import {cn} from '@/lib/utils';
import {Separator} from '@/components/ui/separator';
import {Table,TableBody,TableCell,TableHead,TableHeader,TableRow,TableCaption} from '@/components/ui/table';
import {Empty,EmptyHeader,EmptyMedia,EmptyTitle,EmptyDescription,EmptyContent} from '@/components/ui/empty';

function Scene({url,index,alt,single}){if(single)return <img className="scene-artwork" src={url} alt={alt} width="1536" height="1024" decoding="async"/>;return <div className="scene-artwork" role="img" aria-label={alt} style={{backgroundImage:`url("${url}")`,backgroundSize:'202% auto',backgroundPosition:`${index%2?'100%':'0%'} ${index>1?'100%':'0%'}`,backgroundRepeat:'no-repeat'}}/>}

// The picture is the prompt. Learners can try an answer before reading the model.
function PictureTalk({week,t,zh,play}) {
 const dialog=React.useRef(null);
 const [pinyin,setPinyin]=useState(false);
 const [example,setExample]=useState(false);
 const [viewing,setViewing]=useState(false);
 const open=()=>{setPinyin(false);setExample(false);setViewing(true);dialog.current?.showModal()};
 return <>
  <button className="garden-arch picture-trigger" type="button" aria-haspopup="dialog" onClick={open}
    aria-label={t('看图说中文','Picture talk')+' · '+week.title}>
   <Scene url={week.artUrl} index={week.artIndex} alt={week.artAlt}/>
   <span className="picture-label"><HugeiconsIcon icon={Message01Icon} size={18}/>{t('看图说中文','Picture talk')}</span>
  </button>
  <dialog ref={dialog} onClose={()=>setViewing(false)} className="picture-dialog" aria-labelledby="picture-question" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
   <div className="picture-content">
    <div className="picture-header"><strong>{t('第 '+week.number+' 周','Week '+week.number)} · {week.title}</strong>
     <button type="button" className="picture-close" onClick={()=>dialog.current.close()} aria-label={t('关闭','Close')}>×</button>
    </div>
    {viewing&&<Scene url={week.artUrl} index={week.artIndex} alt={week.artAlt}/>}
    <h3 id="picture-question">{week.prompt}</h3>
    <div className="picture-actions">
     <button type="button" aria-expanded={example} aria-controls="picture-line" onClick={()=>setExample(!example)}>{example?t('收起例句','Hide example'):t('看看例句','Show example')}</button>
     <button type="button" onClick={()=>play(week.phrase)}>{t('听一听','Listen')}</button>
    </div>
    <div id="picture-line" hidden={!example}>
     <b lang="zh-Hans">{week.phrase}</b>
     {pinyin&&<p lang="zh-Latn-pinyin">{week.pinyin}</p>}
     {!zh&&<p lang="en">{week.meaning}</p>}
     <button type="button" aria-pressed={pinyin} onClick={()=>setPinyin(!pinyin)}>{pinyin?t('收起拼音','Hide pinyin'):t('看拼音','Show pinyin')}</button>
    </div>
   </div>
  </dialog>
 </>;
}

export default function Dashboard({model,onNavigate,onNext,onOpen,onFilter,onWeek,play}){
 const {locale,role,next,counts,practice,items}=model,zh=locale!=='en',t=(z,e)=>zh?z:e,teacher=role==='teacher',parent=role==='parent';
 const [tab,setTab]=useState(teacher?'submitted':parent?'all':'todo');
 const [phaseIndex,setPhaseIndex]=useState(Math.max(0,Math.min(3,Math.floor(((model.weekNumber||1)-1)/6))));
 const labelStatus=s=>s==='approved'?t('已确认','Approved'):s==='submitted'?t('待批改','To review'):s==='revision'?t('需修改','Revise'):t('待提交','To do');
 const tabs=teacher?[['submitted',t('待批改','To review')],['revision',t('需修改','Revise')],['all',t('全部','All')]]:parent?[['all',t('学习作品','Work')],['feedback',t('教师反馈','Feedback')]]:[['todo',t('待提交','To do')],['feedback',t('教师反馈','Feedback')],['all',t('全部','All')]];
 const visible=s=>items.filter(a=>(!parent||a.status!=='todo')&&(s==='all'||(s==='feedback'?['revision','approved'].includes(a.status):s==='todo'?a.status==='todo'||a.status==='revision':a.status===s)));
 const title=t('在文化探索中学中文','Learning Mandarin Through Cultural Discovery');
 const week=model.currentWeek, booking=model.booking;
 const bookedHere=booking?.week===week.number;
 const feedback=week.feedback||week.voice;
 const afterTitle=week.number===24?t('期末综合项目','Final Capstone Project'):
    week.task?(teacher?t('批改作业','Review work'):feedback?t('查看反馈','View feedback'):week.status?t('查看作品','View submission'):t('打开本周作业','Open activity')):
    teacher?t('布置本周作业','Assign work'):t('查看练习要求','See practice prompt');
 const parts=[
    {key:'warmup',label:t('课前','Before class'),
     detail:week.missed?t('还有 '+week.missed+' 个词可以再练一遍。',week.missed+' more to practise.'):week.ready?t('词语配对已完成。','Word matching complete.'):t('听一听，再配对三个词语。','Listen and match three words.'),
     action:week.missed?t('复习错词','Review words'):week.ready?t('再练一次','Practise again'):t('词语预习','Preview words')},
    {key:'live',label:t('课中','In class'),detail:bookedHere?booking.time+' · '+t(booking.slot+' 课','Class '+booking.slot):t('第 '+(week.number*2-1)+' 课学文化和词句。第 '+(week.number*2)+' 课练习对话。','Class '+(week.number*2-1)+' explores culture and language. Class '+week.number*2+' is a partner exchange.'),action:t('进入课堂','Open classroom')},
    {key:'work',label:t('课后','After class'),detail:week.number===24?t('展示你的文化主题，并回答同伴的问题。','Present your topic and answer a classmate’s question.'):
       week.task?(week.status?labelStatus(week.status):t('本周作业已发布。','The weekly activity is ready.')):t('本周尚未布置作业，可以先练习。','No assignment yet. You can try the practice prompt.'),action:afterTitle}];
 const [part,setPart]=useState(bookedHere&&booking.live?'live':(week.task&&(!week.status||feedback))||week.number===24?'work':'warmup');
 const links=[['modules',BookOpen01Icon,t('24 周课程','24-week course')],['assignments',Task01Icon,t(teacher?'作业与批改':parent?'学习作品':'我的作业',teacher?'Work & feedback':parent?'Learning work':'My activities')],['portfolio',Folder01Icon,t('作品档案','Portfolio')],['messages',Message01Icon,t('家校消息','Messages')]];
 const routeLabel=teacher?t('教学安排','Teaching steps'):parent?t('陪伴学习','Learning together'):t('学习路线','Learning journey');
 return <div className="garden-dashboard flex min-w-0 flex-col">
  <header className="dashboard-heading">
   <h1>{title}</h1>
   <p className="helper-copy">{t('第一阶段 · 24 周 · 每周 2 节 · 共 48 节直播课 · 每节 75 分钟 · 共 60 小时','Stage 1 · 24 weeks · 2 classes per week · 48 live classes · 75 minutes per class · 60 hours')}</p>
  </header>
  {booking&&<button className="class-booking" onClick={()=>onWeek(booking.week,booking.live?'live':'calendar')}>
   <HugeiconsIcon icon={Video01Icon}/><span><b>{booking.live?t('正在上课','In progress'):t('下次上课','Next class')} · {t('第 '+booking.week+' 周 · '+booking.slot+' 课','Week '+booking.week+' · Class '+booking.slot)} · {model.schedule[booking.week-1].title}</b><small>{booking.time}</small></span><HugeiconsIcon icon={ArrowRight01Icon}/>
  </button>}
  <Card variant="highlight" size="default" className="garden-hero">
   <div className="garden-layout">
    <div className="garden-task flex min-w-0 flex-col gap-3">
     <h2>{model.weekTitle}</h2>
     <Tabs value={part} onValueChange={setPart} className="week-tabs">
      <TabsList aria-label={t('本周学习步骤','Weekly learning steps')}>
        {parts.map(p=><TabsTrigger value={p.key} key={p.key}>{p.label}</TabsTrigger>)}
      </TabsList>
      {parts.map(p=><TabsContent value={p.key} key={p.key} className="lesson-stage">
        {p.key==='warmup'&&<div className="week-phrase"><b lang="zh-Hans">{week.phrase}</b>{!zh&&<span>{week.meaning}</span>}</div>}
        <p>{p.detail}</p>
        <div className="lesson-cta">
         <Button name={'dashboard-'+p.key} size="lg" onClick={()=>onWeek(week.number,p.key)}>{p.action}<HugeiconsIcon icon={ArrowRight01Icon}/></Button>
         <Button name={p.key==='live'?'dashboard-calendar':'dashboard-next'} size="lg" variant="outline" onClick={()=>onWeek(week.number,p.key==='live'?'calendar':p.key==='work'?'work-plan':'plan')}>
          {p.key==='live'?t('查看课表','View schedule'):p.key==='work'?t('复习与回放','Review & replays'):t('本周课程','Week plan')}
         </Button>
        </div>
      </TabsContent>)}
     </Tabs>
    </div>
  <CardContent className="garden-window">
     <PictureTalk key={week.number} week={week} t={t} zh={zh} play={play}/>
    </CardContent>
   </div>
  </Card>
  {next&&next.id!==week.task&&<button className="class-booking class-reminder" onClick={onNext}><HugeiconsIcon icon={Task01Icon}/><span><b>{teacher?t('待批改','Ready for review'):t('待完成','To do')} · {next.title}</b><small>{next.detail}</small></span><HugeiconsIcon icon={ArrowRight01Icon}/></button>}
  <nav className="learning-shortcuts grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label={t('学习快捷入口','Learning shortcuts')}>{links.map(([id,icon,label],i)=><Button key={id} name={`dashboard-${id}`} variant={["learning","practice","portfolio","community"][i]} size="tile" onClick={()=>onNavigate(id)}><HugeiconsIcon icon={icon} data-icon="inline-start"/><span>{label}</span><HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end"/></Button>)}</nav>
  {model.schedule?.length>0&&<section className="stage-schedule" aria-labelledby="stage-schedule-title">
   <div className="stage-schedule-heading"><div><p className="eyebrow">{t('第一阶段 · 六个月','STAGE 1 · SIX MONTHS')}</p><h2 id="stage-schedule-title">{t('按周选课','Browse by week')}</h2><p>{t('每周两节直播课，每节 75 分钟。每个阶段六周、12 节课，共 15 小时。','Two live classes each week, 75 minutes each. Each six-week phase includes 12 classes and 15 hours.')}</p></div><Button variant="outline" size="lg" onClick={()=>onNavigate('modules')}>{t('打开完整课程','Open full course')}<HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end"/></Button></div>
   <div className="stage-phase-tabs" role="tablist" aria-label={t('课程阶段','Course phases')}>{model.phases.map((phase,i)=><button type="button" role="tab" aria-selected={phaseIndex===i} tabIndex={phaseIndex===i?0:-1} onKeyDown={e=>{
    const to={ArrowRight:(i+1)%4,ArrowLeft:(i+3)%4,Home:0,End:3}[e.key];
    if(to!==undefined){e.preventDefault();setPhaseIndex(to);e.currentTarget.parentElement.children[to].focus()}
   }} aria-controls="stage-week-grid" id={`stage-phase-${i+1}`} key={phase.title} onClick={()=>setPhaseIndex(i)}><span>{String(i+1).padStart(2,'0')}</span><b>{phase.title}</b><small>{phase.range}</small></button>)}</div>
   <div className="stage-phase-summary"><div><b>{model.phases[phaseIndex].title}</b><p>{model.phases[phaseIndex].goal}</p></div><span>{t('6 周 · 12 节课 · 15 小时','6 weeks · 12 classes · 15 hours')}</span></div>
   <div className="stage-week-grid" id="stage-week-grid" role="tabpanel" aria-labelledby={`stage-phase-${phaseIndex+1}`}>{model.schedule.slice(phaseIndex*6,phaseIndex*6+6).map(week=><button type="button" key={week.number} className="stage-week-card" data-current={week.number===model.weekNumber} onClick={()=>onWeek(week.number)} aria-label={`${t('第','Week ')}${week.number} · ${week.title} · ${t('查看两节课程','View both classes')}`}>
    <span className="stage-week-art-crop"><Scene url={week.artUrl} index={week.artIndex} alt={week.artAlt}/></span><span className="stage-week-number">{t('第 '+week.number+' 周','WEEK '+week.number)}</span><strong>{week.title}</strong><span className="stage-class-labels"><small>{t('第 '+(week.number*2-1)+' 课 · A','Class '+(week.number*2-1)+' · A')} · 75 min</small><small>{t('第 '+week.number*2+' 课 · B','Class '+week.number*2+' · B')} · 75 min</small></span>{(week.ready||week.task)&&<span className="week-status">{[week.ready?t('预习完成','Preview complete'):'',week.task?labelStatus(week.status):''].filter(Boolean).join(' · ')}</span>}<span className="stage-week-open">{t('查看本周安排','View week')} <HugeiconsIcon icon={ArrowRight01Icon}/></span>
   </button>)}</div>
  </section>}
  <section aria-labelledby="garden-steps" className="garden-route">
   <h2 id="garden-steps">{routeLabel}</h2>
   <div className="learning-journey">{[
   ['modules',t(teacher?'准备课程':parent?'查看课程':'探索本周课题',teacher?'Prepare a class':parent?'Explore courses':'Explore this week'),t('听说读写与文化','Culture and conversation')],
   ['assignments',t(teacher?'查看提交':parent?'欣赏作品':'留下作品',teacher?'Review submissions':parent?'See learning work':'Make something'),t('文字、录音与项目','Writing, audio & projects')],
   ['progress',t(teacher?'跟进学习':parent?'了解进步':'看看进步',teacher?'Follow up':parent?'Follow progress':'See your progress'),t('教师反馈与学习记录','Feedback & learning records')]
  ].map(([id,label,detail],i)=><Button className="journey-step" variant="outline" name={'journey-'+id} key={id} onClick={()=>onNavigate(id)}><span className="journey-number">{i+1}</span><span className="journey-copy"><strong>{label}</strong><small>{detail}</small></span></Button>)}</div>
  </section>
  <div className={cn('grid min-w-0 items-start gap-6',!practice&&'lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]')}>
   {!practice&&<Card><CardHeader><CardTitle><h2>{teacher?t('作业与反馈','Work & feedback'):parent?t('最近的学习作品','Recent learning work'):t('我的学习任务','My learning activities')}</h2></CardTitle><CardDescription>{t('选择状态，再打开具体作业。','Choose a status, then open an activity.')}</CardDescription></CardHeader><CardContent><Tabs value={tab} onValueChange={setTab}><TabsList className="w-full" aria-label={t('作业状态','Activity status')}>{tabs.map(([id,label])=><TabsTrigger value={id} key={id}>{label}<Badge variant="secondary">{visible(id).length}</Badge></TabsTrigger>)}</TabsList>{tabs.map(([id,label])=><TabsContent value={id} key={id} className="mt-4">{visible(id).length?<Table><TableCaption className="sr-only">{label}</TableCaption><TableHeader><TableRow><TableHead>{t('作业','Activity')}</TableHead><TableHead className="w-20">{t('操作','Action')}</TableHead></TableRow></TableHeader><TableBody>{visible(id).slice(0,3).map(a=><TableRow key={a.id}><TableCell className="whitespace-normal"><div className="flex flex-col gap-2"><p className="task-title">{a.title}</p><div className="flex flex-wrap items-center gap-2"><Badge variant={a.status==='revision'?'destructive':'outline'}>{labelStatus(a.status)}</Badge><p className="helper-copy">{a.detail}</p></div></div></TableCell><TableCell><Button name={`open-task-${a.id}`} variant="ghost" onClick={()=>onOpen(a.id)} aria-label={t('打开作业：','Open activity: ')+a.title}>{t('打开','Open')}<HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end"/></Button></TableCell></TableRow>)}</TableBody></Table>:<Empty className="px-2 py-7"><EmptyHeader><EmptyMedia variant="icon"><HugeiconsIcon icon={Tick02Icon}/></EmptyMedia><EmptyTitle>{t('这个分类暂时没有作业','No activities in this category')}</EmptyTitle><EmptyDescription>{teacher?t('学生提交后，就可以在这里查看并反馈。','Submitted work will appear here for your feedback.'):parent?t('孩子提交作业后，可以在这里查看作品和建议。','Submitted work and feedback will appear here.'):t('可以看看其他任务，或继续中文练习。','Browse other activities or continue your Chinese practice.')}</EmptyDescription></EmptyHeader><EmptyContent><Button variant="outline" onClick={()=>onNavigate('assignments')}>{t('查看全部作业','View all activities')}</Button></EmptyContent></Empty>}</TabsContent>)}</Tabs></CardContent><CardFooter><Button variant="ghost" onClick={()=>onNavigate('assignments')}>{t('查看全部作业','View all activities')}<HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end"/></Button></CardFooter></Card>}
   <Card size={practice?'sm':'default'}><CardHeader><CardTitle><h2>{t('学习足迹','Learning trail')}</h2></CardTitle><CardDescription>{counts.total?t('老师已确认的作业','Teacher-approved activities')+' · '+counts.approved+' / '+counts.total:t('尚未发布作业','No assignments yet')}</CardDescription></CardHeader><CardContent className="flex flex-col gap-5"><Progress value={counts.total?counts.approved/counts.total*100:0} aria-label={t('已确认作业进度','Teacher-approved activity progress')}/><div className="milestone-grid" aria-label={t('作品里程碑','Work milestones')}>{[[1,BookOpen01Icon],[3,Task01Icon],[10,Folder01Icon]].map(([n,icon])=><div className="milestone" key={n} data-earned={counts.approved>=n}><HugeiconsIcon icon={icon} aria-hidden="true"/><strong>{n} {t('份作品',n===1?'work':'works')}</strong><small>{counts.approved>=n?t('已达成','Reached'):t('等待老师确认','Teacher approval needed')}</small></div>)}</div>{!practice&&<><Separator/><div className="flex flex-col gap-1">{[['todo',t('待提交','To do'),counts.todo],['submitted',t('待批改','To review'),counts.submitted],['revision',t('需修改','Revise'),counts.revision],['approved',t('已确认','Approved'),counts.approved]].map(([status,label,n])=><Button key={status} name={`dashboard-filter-${status}`} variant="ghost" className="justify-between" onClick={()=>onFilter(status)}>{label}<Badge variant="secondary">{n}</Badge></Button>)}</div></>}</CardContent><CardFooter className="flex-wrap justify-between gap-3"><p className="helper-copy">{t('基于此浏览器的学习记录。','Based on records in this browser.')}</p><Button variant="ghost" name="dashboard-progress" onClick={()=>onNavigate('progress')}>{t('查看进度','View progress')}<HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end"/></Button></CardFooter></Card>
  </div>
 </div>;
}
