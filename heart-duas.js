(()=>{'use strict';
const D=window.HEART_DUAS_DATA,$=id=>document.getElementById(id),norm=LibrarySearch.norm;
const categories=[...D.categories].sort((a,b)=>a.title.localeCompare(b.title,'en',{sensitivity:'base'}));
const byId=new Map(D.entries.map(e=>[e.id,e]));
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
let selected='',major='';
if($('heartCollectionSummary'))$('heartCollectionSummary').textContent=D.categories.length+' feelings · '+D.entries.length+' prayers';
const searchText=new Map(D.categories.map(c=>[c.id,norm([c.title,c.aliases||'',...c.entries.map(id=>{const e=byId.get(id);return [e.arabic,e.transliteration,e.translation,e.reference].join(' ')})].join(' '))]));
function matching(){const tokens=norm($('heartQuery').value).trim().split(/\s+/).filter(Boolean);return categories.filter(c=>tokens.every(t=>searchText.get(c.id).includes(t)))}
function groupButtons(matches){
 const area=$('heartGroups');area.replaceChildren();
 for(const g of [{id:'',title:'Everything'},...D.groups]){
  const count=matches.filter(c=>!g.id||c.group===g.id).length,button=el('button',null,'heart-group');
  button.type='button';button.setAttribute('aria-pressed',String(major===g.id));button.append(el('span',g.title),el('span',String(count),'heart-group-count'));
  button.onclick=()=>{major=g.id;cards();};area.append(button);
 }
}
function cards(){
 const matches=matching(),groups=matches.filter(c=>!major||c.group===major),prayers=new Set(groups.flatMap(c=>c.entries));
 groupButtons(matches);
 $('heartCount').textContent=groups.length+(groups.length===1?' feeling':' feelings')+' · '+prayers.size+(prayers.size===1?' distinct prayer':' distinct prayers');
 $('heartFeelings').replaceChildren();
 for(const c of groups){
  const button=el('button',null,'heart-feeling');button.type='button';button.setAttribute('aria-expanded',String(selected===c.id));button.setAttribute('aria-controls','heartReading');
  const icon=el('span',({low:'♡',anxious:'◇',angry:'♧',wanting:'♡',lost:'✧',guilt:'↶',flat:'◌',peace:'☼'})[c.group],'heart-feeling-icon');icon.setAttribute('aria-hidden','true');
  const label=el('span',null,'heart-feeling-label');label.append(el('strong',c.title),el('small',c.entries.length+(c.entries.length===1?' dua':' duas')));
  const arrow=el('span','⌄','heart-feeling-arrow');arrow.setAttribute('aria-hidden','true');button.append(icon,label,arrow);
  button.onclick=()=>{const hash='#heart-'+c.id;if(location.hash===hash){render(c);scrollReading()}else location.hash=hash};$('heartFeelings').append(button);
 }
 $('heartEmpty').hidden=groups.length>0;
 if(selected&&!groups.some(c=>c.id===selected)){selected='';$('heartReading').hidden=true;$('heartCopyStatus').textContent='';history.replaceState(null,'','#heart')}
}
function render(c){
 selected=c.id;$('heartReading').hidden=false;$('heartReadingTitle').textContent=c.title;$('heartReadingCount').textContent=c.entries.length+(c.entries.length===1?' dua':' duas');
 $('heartSupport').hidden=c.id!=='suicidal';$('heartCopyStatus').textContent='';$('heartPrayers').replaceChildren();
 for(const [i,id] of c.entries.entries()){
  const e=byId.get(id),article=el('article',null,'dua-entry heart-prayer');article.id='heart-'+c.id+'-'+id;article.setAttribute('aria-label',c.title+' · Dua '+(i+1));
  const meta=el('div',null,'heart-prayer-meta'),reference=el(e.referenceUrl?'a':'span',e.reference,'heart-reference');if(e.referenceUrl)reference.href=e.referenceUrl;
  const copy=el('button','Copy','heart-copy');copy.type='button';copy.setAttribute('aria-label','Copy '+c.title+' dua '+(i+1));
  copy.onclick=async()=>{try{await navigator.clipboard.writeText([e.arabic,e.transliteration,e.translation,e.reference].join('\n\n'));$('heartCopyStatus').textContent='Dua copied.'}catch{$('heartCopyStatus').textContent='Copy is unavailable here. You can select and copy the prayer text.'}};
  meta.append(el('span',c.title+' · '+String(i+1).padStart(2,'0')),reference,copy);
  const ar=el('p',e.arabic,'dua-arabic');ar.lang='ar';ar.dir='rtl';const tr=el('details',null,'dua-transliteration');tr.append(el('summary','Transliteration'),el('p',e.transliteration));
  article.append(meta,ar,tr,el('h3','Translation'),el('p',e.translation,'dua-meaning'));
  if(e.note){const details=el('details',null,'heart-source');details.append(el('summary','Source & context'),el('p',e.note));article.append(details)}$('heartPrayers').append(article);
 }
 cards();
}
function scrollReading(target){requestAnimationFrame(()=>(target||$('heartReading')).scrollIntoView({block:'start'}))}
function route(){
 let hash;try{hash=decodeURIComponent(location.hash.slice(1))||window.LibraryRoute?.section||''}catch{return}
 if(hash!=='heart'&&!hash.startsWith('heart-'))return;
 const c=[...D.categories].sort((a,b)=>b.id.length-a.id.length).find(c=>hash==='heart-'+c.id||hash.startsWith('heart-'+c.id+'-'));
 if(c){if(major&&major!==c.group)major='';if(!matching().some(g=>g.id===c.id))$('heartQuery').value='';render(c);scrollReading(document.getElementById(hash))}
 else{selected='';$('heartReading').hidden=true;$('heartCopyStatus').textContent='';cards()}
}
$('heartSearch').onsubmit=e=>{e.preventDefault();cards()};$('heartQuery').oninput=cards;
$('heartReset').onclick=()=>{major='';$('heartQuery').value='';selected='';$('heartReading').hidden=true;history.replaceState(null,'','#heart');cards();$('heartQuery').focus({preventScroll:true})};
$('heartClose').onclick=()=>{location.hash='heart';requestAnimationFrame(()=>$('heartQuery').focus({preventScroll:true}))};
window.addEventListener('hashchange',route);cards();route();
})();
