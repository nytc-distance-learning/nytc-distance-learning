import React from 'react';
import {createRoot} from 'react-dom/client';
import CodeEntry from './CodeEntry.jsx';
import {mountDashboard} from './dashboard-mount.jsx';
import './styles.css';

// Isolated shadcn components preserve the surrounding classroom and its artwork.
const assetBase=new URL('.',document.currentScript?.src||document.baseURI);let current=null,queued=false;
class EntryBoundary extends React.Component{state={failed:false};static getDerivedStateFromError(){return {failed:true}}componentDidCatch(){this.props.restore()}render(){return this.state.failed?null:this.props.children}}
function mount(){const form=document.querySelector('.public-home #loginform');if(current?.form===form)return;if(current){current.root?.unmount();current=null}if(!form)return;const input=form.querySelector('#code'),fields=input?.parentElement,errorNode=form.querySelector('#loginerror'),label=form.querySelector('label'),help=document.querySelector('#codehelp');if(!input||!fields)return;
 const host=document.createElement('section');host.id='shadcn-code-entry';host.dataset.motion=document.documentElement.dataset.motion||'on';host.setAttribute('data-shadcn-entry','');host.setAttribute('aria-label',typeof lang!=='undefined'&&lang==='en'?'Classroom code entry':'课堂代码登录');const shadow=host.attachShadow({mode:'open'}),stylesheet=document.createElement('link'),container=document.createElement('section');stylesheet.rel='stylesheet';stylesheet.href=new URL('shadcn-classroom.css?v=courtyard1',assetBase).href;shadow.append(stylesheet,container);form.append(host);
 const restore=()=>{fields.style.removeProperty('display');label?.style.removeProperty('display');errorNode?.style.removeProperty('display');help?.style.removeProperty('display');label?.setAttribute('id','code-entry');host.remove();form.removeAttribute('data-shadcn-entry')};current={form,root:null};stylesheet.onerror=restore;stylesheet.onload=()=>{if(!form.isConnected||current?.form!==form)return;try{fields.style.setProperty('display','none','important');label?.style.setProperty('display','none','important');errorNode?.style.setProperty('display','none','important');help?.style.setProperty('display','none','important');label?.removeAttribute('id');host.id='code-entry';form.dataset.shadcnEntry='true';const root=createRoot(container);current.root=root;root.render(<EntryBoundary restore={restore}><CodeEntry form={form} input={input} errorNode={errorNode} shadow={shadow} locale={typeof lang==='undefined'?'zh':lang}/></EntryBoundary>)}catch{restore()}};
}
function schedule(){if(queued)return;queued=true;queueMicrotask(()=>{queued=false;mount();mountDashboard(assetBase)})}document.addEventListener('grayson-render',schedule);new MutationObserver(schedule).observe(document.getElementById('app'),{childList:true,subtree:true});schedule();

function syncMotion(){document.querySelectorAll('#shadcn-dashboard,#code-entry[data-shadcn-entry]').forEach(h=>{h.dataset.motion=document.documentElement.dataset.motion||'on'})}new MutationObserver(syncMotion).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});document.addEventListener('grayson-render',()=>queueMicrotask(syncMotion));
