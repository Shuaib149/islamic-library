/* A short local reading history, separate from bookmarks, notes and progress. */
(() => {
 'use strict';
 if(window.RecentlyViewed)return;
 const key='muslimduas:recently-viewed:v1',base=new URL('./',document.currentScript.src),types={books:'Book',duas:'Dua',fortress:'Fortress',quran:'Quran',dhikr:'Adkhar',stories:'Story'},limit=20;
 const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
 const readKinds=new Set(['duas.html','dua-collection.html','publication.html','fortress.html','quran.html','morning-evening.html']);
 function valid(item){if(!item||typeof item.id!=='string'||item.id.length>200||!Object.hasOwn(types,item.type)||typeof item.title!=='string'||!item.title.trim()||item.title.length>400||typeof item.detail!=='string'||item.detail.length>300||!Number.isFinite(item.viewedAt)||(item.viewedAt<=0||item.viewedAt>Date.now()+300000)||typeof item.url!=='string'||item.url.length>2000)return false;try{const u=new URL(item.url,base),file=u.pathname.slice(base.pathname.length),d=window.MUSLIMDUAS_PAGES?.find(d=>d.file===file);return u.origin===base.origin&&u.pathname.startsWith(base.pathname)&&!file.includes('/')&&(readKinds.has(d?.kind||file)||['the-cloud-that-watered-a-garden.html','the-man-and-the-thirsty-dog.html','the-prophet-and-the-sick-young-boy.html','the-thousand-dinars-across-the-sea.html','the-three-men-and-the-test-of-gratitude.html','the-three-men-trapped-in-a-cave.html'].includes(file))}catch{return false}}
 let memory={version:1,paused:false,items:[]},unavailable=false,volatile=false;
 function read(){if(volatile)return memory;try{const raw=JSON.parse(localStorage.getItem(key));const seen=new Set(),items=(Array.isArray(raw?.items)?raw.items:[]).filter(valid).sort((a,b)=>b.viewedAt-a.viewedAt).filter(i=>{if(seen.has(i.id))return false;seen.add(i.id);return true}).slice(0,limit);memory={version:1,paused:raw?.paused===true,items};return memory}catch{unavailable=true;return memory}}

 let panel,list,status,pause,more,clear,showAll=false;
 function write(state){memory=state;try{localStorage.setItem(key,JSON.stringify(state));unavailable=false;volatile=false}catch{unavailable=true;volatile=true}render();window.dispatchEvent(new Event('muslimduas:recently-viewed-changed'))}
 function remember(item){if(document.hidden||!valid(item))return;const state=read();if(state.paused)return;write({...state,items:[item,...state.items.filter(i=>i.id!==item.id)].slice(0,limit)})}
 function remove(id){const s=read();write({...s,items:s.items.filter(i=>i.id!==id)})}
 function clearHistory(){write({...read(),items:[]})}
 function pauseHistory(value){write({...read(),paused:value===true})}
 function url(hash){const u=new URL(window.LibraryRoute?LibraryRoute.canonical(location.href):location.href);for(const name of [...u.searchParams.keys()])if(!['plan','occasion'].includes(name))u.searchParams.delete(name);if(hash!==undefined)u.hash=hash;return './'+u.pathname.slice(base.pathname.length)+u.search+u.hash}
 const kind=()=>window.LibraryRoute?.kind||location.pathname.split('/').pop();
 function visibleEntry(){const candidates=[...document.querySelectorAll('main article.dua-entry,main article.urdu-entry,main article.fortress-entry')].filter(e=>e.id&&e.getClientRects().length&&!e.closest('[hidden],details:not([open])'));const header=document.querySelector('header')?.getBoundingClientRect().bottom||0,probe=Math.min(innerHeight-80,Math.max(0,header)+Math.max(80,(innerHeight-Math.max(0,header))*.3));return candidates.find(e=>{const r=e.getBoundingClientRect();return r.top<=probe&&r.bottom>probe})}
 function current(useViewport=false){
  const file=kind(),params=window.LibraryRoute?.params||new URLSearchParams(location.search),now=Date.now();
  if(file==='publication.html'){const id=params.get('book'),book=window.PUBLICATIONS_DATA?.find(b=>b.id===id),page=Number(document.getElementById('publicationPage')?.value);if(!book||!Number.isInteger(page)||page<1||page>book.pages||!document.getElementById('publicationPageImage')?.naturalWidth)return null;return {id:'book:'+id,type:'books',title:book.title,detail:'Page '+page+' of '+book.pages,url:url('page-'+page),viewedAt:now}}
  if(file==='quran.html'){const page=Number(document.getElementById('quranPage')?.value);if(!page)return null;const m=location.hash.match(/^#verse-(\d+)-(\d+)$/),surah=m&&window.QURAN_DATA?.surahs[+m[1]-1];return {id:'quran',type:'quran',title:surah?'Quran · '+surah.name+' '+m[1]+':'+m[2]:'Quran',detail:'Reading page '+page,url:url(m?'verse-'+m[1]+'-'+m[2]:'page-'+page),viewedAt:now}}
  if(file==='morning-evening.html'){const title=document.getElementById('adhkarTitle')?.textContent.trim(),heading=document.getElementById('adhkarHeading')?.textContent.trim();if(!title||document.getElementById('adhkarReading')?.hidden)return null;return {id:'dhikr:'+(params.get('occasion')||'morning'),type:'dhikr',title:heading||'Adkhar',detail:title,url:url(),viewedAt:now}}
  if(document.body.classList.contains('story-detail-page'))return {id:'story:'+location.pathname,type:'stories',title:document.querySelector('main h1')?.textContent.trim()||'Story',detail:'Read & reflect',url:url(''),viewedAt:now};
  if(!['duas.html','dua-collection.html','fortress.html'].includes(file))return null;
  if(file==='duas.html'&&!window.LibraryRoute?.section&&!location.hash)return null;
  let target;try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{}
  if(useViewport)target=visibleEntry()||target;
  if(target&&!target.getClientRects().length)target=null;
  const title=target?.querySelector('h2,h3')?.textContent.trim()||target?.getAttribute('aria-label')||document.getElementById('heartReadingTitle')?.closest('[hidden]')===null&&document.getElementById('heartReadingTitle')?.textContent.trim();
  const heading=document.getElementById('collectionTitle')?.textContent.trim()||(file==='fortress.html'?'Fortress of the Muslim':document.querySelector('main h1')?.textContent.trim()||'Duas');
  const section=window.LibraryRoute?.section||params.get('collection')||location.pathname.split('/').pop();
  const entry=target?.closest('article.dua-entry,article.fortress-entry,article.urdu-entry')||target,entryId=entry?.id||'',primary=typeof title==='string'&&title?title:heading;return {id:(file==='fortress.html'?'fortress':'duas:'+section)+':'+(entryId||'overview'),type:file==='fortress.html'?'fortress':'duas',title:primary.slice(0,400),detail:(typeof title==='string'?heading:'Read the collection').slice(0,300),url:url(entryId||undefined),viewedAt:now};
 }
 let last='',timer,viewport=false;
 function track(){const item=current(viewport);if(!item)return;const signature=item.id+'|'+item.url+'|'+item.detail;if(signature===last)return;last=signature;remember(item)}
 function schedule(fromScroll=false){viewport=fromScroll;clearTimeout(timer);timer=setTimeout(track,fromScroll?700:350)}
 function render(){if(!panel)return;const s=read();list.replaceChildren();const items=s.items.slice(0,showAll?limit:6);for(const item of items){const li=node('li'),text=node('div',undefined,'recent-reading'),link=node('a',item.title),detail=node('small',item.detail),meta=node('small'),date=node('time',new Date(item.viewedAt).toLocaleDateString(undefined,{month:'short',day:'numeric'})),removeButton=node('button','×');link.href=item.url;date.dateTime=new Date(item.viewedAt).toISOString();meta.append(types[item.type]+' · ',date);text.append(meta,link,detail);removeButton.type='button';removeButton.title='Remove from recently viewed';removeButton.setAttribute('aria-label','Remove '+item.title+' from recently viewed');removeButton.onclick=()=>remove(item.id);li.append(text,removeButton);list.append(li)}pause.textContent=s.paused?'Resume recording':'Pause recording';pause.setAttribute('aria-pressed',String(s.paused));more.hidden=s.items.length<=6;more.textContent=showAll?'Show fewer':'Show all '+s.items.length;clear.disabled=!s.items.length;status.textContent=unavailable?'Your browser cannot save recently viewed items.':s.paused?'Recording is paused. Your existing list is kept.':s.items.length?'Up to 20 readings, saved only on this browser. Clearing history keeps bookmarks, notes and reading progress.':'No recent reading yet. Open a book, dua, Quran passage, Adkhar session or story to begin.';}
 function init(){
  if(document.body.classList.contains('landing-home')||kind()==='bookmarks.html'){
   panel=node('section',undefined,'recently-viewed');panel.id='recentlyViewed';panel.setAttribute('aria-labelledby','recentlyViewedTitle');const heading=node('h2','Recently viewed');heading.id='recentlyViewedTitle';list=node('ul',undefined,'recently-viewed-list');status=node('p',undefined,'feature-help');status.setAttribute('role','status');status.setAttribute('aria-live','polite');const actions=node('div',undefined,'recent-controls');pause=node('button','Pause recording');more=node('button','Show more');clear=node('button','Clear recent history');pause.type=more.type=clear.type='button';pause.onclick=()=>pauseHistory(!read().paused);more.onclick=()=>{showAll=!showAll;render()};clear.onclick=clearHistory;actions.append(more,pause,clear);panel.append(heading,list,actions,status);const anchor=document.getElementById('homeBackup')||document.querySelector('#bookmarksContent>.reading-preferences')||document.getElementById('bookmarkGroups');anchor?.before(panel);render();if(location.hash==='#recentlyViewed')requestAnimationFrame(()=>panel.scrollIntoView({block:'start'}));
  }
  for(const nav of document.querySelectorAll('.site-footer-inner>div:last-child nav')){const a=node('a','Recently viewed');a.href='./bookmarks.html#recentlyViewed';nav.append(a)}
  window.addEventListener('hashchange',()=>schedule());window.addEventListener('libraryroutechange',()=>schedule());window.addEventListener('pageshow',()=>{last='';render();schedule()});document.addEventListener('visibilitychange',()=>{if(!document.hidden){last='';schedule()}});window.addEventListener('storage',e=>{if(e.key===key||e.key===null){volatile=false;render()}});
  if(['duas.html','dua-collection.html','fortress.html'].includes(kind()))window.addEventListener('scroll',()=>schedule(true),{passive:true});
  const scan=document.getElementById('publicationPageImage');if(scan)scan.addEventListener('load',()=>schedule());
  const adhkar=document.getElementById('adhkarTitle');if(adhkar)new MutationObserver(()=>schedule()).observe(adhkar,{childList:true,subtree:true,characterData:true});
  schedule();
 }
 window.RecentlyViewed={key,list:()=>read().items.map(i=>({...i})),paused:()=>read().paused,current,remove,clear:clearHistory,pause:pauseHistory};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
