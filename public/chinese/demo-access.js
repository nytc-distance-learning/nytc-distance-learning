'use strict';
// Explicit sample-only entry; does not replace code entry or provide authentication.
const graysonTestPath=/\/homepage\/test\/?$/.test(location.pathname);
const graysonDemoRole=new URLSearchParams(location.search).get('demo')||(graysonTestPath?'student':null);
const graysonDemoRoles=['student','teacher','parent'];
if(graysonDemoRoles.includes(graysonDemoRole)){
 lang='zh'; // Testing entry always starts in Chinese; language switching remains available.
 function renderDemoAccess(){document.querySelector('#open-demo-access')?.remove();if(!role)return;const bar=document.createElement('section');bar.id='open-demo-access';bar.setAttribute('aria-label',L('公开演示入口','Open demo access'));bar.style.cssText='display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:12px 22px;background:#fff4d5;color:#59451f;border-bottom:1px solid #e4d2a4;font:13px system-ui;';bar.innerHTML=`<strong>${L('公开测试 · 本机演示数据','Open testing · Browser-local demo data')}</strong><label for="demo-role-switch">${L('测试身份','Test role')}</label><select id="demo-role-switch" style="padding:8px;border:1px solid #bda77d;border-radius:6px;background:white;color:#4b3a21;min-height:44px">${[['student','学生','Student'],['teacher','老师','Teacher'],['parent','家长','Parent']].map(([id,z,en])=>`<option value="${id}" ${role===id?'selected':''}>${L(z,en)}</option>`).join('')}</select><a href="${graysonTestPath?location.pathname.replace(/test\/?$/,''):location.pathname}" style="color:#2459ad;text-decoration:underline;padding:12px 4px">${L('返回 code 登录','Return to code entry')}</a>`;const header=document.querySelector('.topbar');if(header)header.insertAdjacentElement('afterend',bar)}
 document.addEventListener('grayson-render',renderDemoAccess);
 document.addEventListener('change',e=>{if(e.target.id!=='demo-role-switch'||!graysonDemoRoles.includes(e.target.value))return;if(recording){toast(L('请先停止录音再切换身份。','Stop recording before switching roles.'));e.target.value=role;return}cleanup();role=e.target.value;sessionStorage.setItem('nytc-role',role);view='home';studioOverview=role!=='student';const url=new URL(location.href);if(!graysonTestPath){url.searchParams.set('demo',role);history.replaceState(null,'',url);}render()});
 role=graysonDemoRole;view='home';studioOverview=role!=='student';sessionStorage.setItem('nytc-role',role);render();
}
