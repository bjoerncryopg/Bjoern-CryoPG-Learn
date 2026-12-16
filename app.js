const state={paths:[],lang:localStorage.getItem('cryopg-lang')||'de',items:[],strings:{},done:new Set(JSON.parse(localStorage.getItem('cryopg-done')||'[]')),fav:new Set(JSON.parse(localStorage.getItem('cryopg-fav')||'[]'))};
const $=id=>document.getElementById(id);
const types=['lesson','workflow','routine','skill','profile'];
function save(){localStorage.setItem('cryopg-done',JSON.stringify([...state.done]));localStorage.setItem('cryopg-fav',JSON.stringify([...state.fav]));localStorage.setItem('cryopg-lang',state.lang)}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function load(){
  const [catalog,strings,paths]=await Promise.all([fetch('data/catalog.json').then(r=>r.json()),fetch(`locales/${state.lang}.json`).then(r=>r.json()),fetch('data/learning-paths.json').then(r=>r.json())]);
  state.paths=paths.paths;
  state.items=catalog.items;state.strings=strings;renderChrome();render();
}
function renderChrome(){
  document.documentElement.lang=state.lang;$('tagline').textContent=state.strings.tagline;$('search').placeholder=state.strings.search;
  $('lang').textContent=state.lang==='de'?'EN':'DE';$('progress-label').textContent=state.strings.progress;$('empty').textContent=state.strings.empty;
  $('type').innerHTML=`<option value="">${state.strings.all}</option>`+types.map(t=>`<option value="${t}">${state.strings[t]}</option>`).join('');
}
function filtered(){const q=$('search').value.toLowerCase(),type=$('type').value,level=$('level').value;
  return state.items.filter(i=>(!type||i.type===type)&&(!level||i.level===level)&&JSON.stringify(i).toLowerCase().includes(q));}
function renderPaths(){
  $('paths').innerHTML=state.paths.map(path=>{
    const done=path.items.filter(id=>state.done.has(id)).length;
    return `<article class="path"><h2>${esc(path.title[state.lang])}</h2><p>${done}/${path.items.length} ${state.strings.completed}</p></article>`;
  }).join('');
}
function render(){
  renderPaths();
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
function listSection(title,items,ordered=false){
  const tag=ordered?'ol':'ul';
  return `<section class="detail-section"><h3>${title}</h3><${tag}>${items.map(x=>`<li>${esc(x)}</li>`).join('')}</${tag}></section>`;
}
function openDetail(i){
  const d=$('detail');const done=state.done.has(i.id),fav=state.fav.has(i.id);const s=state.strings;
  d.innerHTML=`<span class="badge">${s[i.type]}</span><h2>${esc(i.title[state.lang])}</h2>
  <p>${esc(i.body[state.lang])}</p>
  ${listSection(s.objectives,i.objectives[state.lang])}
  ${listSection(s.steps,i.steps[state.lang],true)}
  <section class="detail-section"><h3>${s.example}</h3><p>${esc(i.example[state.lang])}</p></section>
  ${listSection(s.inputs,i.inputs[state.lang])}
  ${listSection(s.outputs,i.outputs[state.lang])}
  ${listSection(s.gates,i.gates[state.lang])}
  <section class="detail-section"><h3>${s.quiz}</h3><p>${esc(i.quiz.question[state.lang])}</p>
  ${i.quiz.options[state.lang].map((option,index)=>`<button class="quiz-option" type="button" data-answer="${index}">${esc(option)}</button>`).join('')}
  <p id="quiz-feedback" class="quiz-feedback" aria-live="polite"></p></section>
  <section class="detail-section"><h3>${s.prompt}</h3><pre>${esc(i.prompt[state.lang])}</pre></section>
  <div class="actions"><button class="primary" id="toggle-done" type="button">${done?s.reopen:s.complete}</button>
  <button id="toggle-fav" type="button">${fav?'★':'☆'} ${s.favorite}</button>
  <button id="copy-prompt" type="button">${s.copy}</button>
  <button id="close" type="button">${s.close}</button></div>`;
  if(!d.open)d.showModal();
  $('close').onclick=()=>d.close();
  document.querySelectorAll('.quiz-option').forEach(button=>button.onclick=()=>{
    $('quiz-feedback').textContent=Number(button.dataset.answer)===i.quiz.answer?s.correct:s.wrong;
  });
  $('copy-prompt').onclick=async event=>{
    try{await navigator.clipboard.writeText(i.prompt[state.lang]);event.target.textContent=s.copied;}
    catch{event.target.textContent=i.prompt[state.lang];}
  };
  $('toggle-done').onclick=()=>{done?state.done.delete(i.id):state.done.add(i.id);save();render();openDetail(i)};
  $('toggle-fav').onclick=()=>{fav?state.fav.delete(i.id):state.fav.add(i.id);save();render();openDetail(i)};
}
$('search').oninput=render;$('type').onchange=render;$('level').onchange=render;
$('lang').onclick=async()=>{state.lang=state.lang==='de'?'en':'de';save();await load()};
$('theme').onclick=()=>document.body.classList.toggle('light');
if('serviceWorker' in navigator)navigator.serviceWorker.register('service-worker.js').catch(()=>{});
load().catch(()=>{$('empty').hidden=false;$('empty').textContent='Content could not be loaded. Serve this folder over HTTP.'});
