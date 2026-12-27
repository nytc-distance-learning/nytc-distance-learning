import React from 'react';
import {createRoot} from 'react-dom/client';
import Dashboard from './Dashboard.jsx';

let current=null;
class DashboardBoundary extends React.Component{state={failed:false};static getDerivedStateFromError(){return {failed:true}}componentDidCatch(){this.props.restore()}render(){return this.state.failed?null:this.props.children}}
export function mountDashboard(assetBase){
 const workspace=typeof role!=='undefined'&&role&&view==='home'?document.querySelector('.lms-workspace'):null;
 if(current?.workspace===workspace)return;
 if(current){current.root?.unmount();current.restore();current=null}
 if(!workspace)return;
 const practice=false,old=[...workspace.children].filter(n=>n.matches('.lms-heading,.lms-shortcuts,.lms-metrics,.studio-heading'));
 if(!old.length)return;const oldQueue=[...workspace.querySelectorAll('.lms-panel')].find(n=>n.querySelector('h2')?.textContent===L(role==='teacher'?'批改队列':role==='parent'?'最近的学习作品':'下一步要做什么',role==='teacher'?'Review queue':role==='parent'?'Learning work':'Your next steps'));if(oldQueue)old.push(oldQueue);
 const phaseList=workspace.querySelector('.lms-module-grid')?.closest('.lms-panel');
 if(phaseList)old.push(phaseList);
 const host=document.createElement('section');host.id='shadcn-dashboard';host.dataset.motion=document.documentElement.dataset.motion||'on';host.setAttribute('data-ui','shadcn');host.setAttribute('aria-label',L('课堂学习总览','Classroom overview'));
 const shadow=host.attachShadow({mode:'open'}),css=document.createElement('link'),container=document.createElement('section');css.rel='stylesheet';css.href=new URL('shadcn-classroom.css?v=weekflow1',assetBase).href;shadow.append(css,container);workspace.prepend(host);
 const restore=()=>{old.forEach(n=>n.style.removeProperty('display'));workspace.classList.remove('astryx-workspace','shadcn-workspace');host.remove()};
 const entry={workspace,root:null,restore};current=entry;css.onerror=restore;
 css.onload=()=>{if(current!==entry||!workspace.isConnected)return;
  const all=assignedTasks(),sub=data.submissions||{},status=a=>sub[a.id]?.status;
  const c={total:all.length,todo:all.filter(a=>!status(a)).length,submitted:all.filter(a=>status(a)==='submitted').length,revision:all.filter(a=>status(a)==='revision').length,approved:all.filter(a=>status(a)==='approved').length};
  const stage=window.GraysonStage;
  const weekly=a=>stage?.numberOf(a.id);
  const next=role==='teacher'?all.find(a=>status(a)==='submitted'):role==='student'?(all.find(a=>status(a)==='revision')||all.find(a=>weekly(a)&&!status(a))):null;
  const detail=a=>weekly(a)?stage.range(a.unit-1):L('补充作业','Additional assignment');
  const schedule=stage?stage.weeks.map((week,index)=>{
    const number=index+1,art=window.GraysonIllustrations?.week(number);
    const task=stage.assigned(number),submission=task&&sub[task.id];
    return {number,ready:window.GraysonPractice?.done(number),missed:window.GraysonPractice?.mistakes(number)?.length||0,
      task:task?.id,status:submission?.status,feedback:submission?.feedback,voice:!!submission?.teacherVoice,
      phrase:week.line[0],meaning:week.line[3],title:L(...week.title),a:L(...week.a),b:L(...week.b),artUrl:art?new URL(art.src,assetBase).href:'',artIndex:art?.index||0,
      artAlt:L('第 '+number+' 周的课程绘本插画：'+week.title[0],'Week '+number+' picture-book illustration for '+week.title[1])};
  }):[];
  const weekNumber=stage?.selected()||1,currentWeek=schedule[weekNumber-1];
  const booking=window.GraysonCalendar?.next();
  const model={role,locale:lang,counts:c,practice,booking,
    weekTitle:stage?stage.weekLabel(weekNumber)+' · '+L(...stage.current().title):'',weekNumber,currentWeek,
    phases:stage?stage.phases.map((phase,index)=>({title:L(phase[0],phase[1]),goal:L(phase[2],phase[3]),range:stage.range(index)})):[],schedule,
    items:all.map(a=>({id:a.id,title:L(a.zh,a.en),status:status(a)||'todo',detail:detail(a),feedback:sub[a.id]?.feedback||''})),
    next:next?{id:next.id,title:L(next.zh,next.en),detail:detail(next)+' · '+(next.type==='audio'?L('录音作业','Audio activity'):L('文字与作品','Written work'))}:null};
  old.forEach(n=>n.style.setProperty('display','none','important'));workspace.classList.add('astryx-workspace','shadcn-workspace');
  const navigate=id=>{if(id==='assignments'){filter='all';lmsQuery=''}go(id)},filterWork=s=>{filter=s;lmsQuery='';go('assignments')};
  const onOpen=id=>{
    const week=weekly(id);
    if(week)sessionStorage.setItem('grayson-stage1-week',String(week));
    currentId=id;go('work');
  };
  const onWeek=(number,part)=>stage.openPart(number,part);const onNext=()=>{if(next)onOpen(next.id);else go('modules')};
  const scene=window.GraysonIllustrations?.week(weekNumber)||window.GraysonIllustrations?.entry(window.GraysonIllustrations.pages[role]);const root=createRoot(container);entry.root=root;root.render(<DashboardBoundary restore={restore}><Dashboard model={model} onNavigate={navigate} onFilter={filterWork} onNext={onNext} onWeek={onWeek} onOpen={onOpen} artUrl={new URL(scene?.src||'illustrations/guide-storybook-r.webp?v=stories1',assetBase).href} artIndex={scene?.index||0}/></DashboardBoundary>);
 };
}
