import {t,menuLabel,termRow,menuLanguage} from './languages.js';

import icons from './icons.js';
export const $=id=>document.getElementById(id);
export function esc(text){
  return String(text??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
export function svg(name,extra=''){
  if(!name)return '';
  if(!icons[name]){console.warn('Unknown icon',name);name='CircleDot'}
  return `<svg class="icon ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`
}
export function btn(key,icon,label='',title='',cls='',disabled=false,extra=''){
  label=menuLabel(key,label);title=menuLabel(key,title);
  return `<button type="button" data-do="${esc(key)}" class="${esc(cls)}" ${disabled?'disabled':''} ${title?'title="'+esc(title)+'"':''} aria-label="${esc(label||title||key)}" ${extra}>${svg(icon)}${label?'<span>'+esc(label)+'</span>':''}</button>`;
}
export const ib=(k,i,t,on=false,disabled=false,cls='')=>btn(k,i,'',t,'bare '+cls+(on?' on':''),disabled);
export const header=(title,key='dismiss',subtitle='')=>`<header class="head"><div><h2>${esc(t(title))}</h2>${subtitle?'<p>'+esc(subtitle)+'</p>':''}</div>${ib(key,'X','Close')}</header>`;
export const row=(label,control)=>`<div class="field"><span>${esc(t(label))}</span>${control}</div>`;
export const field=(title,value,cls='',lang='')=>value?`<div class="definition ${cls}"><dt>${esc(t(title))}</dt><dd dir="auto"${lang?' lang="'+esc(lang)+'"':''}>${esc(value)}</dd></div>`:'';
export const input=(id,val='',placeholder='',limit=120)=>`<input type="text" id="${esc(id)}" maxlength="${limit}" autocomplete="off" aria-label="${esc(t(placeholder||id))}" value="${esc(val)}" placeholder="${esc(t(placeholder))}">`;
export const select=(id,options,value,label=id)=>`<select id="${esc(id)}" aria-label="${esc(t(label))}">${Object.entries(options).map(([k,text])=>`<option value="${esc(k)}" ${String(value)===k?'selected':''}>${esc((id.startsWith('pc')||['folder','folderList'].includes(id)&&k!=='General'||['language','second','menu'].includes(id)&&k)?text:t(text))}</option>`).join('')}</select>`;
export const slider=(id,label,min,max,step,value)=>`<input type="range" id="${esc(id)}" aria-label="${esc(t(label))}" min="${min}" max="${max}" step="${step}" value="${value}">`;
export const toggle=(key,label,checked)=>btn(key,'','',label,'toggle'+(checked?' on':''),false,`role="switch" aria-checked="${!!checked}"`);
export const unique=list=>[...new Set(list)];
export const nameOf=scene=>t(scene.title)+' · '+t(scene.subtitle);
export const iconRow=(key,icon,name,detail='',active=false,end='ChevronRight')=>`<button type="button" data-do="${esc(key)}" class="line${active?' active':''}">${svg(icon)}<span><b dir="auto">${esc(termRow(key)||key.startsWith('site:')?name:t(name))}</b>${detail?' <small dir="auto">'+esc(termRow(key)?detail:t(detail))+'</small>':''}</span>${svg(end)}</button>`;
export const link=(href,text,cls='')=>/^https?:\/\//i.test(href)?`<a class="source ${esc(cls)}" href="${esc(href)}" rel="noopener noreferrer">${esc(text)} ${svg('ArrowUpRight')}</a>`:esc(text);
export function mark(text,q){
  if(!q)return esc(text);
  const tokens=q.trim().split(/\s+/).filter(Boolean).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
  const pattern=new RegExp('('+tokens.join('|')+')','ig');
  return String(text).split(pattern).map((p,i)=>i%2?'<mark>'+esc(p)+'</mark>':esc(p)).join('');
}
let alertTimer;
export function say(text,duration=2600){
  $('message').textContent=t(text);$('message').hidden=false;clearTimeout(alertTimer);
  alertTimer=setTimeout(()=>$('message').hidden=true,duration);
}
export function invalid(error){
  console.error(error);
  say('Could not finish. '+(error.message||String(error)),5400);
}
export function download(data,name){
  if(window.formaSave)return window.formaSave(data,name);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(data);a.download=name;
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
// WebKit may suspend animation frames while the window is occluded.
export function nextFrame(){
  return new Promise(resolve=>{
    let frame=0;
    const timer=setTimeout(()=>{cancelAnimationFrame(frame);resolve()},170);
    frame=requestAnimationFrame(()=>{clearTimeout(timer);resolve()});
  });
}
export function jsonPref(key,fallback={}){
  try{return JSON.parse(localStorage.getItem('atlas2.'+key))??fallback}catch{return fallback}
}
export function persist(key,value){
  try{localStorage.setItem('atlas2.'+key,JSON.stringify(value));return true}catch{return false}
}
export const idFor=()=>crypto.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);
export const dateText=x=>new Date(x).toLocaleDateString(menuLanguage()==='en'?undefined:menuLanguage(),{month:'short',day:'numeric',year:'numeric'});
export const langNames={en:'English',la:'Latina',ar:'العربية',de:'Deutsch',es:'Español',fr:'Français',it:'Italiano',ja:'日本語',ko:'한국어',pt:'Português',ru:'Русский',tr:'Türkçe',zh:'中文'};
export function observeActions(root,run){
  root.addEventListener('click',e=>{
    const target=e.target.closest('[data-do]');
    if(!target||target.disabled||target.getAttribute('aria-disabled')==='true')return;
    const [verb,...parts]=target.dataset.do.split(':');
    Promise.resolve().then(()=>run(verb,parts.join(':'),e,target)).catch(invalid);
  });
}

