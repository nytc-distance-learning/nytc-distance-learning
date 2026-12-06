import React from 'react';
import {createRoot} from 'react-dom/client';
import Dashboard from './Dashboard.jsx';

let current=null;
class DashboardBoundary extends React.Component{state={failed:false};static getDerivedStateFromError(){return {failed:true}}componentDidCatch(){this.props.restore()}render(){return this.state.failed?null:this.props.children}}
export function mountDashboard(assetBase){
 const workspace=typeof role!=='undefined'&&role&&view==='home'?document.querySelector('.lms-workspace,.studio'):null;
 if(current?.workspace===workspace)return;
 if(current){current.root?.unmount();current.restore();current=null}
 if(!workspace)return;
 const practice=workspace.classList.contains('studio'),old=[...workspace.children].filter(n=>n.matches('.lms-heading,.lms-shortcuts,.lms-metrics,.studio-heading'));
 if(!old.length)return;
 const host=document.createElement('section');host.id='astryx-dashboard';host.setAttribute('aria-label',L('课堂学习总览','Classroom overview'));
 const shadow=host.attachShadow({mode:'open'}),css=document.createElement('link'),container=document.createElement('section');css.rel='stylesheet';css.href=new URL('astryx-entry.css?v=dashboard2',assetBase).href;shadow.append(css,container);workspace.prepend(host);
 const restore=()=>{old.forEach(n=>n.style.removeProperty('display'));workspace.classList.remove('astryx-workspace');host.remove()};
 const entry={workspace,root:null,restore};current=entry;css.onerror=restore;
 css.onload=()=>{if(current!==entry||!workspace.isConnected)return;
  const all=tasks(),sub=data.submissions||{},status=a=>sub[a.id]?.status;
  const c={total:all.length,todo:all.filter(a=>!status(a)).length,submitted:all.filter(a=>status(a)==='submitted').length,revision:all.filter(a=>status(a)==='revision').length,approved:all.filter(a=>status(a)==='approved').length};
  const next=role==='teacher'?all.find(a=>status(a)==='submitted'):role==='student'?(all.find(a=>status(a)==='revision')||all.find(a=>!status(a))):null;
  const model={role,locale:lang,counts:c,practice,next:next?{title:L(next.zh,next.en),detail:L('单元 ','Unit ')+next.unit+' · '+(next.type==='audio'?L('录音作业','Audio activity'):L('文字与作品','Written work'))}:null};
  old.forEach(n=>n.style.setProperty('display','none','important'));workspace.classList.add('astryx-workspace');
  const navigate=id=>{if(id==='assignments'){filter='all';lmsQuery=''}go(id)},filterWork=s=>{filter=s;lmsQuery='';go('assignments')};
  const onNext=()=>{if(next){currentId=next.id;go('work')}else if(role==='parent')go('portfolio');else if(role==='teacher')go('assignments');else if(practice){const panel=workspace.querySelector('.studio-tabs');panel?.scrollIntoView({block:'start',behavior:'instant'});panel?.querySelector('button')?.focus()}else{studioOverview=false;go('home')}};
  const scene=window.GraysonIllustrations?.entry(window.GraysonIllustrations.pages[role]);const root=createRoot(container);entry.root=root;root.render(<DashboardBoundary restore={restore}><Dashboard model={model} onNavigate={navigate} onFilter={filterWork} onNext={onNext} artUrl={new URL(scene?.src||'illustrations/scene-r.webp',assetBase).href} artIndex={scene?.index||0}/></DashboardBoundary>);
 };
}