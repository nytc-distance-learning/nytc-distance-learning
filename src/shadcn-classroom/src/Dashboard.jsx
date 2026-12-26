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

function Scene({url,index,alt,single}){if(single)return <img className="scene-artwork" src={url} alt={alt} width="1536" height="1024" decoding="async"/>;return <div className="scene-artwork" role="img" aria-label={alt} style={{backgroundImage:`url("${url}")`,backgroundSize:'200% 200%',backgroundPosition:`${index%2?'100%':'0%'} ${index>1?'100%':'0%'}`,backgroundRepeat:'no-repeat'}}/>}

export default function Dashboard({model,onNavigate,onNext,onOpen,onFilter,artUrl,artIndex,artSingle}){
 const {locale,role,next,counts,practice,items}=model,zh=locale!=='en',t=(z,e)=>zh?z:e,teacher=role==='teacher',parent=role==='parent';
 const [tab,setTab]=useState(teacher?'submitted':parent?'all':'todo');
 const labelStatus=s=>s==='approved'?t('已确认','Approved'):s==='submitted'?t('待批改','To review'):s==='revision'?t('需修改','Revise'):t('待提交','To do');
 const tabs=teacher?[['submitted',t('待批改','To review')],['revision',t('需修改','Revise')],['all',t('全部','All')]]:parent?[['all',t('学习作品','Work')],['feedback',t('教师反馈','Feedback')]]:[['todo',t('待提交','To do')],['feedback',t('教师反馈','Feedback')],['all',t('全部','All')]];
 const visible=s=>items.filter(a=>(!parent||a.status!=='todo')&&(s==='all'||(s==='feedback'?['revision','approved'].includes(a.status):s==='todo'?a.status==='todo'||a.status==='revision':a.status===s)));
 const title=teacher?t('老师，今天从这里开始','Your teaching day starts here'):parent?t('每一步成长，都看得见','Follow every step of learning'):t('今天，一起发现中文','A new discovery in Chinese');
 const primary=next?next.title:teacher?t('准备好下一堂中文课','Prepare your next Chinese class'):parent?t('从作品里，看见孩子的进步','See growth through their work'):t('从一句中文开始','Start with one phrase');
 const button=next?(teacher?t('打开批改','Review this work'):t('继续这份作业','Continue this activity')):parent?t('查看作品与反馈','View work & feedback'):teacher?t('查看班级作业','View class activities'):t('开始中文练习','Start practising');
 const links=[['modules',BookOpen01Icon,t('课程单元','Course units')],['assignments',Task01Icon,t(teacher?'作业与批改':parent?'学习作品':'我的作业',teacher?'Work & feedback':parent?'Learning work':'My activities')],['portfolio',Folder01Icon,t('作品档案','Portfolio')],['messages',Message01Icon,t('家校消息','Messages')]];
 const pictureLabel=teacher
  ?t('老师和孩子们一起剪窗花、做灯笼','A teacher and children making paper cutouts and lanterns')
  :parent?t('一家人共读舞龙绘本','A family reading a picture book about the dragon dance')
  :t('四个孩子在拱桥旁用图卡练习问好','Four children practising greetings with picture cards beside a garden bridge');
 const routeLabel=teacher?t('教学安排','Teaching steps'):parent?t('陪伴学习','Learning together'):t('学习路线','Learning journey');
 return <div className="garden-dashboard flex min-w-0 flex-col">
  <header className="dashboard-heading">
   <h1>{title}</h1>
   <p className="helper-copy">{t('中文探索班','Chinese Explorers')} · {teacher?t('备课、批改和跟进学习进度','Plan a class, review work and track progress'):parent?t('查看课堂作品和老师的建议','Explore classwork and teacher feedback'):t('听一听，说一说，读一读','Listen, speak and read')}</p>
  </header>
  <Card variant="highlight" size={practice?'sm':'default'} className="garden-hero">
   <div className="garden-layout">
    <div className="garden-task flex min-w-0 flex-col gap-5">
     <CardHeader>
      <CardTitle><h2>{primary}</h2></CardTitle>
      <CardDescription>{next?next.detail:teacher?t('查看学生提交，留下具体建议，也可以提前安排课堂活动。','Review submissions, leave helpful feedback or prepare a class.'):parent?t('录音、作品和老师的建议，记录每一次认真练习。','Recordings, projects and teacher feedback follow every practice.'):t('听一听、试着说，留下自己的中文表达。','Listen, try saying it, and make the language your own.')}</CardDescription>
     </CardHeader>
     <CardFooter className="flex-wrap gap-3">
      <Button name="dashboard-next" onClick={onNext} size="lg">{button}<HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end"/></Button>
      <Button variant="outline" size="lg" name="dashboard-live" onClick={()=>onNavigate('schedule')}><HugeiconsIcon icon={Video01Icon} data-icon="inline-start"/>{t('在线课堂','Live classroom')}</Button>
     </CardFooter>
    </div>
    <CardContent className="garden-window">
     <div className="garden-arch">
      <Scene url={artUrl} index={artIndex} single={artSingle} alt={pictureLabel}/>
     </div>
    </CardContent>
   </div>
  </Card>
  <nav className="learning-shortcuts grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label={t('学习快捷入口','Learning shortcuts')}>{links.map(([id,icon,label],i)=><Button key={id} name={`dashboard-${id}`} variant={["learning","practice","portfolio","community"][i]} size="tile" onClick={()=>onNavigate(id)}><HugeiconsIcon icon={icon} data-icon="inline-start"/><span>{label}</span><HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end"/></Button>)}</nav>
  <section aria-labelledby="garden-steps" className="garden-route">
   <h2 id="garden-steps">{routeLabel}</h2>
   <div className="learning-journey">{[
   ['modules',t(teacher?'准备课程':parent?'查看课程':'选一个主题',teacher?'Prepare a class':parent?'Explore courses':'Choose a theme'),t('听说读写与文化','Language & culture')],
   ['assignments',t(teacher?'查看提交':parent?'欣赏作品':'留下作品',teacher?'Review submissions':parent?'See learning work':'Make something'),t('文字、录音与项目','Writing, audio & projects')],
   ['progress',t(teacher?'跟进学习':parent?'了解进步':'看看进步',teacher?'Follow up':parent?'Follow progress':'See your progress'),t('教师反馈与学习记录','Feedback & learning records')]
  ].map(([id,label,detail],i)=><Button className="journey-step" variant="outline" name={'journey-'+id} key={id} onClick={()=>onNavigate(id)}><span className="journey-number">{i+1}</span><span className="journey-copy"><strong>{label}</strong><small>{detail}</small></span></Button>)}</div>
  </section>
  <div className={cn('grid min-w-0 items-start gap-6',!practice&&'lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]')}>
   {!practice&&<Card><CardHeader><CardTitle><h2>{teacher?t('作业与反馈','Work & feedback'):parent?t('最近的学习作品','Recent learning work'):t('我的学习任务','My learning activities')}</h2></CardTitle><CardDescription>{t('选择状态，再打开具体作业。','Choose a status, then open an activity.')}</CardDescription></CardHeader><CardContent><Tabs value={tab} onValueChange={setTab}><TabsList className="w-full" aria-label={t('作业状态','Activity status')}>{tabs.map(([id,label])=><TabsTrigger value={id} key={id}>{label}<Badge variant="secondary">{visible(id).length}</Badge></TabsTrigger>)}</TabsList>{tabs.map(([id,label])=><TabsContent value={id} key={id} className="mt-4">{visible(id).length?<Table><TableCaption className="sr-only">{label}</TableCaption><TableHeader><TableRow><TableHead>{t('作业','Activity')}</TableHead><TableHead className="w-20">{t('操作','Action')}</TableHead></TableRow></TableHeader><TableBody>{visible(id).slice(0,3).map(a=><TableRow key={a.id}><TableCell className="whitespace-normal"><div className="flex flex-col gap-2"><p className="task-title">{a.title}</p><div className="flex flex-wrap items-center gap-2"><Badge variant={a.status==='revision'?'destructive':'outline'}>{labelStatus(a.status)}</Badge><p className="helper-copy">{a.detail}</p></div></div></TableCell><TableCell><Button name={`open-task-${a.id}`} variant="ghost" onClick={()=>onOpen(a.id)} aria-label={t('打开作业：','Open activity: ')+a.title}>{t('打开','Open')}<HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end"/></Button></TableCell></TableRow>)}</TableBody></Table>:<Empty className="px-2 py-7"><EmptyHeader><EmptyMedia variant="icon"><HugeiconsIcon icon={Tick02Icon}/></EmptyMedia><EmptyTitle>{t('这个分类暂时没有作业','No activities in this category')}</EmptyTitle><EmptyDescription>{teacher?t('学生提交后，就可以在这里查看并反馈。','Submitted work will appear here for your feedback.'):parent?t('孩子提交作业后，可以在这里查看作品和建议。','Submitted work and feedback will appear here.'):t('可以看看其他任务，或继续中文练习。','Browse other activities or continue your Chinese practice.')}</EmptyDescription></EmptyHeader><EmptyContent><Button variant="outline" onClick={()=>onNavigate('assignments')}>{t('查看全部作业','View all activities')}</Button></EmptyContent></Empty>}</TabsContent>)}</Tabs></CardContent><CardFooter><Button variant="ghost" onClick={()=>onNavigate('assignments')}>{t('查看全部作业','View all activities')}<HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end"/></Button></CardFooter></Card>}
   <Card size={practice?'sm':'default'}><CardHeader><CardTitle><h2>{t('学习足迹','Learning trail')}</h2></CardTitle><CardDescription>{t('老师已确认的作业','Teacher-approved activities')} · {counts.approved} / {counts.total}</CardDescription></CardHeader><CardContent className="flex flex-col gap-5"><Progress value={counts.total?counts.approved/counts.total*100:0} aria-label={t('已确认作业进度','Teacher-approved activity progress')}/><div className="milestone-grid" aria-label={t('作品里程碑','Work milestones')}>{[[1,BookOpen01Icon],[3,Task01Icon],[10,Folder01Icon]].map(([n,icon])=><div className="milestone" key={n} data-earned={counts.approved>=n}><HugeiconsIcon icon={icon} aria-hidden="true"/><strong>{n} {t('份作品','works')}</strong><small>{counts.approved>=n?t('已达成','Reached'):t('等待老师确认','Teacher approval needed')}</small></div>)}</div>{!practice&&<><Separator/><div className="flex flex-col gap-1">{[['todo',t('待提交','To do'),counts.todo],['submitted',t('待批改','To review'),counts.submitted],['revision',t('需修改','Revise'),counts.revision],['approved',t('已确认','Approved'),counts.approved]].map(([status,label,n])=><Button key={status} name={`dashboard-filter-${status}`} variant="ghost" className="justify-between" onClick={()=>onFilter(status)}>{label}<Badge variant="secondary">{n}</Badge></Button>)}</div></>}</CardContent><CardFooter className="flex-wrap justify-between gap-3"><p className="helper-copy">{t('基于此浏览器的学习记录。','Based on records in this browser.')}</p><Button variant="ghost" name="dashboard-progress" onClick={()=>onNavigate('progress')}>{t('查看进度','View progress')}<HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end"/></Button></CardFooter></Card>
  </div>
 </div>;
}
