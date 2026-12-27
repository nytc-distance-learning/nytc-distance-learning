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
 const title=t('在文化探索中学中文','Learning Mandarin Through Cultural Discovery');
 const primary=next?next.title:model.weekTitle;
 const button=next?(teacher?t('打开批改','Review this work'):t('继续这份作业','Continue this activity')):parent?t('查看每周课程','Explore the week'):teacher?t('准备本周课程','Plan this week'):t('进入本周课程','Explore this week');
 const links=[['modules',BookOpen01Icon,t('24 周课程','24-week course')],['assignments',Task01Icon,t(teacher?'作业与批改':parent?'学习作品':'我的作业',teacher?'Work & feedback':parent?'Learning work':'My activities')],['portfolio',Folder01Icon,t('作品档案','Portfolio')],['messages',Message01Icon,t('家校消息','Messages')]];
 const pictureLabel=teacher
  ?t('老师和学生在教室里制作剪纸和灯笼','A teacher and students making paper cutouts and lanterns in class')
  :parent?t('家长和孩子们一起欣赏绘本','Parents and students exploring a picture book together')
  :t('同学们在花园里用图卡练习问好','Classmates practicing greetings with picture cards in a garden');
 const routeLabel=teacher?t('教学安排','Teaching steps'):parent?t('陪伴学习','Learning together'):t('学习路线','Learning journey');
 return <div className="garden-dashboard flex min-w-0 flex-col">
  <header className="dashboard-heading">
   <h1>{title}</h1>
   <p className="helper-copy">{t('第一阶段 · 24 周 · 48 节直播课 · 每节 75 分钟 · 共 60 小时','Stage 1 · 24 weeks · 48 live classes · 75 minutes per class · 60 hours')}</p>
  </header>
  <Card variant="highlight" size={practice?'sm':'default'} className="garden-hero">
   <div className="garden-layout">
    <div className="garden-task flex min-w-0 flex-col gap-5">
     <CardHeader>
      <CardTitle><h2>{primary}</h2></CardTitle>
      <CardDescription>{next?next.detail:teacher?t('A 课引入文化和词句，B 课引导同伴对话。选择周次，查看活动并发布本周作业。','Introduce the theme and phrases in Class A. Guide a partner exchange in Class B, then publish a weekly activity.'):parent?t('请孩子教你一句中文，一起想想生活中什么时候能用上。','Ask your learner to teach you one phrase. Where could you use it together?'):t('A 课探索文化、学说中文，B 课和同伴一起用中文完成任务。','Discover a cultural theme in Class A. In Class B, use your new Mandarin in a conversation with a partner.')}</CardDescription>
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
   ['modules',t(teacher?'准备课程':parent?'查看课程':'探索本周课题',teacher?'Prepare a class':parent?'Explore courses':'Explore this week'),t('听说读写与文化','Culture and conversation')],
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
