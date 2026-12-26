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
 const preview=window.graysonStudentPreview?.() || new URL('?demo=student&v=courtyard1', location.href).href;
 return <div className="code-entry-content">
  <div className="entry-caption"><h2>{zh?'进入中文课堂':'Join your Chinese class'}</h2><p className="helper-copy">{zh?'使用老师提供的课堂代码。':'Use your classroom code to start learning.'}</p></div>
  <FieldGroup><Field data-invalid={!!error}><FieldLabel htmlFor="classroom-code">{zh?'课堂代码':'Classroom code'}</FieldLabel><div className="flex items-center gap-2"><Input ref={ref} id="classroom-code" name="shadcn-class-code" value={code} onChange={e=>change(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.nativeEvent.isComposing){e.preventDefault();submit()}}} placeholder={zh?'输入课堂代码':'Enter your classroom code'} maxLength={20} aria-invalid={!!error} aria-describedby={error?'classroom-code-error':'classroom-code-help'} autoComplete="off" autoCapitalize="characters" autoCorrect="off" spellCheck={false} enterKeyHint="go"/>{code&&<Button variant="ghost" size="icon" type="button" aria-label={zh?'清除课堂代码':'Clear classroom code'} onClick={()=>{change('');ref.current?.focus()}}><HugeiconsIcon icon={Cancel01Icon}/></Button>}</div>{error&&<FieldError id="classroom-code-error">{error}</FieldError>}<FieldDescription id="classroom-code-help">{zh?'学生、老师和家长各有自己的代码。':'Students, teachers and families use their own codes.'}</FieldDescription></Field></FieldGroup>
  <div className="entry-actions">
  <Button name="code-entry-submit" size="lg" type="button" onClick={submit}>{zh?'进入课堂':'Enter classroom'}<HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end"/></Button>
  <Button asChild variant="outline" size="lg">
   <a href={preview} className="student-preview" aria-describedby="preview-hint">{zh?'免代码直接进入':'Enter without a code'}<HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end"/></a>
  </Button>
  </div>
  <p id="preview-hint" className="helper-copy">{zh?'免代码进入学生体验课堂，无需填写个人信息。':'No code opens the student demo. No personal details needed.'}</p>
 </div>;
}
