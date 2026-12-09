import React,{useEffect,useRef,useState} from 'react';
import {HugeiconsIcon} from '@hugeicons/react';
import {ArrowRight01Icon,Cancel01Icon} from '@hugeicons/core-free-icons';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {FieldGroup,Field,FieldLabel,FieldDescription,FieldError} from '@/components/ui/field';

export default function CodeEntry({form,input,errorNode,locale,shadow}){
 const zh=locale!=='en',ref=useRef(null),[code,setCode]=useState(input.value),[error,setError]=useState(errorNode?.textContent||'');
 useEffect(()=>{const observer=new MutationObserver(()=>setError(errorNode?.textContent||''));if(errorNode)observer.observe(errorNode,{childList:true,characterData:true,subtree:true});const fill=e=>{const b=e.target.closest?.('[data-act="fillcode"]');if(!b)return;setCode(b.dataset.code||input.value);setError('');queueMicrotask(()=>ref.current?.focus())};document.addEventListener('click',fill);return()=>{observer.disconnect();document.removeEventListener('click',fill)}},[input,errorNode]);
 const change=value=>{setCode(value);input.value=value;setError('');if(errorNode)errorNode.textContent=''};
 const submit=()=>{if(!code.trim()){setError(zh?'请输入课堂代码。':'Enter your classroom code.');ref.current?.focus();return}input.value=code;form.requestSubmit()};
 return <div className="flex flex-col gap-5">
  <div className="flex flex-col gap-1"><h2>{zh?'进入中文课堂':'Join your Chinese class'}</h2><p className="helper-copy">{zh?'使用老师提供的代码，开始今天的学习。':'Use your classroom code to start learning.'}</p></div>
  <FieldGroup><Field data-invalid={!!error}><FieldLabel htmlFor="classroom-code">{zh?'课堂代码':'Classroom code'}</FieldLabel><div className="flex items-center gap-2"><Input ref={ref} id="classroom-code" name="shadcn-class-code" value={code} onChange={e=>change(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.nativeEvent.isComposing){e.preventDefault();submit()}}} placeholder={zh?'输入课堂代码':'Enter your classroom code'} maxLength={20} aria-invalid={!!error} aria-describedby={error?'classroom-code-error':'classroom-code-help'} autoComplete="off" autoCapitalize="characters" autoCorrect="off" spellCheck={false} enterKeyHint="go"/>{code&&<Button variant="ghost" size="icon" type="button" aria-label={zh?'清除课堂代码':'Clear classroom code'} onClick={()=>{change('');ref.current?.focus()}}><HugeiconsIcon icon={Cancel01Icon}/></Button>}</div>{error&&<FieldError id="classroom-code-error">{error}</FieldError>}<FieldDescription id="classroom-code-help">{zh?'学生、老师和家长使用各自的代码。':'Students, teachers and families use their own codes.'}</FieldDescription></Field></FieldGroup>
  <Button name="code-entry-submit" size="lg" type="button" onClick={submit}>{zh?'进入课堂':'Enter classroom'}<HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end"/></Button>
  <p className="helper-copy">{zh?'无需填写姓名、邮箱或电话号码。':'No name, email or phone number is required.'}</p>
 </div>;
}