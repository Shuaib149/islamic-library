/* A progressively enhanced roadmap and reader-controlled chapter connections. */
(() => {
 'use strict';
 const D=window.SEERAH_DATA;if(!D)return;
 const $=id=>document.getElementById(id),node=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
 const preference=matchMedia('(prefers-reduced-motion: reduce)'),motion=$('seerahReduceMotion');let chosen;
 try{const saved=localStorage.getItem('muslimduas:seerah:reduce-motion');if(saved!==null)chosen=saved==='true'}catch{}
 function applyMotion(){if(!motion)return;motion.checked=chosen??preference.matches;document.body.classList.toggle('seerah-reduced-motion',motion.checked)}
 if(motion){motion.onchange=()=>{chosen=motion.checked;try{localStorage.setItem('muslimduas:seerah:reduce-motion',String(chosen))}catch{}applyMotion()};preference.addEventListener('change',applyMotion);applyMotion()}
 const reduce=()=>motion?.checked||preference.matches;
 function routePath(){
  const grid=$('seerahRoute');if(!grid||innerWidth<=700)return;
  const rect=grid.getBoundingClientRect(),points=[...grid.querySelectorAll('.seerah-stop')].map(b=>{const r=b.getBoundingClientRect();return{x:r.x-rect.x+r.width/2,y:r.y-rect.y+r.height/2}}),svg=grid.querySelector('svg');
  svg.setAttribute('viewBox',`0 0 ${rect.width} ${rect.height}`);let d=`M ${points[0].x} ${points[0].y}`;
  for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i];d+=i===5?` C ${rect.width+20} ${a.y}, ${rect.width+20} ${b.y}, ${b.x} ${b.y}`:` L ${b.x} ${b.y}`}
  svg.querySelector('path').setAttribute('d',d);
 }
 let active=1;
 function selectPart(number,scroll=false,update=true){
  const part=D.parts[number-1];if(!part||!$('seerahPart'))return;active=number;
  for(const stop of document.querySelectorAll('[data-seerah-part]'))stop.setAttribute('aria-pressed',String(Number(stop.dataset.seerahPart)===number));
  $('seerahPartTitle').textContent=part.title;$('seerahPartPeriod').textContent=part.period;$('seerahPartPurpose').textContent=part.purpose;$('seerahPartKicker').textContent='Part '+String(number).padStart(2,'0')+(number===1?' / Chapters 01–04':' / Planned');$('seerahPartCount').textContent='Exploring part '+number+' of 10';
  const area=$('seerahPartChapters');area.replaceChildren();
  if(part.available){for(const c of D.chapters){const link=node('a',null,'seerah-chapter-link'),copy=node('span');link.href=c.href;copy.append(node('strong',c.title),node('small',c.minutes+' min read · Chapter '+c.number));link.append(node('span',String(c.number).padStart(2,'0'),'seerah-ch-number'),copy,node('span','↗'));area.append(link)}}
  else{const panel=node('div',null,'seerah-planned'),back=node('a','Read Part 1 →','seerah-pill');back.href='#part-1';panel.append(node('p','This part is planned. Its chapters will be added after the Part 1 design and reading experience have been reviewed.'),back);area.append(panel)}
  $('seerahPreviousPart').disabled=number===1;$('seerahNextPart').disabled=number===10;$('seerahPartStatus').textContent=part.title+(part.available?': four chapters available.':': planned.');
  if(update)history.replaceState(null,'','#part-'+number);
  if(scroll)$('seerahPart').scrollIntoView({block:'start',behavior:reduce()?'instant':'smooth'});
 }
 if($('seerahRoute')){
  $('seerahRoute').addEventListener('click',e=>{const b=e.target.closest('[data-seerah-part]');if(b)selectPart(Number(b.dataset.seerahPart),true)});
  $('seerahPreviousPart').onclick=()=>selectPart(active-1);$('seerahNextPart').onclick=()=>selectPart(active+1);
  const route=()=>{const match=location.hash.match(/^#part-(\d+)$/);if(match)selectPart(Number(match[1]),true,false)};
  window.addEventListener('hashchange',route);if(/^#part-\d+$/.test(location.hash))route();
  addEventListener('resize',routePath);document.fonts.ready.then(routePath);routePath();
 }
 for(const feature of document.querySelectorAll('[data-seerah-stepper]')){
  const steps=[...feature.querySelectorAll('[data-seerah-step]')],next=feature.querySelector('[data-seerah-next-step]'),description=feature.querySelector('.seerah-feature-description');let current=0;
  const select=n=>{current=n;steps.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));description.textContent=steps[n].dataset.description;next.textContent=n===steps.length-1?'Start again ↺':'Next connection →';for(const label of feature.querySelectorAll('[data-map-region]')){const selected=Number(label.dataset.mapRegion)===n;label.classList.toggle('is-selected',selected);label.setAttribute('aria-pressed',String(selected))}for(const wash of feature.querySelectorAll('[data-map-wash]'))wash.classList.toggle('is-selected',Number(wash.dataset.mapWash)===n)};
  steps.forEach((b,i)=>{b.onclick=()=>select(i);b.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:-1)+steps.length)%steps.length;select(n);steps[n].focus()})});next.onclick=()=>select((current+1)%steps.length);
  for(const label of feature.querySelectorAll('[data-map-region]')){label.addEventListener('click',()=>select(Number(label.dataset.mapRegion)));label.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();select(Number(label.dataset.mapRegion))}else if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const n=(Number(label.dataset.mapRegion)+(e.key==='ArrowRight'?1:-1)+steps.length)%steps.length;select(n);feature.querySelector('[data-map-region="'+n+'"]').focus()}})}
 }
 function revealReference(){const id=decodeURIComponent(location.hash.slice(1));if(!id.startsWith('ref-'))return;const reference=$(id);if(!reference)return;const disclosure=reference.closest('details');if(disclosure)disclosure.open=true;requestAnimationFrame(()=>reference.scrollIntoView({block:'start',behavior:'instant'}))}
 document.addEventListener('click',event=>{const anchor=event.target.closest('a[href^="#ref-"]');if(!anchor)return;const target=$(anchor.hash.slice(1));if(target){const disclosure=target.closest('details');if(disclosure)disclosure.open=true;if(location.hash===anchor.hash)revealReference()}});
 addEventListener('hashchange',revealReference);revealReference();
})();
