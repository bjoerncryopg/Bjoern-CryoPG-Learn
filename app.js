const state={lang:localStorage.getItem('cryopg-lang')||'de',items:[],strings:{},done:new Set(JSON.parse(localStorage.getItem('cryopg-done')||'[]')),fav:new Set(JSON.parse(localStorage.getItem('cryopg-fav')||'[]'))};
const $=id=>document.getElementById(id);
const types=['lesson','workflow','routine','skill','profile'];
function save(){localStorage.setItem('cryopg-done',JSON.stringify([...state.done]));localStorage.setItem('cryopg-fav',JSON.stringify([...state.fav]));localStorage.setItem('cryopg-lang',state.lang)}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function load(){
  const [catalog,strings]=await Promise.all([fetch('data/catalog.json').then(r=>r.json()),fetch(`locales/${state.lang}.json`).then(r=>r.json())]);
  state.items=catalog.items;state.strings=strings;renderChrome();render();
}
function renderChrome(){
  document.documentElement.lang=state.lang;$('tagline').textContent=state.strings.tagline;$('search').placeholder=state.strings.search;
  $('lang').textContent=state.lang==='de'?'EN':'DE';$('progress-label').textContent=state.strings.progress;$('empty').textContent=state.strings.empty;
  $('type').innerHTML=`<option value="">${state.strings.all}</option>`+types.map(t=>`<option value="${t}">${state.strings[t]}</option>`).join('');
}
function filtered(){const q=$('search').value.toLowerCase(),type=$('type').value,level=$('level').value;
  return state.items.filter(i=>(!type||i.type===type)&&(!level||i.level===level)&&JSON.stringify(i).toLowerCase().includes(q));}
function render(){
  const items=filtered();$('empty').hidden=items.length>0;
  $('grid').innerHTML=items.map(i=>`<button class="card" type="button" data-id="${i.id}">
    <span class="badge">${state.strings[i.type]}</span><h2>${esc(i.title[state.lang])}</h2>
    <p>${esc(i.summary[state.lang])}</p><div class="meta">${i.level} · ${i.minutes} ${state.strings.minutes}
    ${state.fav.has(i.id)?' · ★':''}${state.done.has(i.id)?` · <span class="done">✓ ${state.strings.completed}</span>`:''}</div></button>`).join('');
  document.querySelectorAll('.card').forEach(c=>c.onclick=()=>openDetail(state.items.find(i=>i.id===c.dataset.id)));
  const pct=state.items.length?Math.round(state.done.size/state.items.length*100):0;
  $('progress-text').textContent=`${state.done.size}/${state.items.length} ${state.strings.completed} (${pct}%)`;
  $('progress-bar').style.width=pct+'%';
}
function openDetail(i){
  const d=$('detail');const done=state.done.has(i.id),fav=state.fav.has(i.id);
  d.innerHTML=`<span class="badge">${state.strings[i.type]}</span><h2>${esc(i.title[state.lang])}</h2>
  <p>${esc(i.body[state.lang])}</p><h3>${state.strings.check}</h3><p>${esc(i.check[state.lang])}</p>
  <div class="actions"><button class="primary" id="toggle-done" type="button">${done?state.strings.reopen:state.strings.complete}</button>
  <button id="toggle-fav" type="button">${fav?'★':'☆'} ${state.strings.favorite}</button>
  <button id="close" type="button">${state.strings.close}</button></div>`;
  d.showModal();
  $('close').onclick=()=>d.close();
  $('toggle-done').onclick=()=>{done?state.done.delete(i.id):state.done.add(i.id);save();render();openDetail(i)};
  $('toggle-fav').onclick=()=>{fav?state.fav.delete(i.id):state.fav.add(i.id);save();render();openDetail(i)};
}
$('search').oninput=render;$('type').onchange=render;$('level').onchange=render;
$('lang').onclick=async()=>{state.lang=state.lang==='de'?'en':'de';save();await load()};
$('theme').onclick=()=>document.body.classList.toggle('light');
if('serviceWorker' in navigator)navigator.serviceWorker.register('service-worker.js').catch(()=>{});
load().catch(()=>{$('empty').hidden=false;$('empty').textContent='Content could not be loaded. Serve this folder over HTTP.'});
