// Existing-page enhancement using Astryx layout and ButtonWithEndSlot patterns.
import React from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {VStack} from '@astryxdesign/core/VStack';
import {HStack} from '@astryxdesign/core/HStack';
import {Grid} from '@astryxdesign/core/Grid';
import {Card} from '@astryxdesign/core/Card';
import {Section} from '@astryxdesign/core/Section';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {BookOpenIcon,ClipboardDocumentCheckIcon,FolderOpenIcon,ChatBubbleLeftRightIcon} from '@heroicons/react/24/outline';
import {Badge} from '@astryxdesign/core/Badge';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {themes,defaultThemeSlug} from '../astryx-themes.js';

const glyphs={book:BookOpenIcon,work:ClipboardDocumentCheckIcon,folder:FolderOpenIcon,chat:ChatBubbleLeftRightIcon};
const iconColors={book:'blue',work:'orange',folder:'green',chat:'pink'};

export default function Dashboard({model,onNavigate,onNext,onFilter,artUrl}){
 const {locale,role,next,counts,practice}=model,zh=locale!=='en',t=(z,e)=>zh?z:e;
 const teacher=role==='teacher',parent=role==='parent';
 const title=teacher?t('老师，今天从这里开始','Your teaching day starts here'):parent?t('每一步成长，都看得见','Follow every step of their learning'):t('今天，一起发现中文','A new discovery in Chinese');
 const actionTitle=next?next.title:teacher?t('准备好下一堂中文课','Make room for the next discovery'):parent?t('从作品里，看见孩子的进步','See growth through their work'):t('从一句中文开始','Start with one phrase');
 const actionLabel=next?(teacher?t('打开批改','Review this work'):t('继续这份作业','Continue this activity')):parent?t('查看作品与反馈','View work & feedback'):teacher?t('查看班级作业','View class activities'):t('开始中文练习','Start practising');
 const artIndex=teacher?13:parent?15:0,col=artIndex%4,row=Math.floor(artIndex/4);
 const statuses=[['todo',counts.todo,t('待提交','To do'),'warning'],['submitted',counts.submitted,t('待批改','To review'),'info'],['revision',counts.revision,t('需修改','Revise'),'warning'],['approved',counts.approved,t('已确认','Approved'),'success']];
 const shortcuts=[['modules','book',t('课程单元','Course units')],['assignments','work',t(teacher?'作业与批改':'我的作业',teacher?'Work & feedback':'My activities')],['portfolio','folder',t('作品档案','Portfolio')],['messages','chat',t('家校消息','Messages')]];
 return <Theme theme={themes[defaultThemeSlug]} mode="light"><VStack gap={4}>
  <Section padding={4}><VStack gap={2}><Text type="supporting" color="secondary">{t('中文探索班 · 我的课堂','CHINESE EXPLORERS · MY CLASSROOM')}</Text><Heading level={1} type="display-3" weight="bold">{title}</Heading><Text color="secondary">{t('上课、练习、反馈，把今天的一小步连起来。','Connect today’s class, practice and feedback.')}</Text></VStack></Section>
  <Card variant="yellow" padding={4}><Grid columns={{minWidth:260,max:2}} gap={4} align="center">
   <VStack gap={4}><Text type="label" color="accent">{teacher?t('教学下一步','YOUR NEXT TEACHING STEP'):parent?t('家长学习窗口','YOUR FAMILY WINDOW'):t('我的下一步','MY NEXT STEP')}</Text><Heading level={2} weight="bold">{actionTitle}</Heading><Text color="secondary">{next?next.detail:teacher?t('查看学生提交，留下具体建议；也可以提前安排课堂活动。','Review submissions, leave useful feedback and prepare your next class.'):parent?t('录音、作品和老师的建议，保留每一次认真练习。','Recordings, projects and teacher feedback tell the story of each practice.'):t('听一听、试着说，留下属于自己的中文表达。','Listen, try saying it, and make the language your own.')}</Text><HStack gap={3} wrap="wrap"><Button size="lg" variant="primary" name="dashboard-next" label={actionLabel} onClick={onNext}/><Button size="lg" label={t('在线课堂','Live classroom')} onClick={()=>onNavigate('schedule')}/></HStack></VStack>
   <svg width="100%" height="220" viewBox={`${col*384} ${row*256} 384 256`} role="img" aria-label={t('中文学习与教师反馈的原创绘本插画','Original picture-book scene of Chinese learning and teacher feedback')}><defs><clipPath id="learning-scene-clip"><rect x={col*384} y={row*256} width="384" height="256" rx="16"/></clipPath></defs><image href={artUrl} width="1536" height="1024" clipPath="url(#learning-scene-clip)"/></svg>
  </Grid></Card>
  <Grid columns={{minWidth:160,max:4}} gap={3}>{shortcuts.map(([id,kind,label])=><Button key={id} name={`dashboard-${id}`} size="lg" width="100%" icon={<Icon icon={glyphs[kind]} color={iconColors[kind]} size="lg"/>} label={label} onClick={()=>onNavigate(id)}/>)}</Grid>
  <Section padding={4}><VStack gap={3}><HStack hAlign="between" vAlign="center" wrap="wrap" gap={3}><Heading level={2}>{t('学习足迹','Learning trail')}</Heading><Button variant="ghost" label={t('查看进度 →','View progress →')} onClick={()=>onNavigate('progress')}/></HStack><ProgressBar label={t('老师已确认的作业','Teacher-approved activities')} value={counts.approved} max={Math.max(1,counts.total)} hasValueLabel formatValueLabel={()=>`${counts.approved} / ${counts.total}`}/><HStack gap={2} wrap="wrap">{statuses.map(([status,n,label,color])=><Button key={status} name={`dashboard-filter-${status}`} variant="ghost" label={label} endContent={<Badge label={n} variant={color}/>} onClick={()=>onFilter(status)}/>)}</HStack><Text type="supporting" color="secondary">{t('来自此浏览器的作业记录与教师确认。','Based on activity records and teacher confirmation in this browser.')}{practice?t(' 下方可直接继续词汇、句子和录音练习。',' Continue vocabulary, sentences and recording below.'):''}</Text></VStack></Section>
 </VStack></Theme>;
}
