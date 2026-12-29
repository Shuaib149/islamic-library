(()=>{'use strict';
const data=window.URDU_DUAS_DATA||[],topics=window.URDU_DUA_TOPICS||[],view=window.UrduDuasView,$=id=>document.getElementById(id),norm=s=>LibrarySearch.norm(s);
$('urduTopic').replaceChildren(new Option('All topics',''),...topics.map(t=>new Option(t.english+' — '+t.title,t.id)));
$('urduReadingNotes').innerHTML=view.notes(data);
document.querySelector('#urdu .urdu-intro').textContent=view.intro(data);
const searchText=new Map(data.map(d=>[d.id,norm([d.title,d.topic,d.aliases,d.text].join(' '))]));
function render(){const tokens=norm($('urduQuery').value).trim().split(/\s+/).filter(Boolean),topic=$('urduTopic').value,matches=data.filter(d=>(!topic||d.category===topic)&&tokens.every(t=>searchText.get(d.id).includes(t)));$('urduCount').textContent=matches.length+' of '+data.length+' duas';$('urduEmpty').hidden=matches.length>0;$('urduEntries').innerHTML=view.render(matches,topics)}
function route(){let hash;try{hash=decodeURIComponent(location.hash.slice(1))}catch{return}if(!data.some(d=>d.id===hash))return;$('urduQuery').value='';$('urduTopic').value='';render();requestAnimationFrame(()=>{(document.fonts?.ready||Promise.resolve()).then(()=>{if(decodeURIComponent(location.hash.slice(1))===hash)$(hash)?.scrollIntoView({block:'start'})})})}
$('urduSearch').onsubmit=e=>{e.preventDefault();render()};$('urduQuery').oninput=render;$('urduTopic').onchange=render;$('urduReset').onclick=()=>{$('urduQuery').value='';$('urduTopic').value='';render()};
function size(value){const n=Math.min(40,Math.max(20,Number(value)||28));$('urduSize').value=n;$('urduSizeValue').value=n+' px';$('urdu').style.setProperty('--urdu-reading-size',n+'px');try{localStorage.setItem('muslimduas:urdu-size',String(n))}catch{}}
let saved;try{saved=localStorage.getItem('muslimduas:urdu-size')}catch{}size(saved||28);$('urduSize').oninput=e=>size(e.target.value);$('urduSizeReset').onclick=()=>size(28);window.addEventListener('hashchange',route);render();route();})();
