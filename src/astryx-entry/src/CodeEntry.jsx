// Adapted from the official Astryx FormLayoutShowcase block (Meta, MIT).
import React,{useEffect,useState} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {VStack} from '@astryxdesign/core/VStack';
import {FormLayout} from '@astryxdesign/core/FormLayout';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {themes,defaultThemeSlug} from '../astryx-themes.js';

export default function CodeEntry({form,input,errorNode,locale,shadow}){
 const zh=locale!=='en';const [code,setCode]=useState(input.value);const [error,setError]=useState(errorNode?.textContent||'');
 useEffect(()=>{const observer=new MutationObserver(()=>setError(errorNode?.textContent||''));if(errorNode)observer.observe(errorNode,{childList:true,characterData:true,subtree:true});const fill=e=>{const b=e.target.closest?.('[data-act="fillcode"]');if(!b)return;setCode(b.dataset.code||input.value);setError('');queueMicrotask(()=>shadow.querySelector('input')?.focus())};document.addEventListener('click',fill);return()=>{observer.disconnect();document.removeEventListener('click',fill)}},[input,errorNode,shadow]);
 const change=value=>{const next=value.slice(0,20);setCode(next);input.value=next;setError('');if(errorNode)errorNode.textContent=''};
 const submit=()=>{if(!code.trim()){setError(zh?'请输入课堂代码。':'Enter your classroom code.');shadow.querySelector('input')?.focus();return}input.value=code;form.requestSubmit()};
 return <Theme theme={themes[defaultThemeSlug]} mode="light"><VStack gap={4}>
  <Heading level={2}>{zh?'进入中文课堂':'Join your Chinese class'}</Heading>
  <FormLayout defaultOptionality="required"><TextInput label={zh?'课堂 Code':'Classroom code'} value={code} onChange={change} onEnter={submit} placeholder={zh?'输入课堂代码':'Enter your classroom code'} size="lg" isRequired hasClear autoComplete="off" autoCapitalize="characters" hasAutoCorrect={false} hasSpellCheck={false} enterKeyHint="go" htmlName="astryx-class-code" status={error?{type:'error',message:error}:undefined} statusVariant="detached"/></FormLayout>
  <Button label={zh?'进入课堂':'Enter classroom'} variant="primary" size="lg" width="100%" onClick={submit}/>
  <Text type="supporting" color="secondary" as="p">{zh?'学生、老师和家长使用各自的代码，无需填写姓名、邮箱或电话。':'Students, teachers and families use their own codes. No name, email or phone is required.'}</Text>
 </VStack></Theme>
}
