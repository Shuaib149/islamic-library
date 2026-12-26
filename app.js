"use strict";
const D=window.LIBRARY_DATA, $=id=>document.getElementById(id);
const roman=v=>v===1?'I':'II', pageUrl=(v,p)=>'#v'+v+'-p'+p, vol=v=>D[v-1];
const get=(key,def)=>{try{return JSON.parse(localStorage.getItem('al-lulu:'+key))??def}catch{return def}};
const set=(key,val)=>{try{localStorage.setItem('al-lulu:'+key,JSON.stringify(val))}catch{}};
let current={v:1,p:1}, zoom=100, saved=get('bookmarks',[]), resume=get('resume',null), currentQuery='', matches=[], visibleLimit=30, theme=get('theme','light'), openGroups=new Set([1]);
const views=['homeView','readerView','searchView','savedView'];
function show(id){for(const v of views)$(v).hidden=v!==id;document.querySelector('.nav-home').classList.toggle('active',id==='homeView');closeMenu();window.scrollTo(0,0)}
function el(tag,cl,txt){let x=document.createElement(tag);if(cl)x.className=cl;if(txt!==undefined)x.textContent=txt;return x}
function toast(txt){$('toast').textContent=txt;$('toast').classList.add('visible');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').classList.remove('visible'),2200)}
function closeMenu(){$('sidebar').classList.remove('open');$('mobileShade').hidden=true;$('menuToggle').setAttribute('aria-expanded','false')}
$('menuToggle').onclick=()=>{let on=!$('sidebar').classList.contains('open');$('sidebar').classList.toggle('open',on);$('mobileShade').hidden=!on;$('menuToggle').setAttribute('aria-expanded',String(on))};
$('mobileShade').onclick=closeMenu;
function setTheme(){const dark=document.documentElement.dataset.theme==='dark';$('themeBtn').textContent=dark?'☀':'☾';$('themeBtn').setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode')}
setTheme();$('themeBtn').onclick=()=>{window.SiteTheme?.set(document.documentElement.dataset.theme==='dark'?'light':'dark');setTheme()};new MutationObserver(setTheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
$('savedBtn').onclick=()=>location.hash='saved';
function nav(){
 const root=$('volumeNav');root.replaceChildren();
 for(const V of D){
  const v=V.volume, group=el('div','volume-group'+(openGroups.has(v)?' open':''));
  const btn=el('button','vol-toggle');btn.setAttribute('aria-expanded',String(openGroups.has(v)));
  btn.append(el('span','vol-symbol',roman(v)));
  const title=el('span',null,'Volume '+roman(v));title.append(el('small',null,V.pages.length+' scanned pages'));btn.append(title,el('span','chevron','›'));
  btn.onclick=()=>{openGroups.has(v)?openGroups.delete(v):openGroups.add(v);group.classList.toggle('open',openGroups.has(v));list.hidden=!openGroups.has(v);btn.setAttribute('aria-expanded',String(openGroups.has(v)))};
  const list=el('div','vol-sections');list.hidden=!openGroups.has(v);
  for(const item of [...V.front,...V.nav,...V.back]){
   const link=el('a','toc-link'+(item.n?'':' front'));link.href='./reader.html'+pageUrl(v,item.p);link.dataset.v=v;link.dataset.p=item.p;
   if(item.n)link.append(el('span','num',item.n));link.append(el('span',null,item.title));list.append(link);
  }
  group.append(btn,list);root.append(group);
 }
}
function updateNav(){
 let active=vol(current.v).front.concat(vol(current.v).nav,vol(current.v).back).filter(s=>s.p<=current.p).sort((a,b)=>a.p-b.p).at(-1)?.p;
 for(const link of document.querySelectorAll('.toc-link'))link.classList.toggle('active',+link.dataset.v===current.v&&+link.dataset.p===active&&!$('readerView').hidden);
}
function home(){
 show('homeView');$('searchBox').value='';updateNav();
 const root=$('volumeCards');root.replaceChildren();
 for(const V of D){
   let card=el('article','volume-card'),cover=el('img','book-cover');cover.src=V.pages[0].image;cover.alt='Original Volume '+roman(V.volume)+' book cover';
   let text=el('div','vol-info');text.append(el('small',null,'BOOKS '+(V.volume===1?'1–21':'22–54')),el('h3',null,'Volume '+roman(V.volume)),el('p',null,V.pages.length+' pages · Arabic & English'));
   let link=el('a','read-link','Read volume '+roman(V.volume));link.href='./reader.html'+pageUrl(V.volume,1);text.append(link);card.append(cover,text);root.append(card)
 }
 $('resumeCard').hidden=!resume;
 if(resume){let a=el('a','read-link','Continue reading');a.href='./reader.html'+pageUrl(resume.v,resume.p);$('resumeCard').replaceChildren(el('div',null,'Last read: Volume '+roman(resume.v)+' · PDF page '+resume.p),a)}
}
function openReader(v,p){
 if(!vol(v))return home();
 p=Math.max(1,Math.min(vol(v).pages.length,Math.round(Number(p)||1)));
 current={v,p};resume={v,p,readAt:Date.now()};set('resume',resume);try{if(!document.hidden)localStorage.setItem('muslimduas:last-book:v1',JSON.stringify({book:'al-lulu-'+v,page:p,readAt:Date.now()}))}catch{};const V=vol(v), P=V.pages[p-1];
 show('readerView');$('volumeCrumb').textContent='Volume '+roman(v);$('readerTitle').textContent=P.section;
 $('pageInput').max=V.pages.length;$('pageInput').value=p;$('pageTotal').textContent='/ '+V.pages.length;
 $('footerPage').textContent='Volume '+roman(v)+' · PDF page '+p+' of '+V.pages.length;
 $('pageImage').src=P.image;$('pageImage').alt='Original scan of Volume '+roman(v)+', PDF page '+p+', '+P.section;
 $('progressBar').style.width=100*p/V.pages.length+'%';$('documentWrap').scrollLeft=0;
 for(const id of ['prevBtn','prevBottom'])$(id).disabled=(v===1&&p===1);
 for(const id of ['nextBtn','nextBottom'])$(id).disabled=(v===2&&p===V.pages.length);
 if(!openGroups.has(v)){openGroups.add(v);nav()}updateNav();updateBookmark();applyZoom();
 // Warm the next original image without rendering it.
 if(p<V.pages.length){const img=new Image();img.src=V.pages[p].image}
}
function move(delta){let {v,p}=current; p+=delta;if(p<1&&v>1){v--;p=vol(v).pages.length}else if(p>vol(v).pages.length&&v<2){v++;p=1}if(p>=1&&p<=vol(v).pages.length)location.hash=pageUrl(v,p)}
for(const id of ['prevBtn','prevBottom'])$(id).onclick=()=>move(-1);
for(const id of ['nextBtn','nextBottom'])$(id).onclick=()=>move(1);
$('pageInput').addEventListener('change',()=>{let p=Number($('pageInput').value); if(!Number.isFinite(p)||p<1||p>vol(current.v).pages.length){$('pageInput').value=current.p;toast('Enter a page within this volume.');return}location.hash=pageUrl(current.v,Math.round(p))});
$('pageInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('pageInput').blur()});
document.addEventListener('keydown',e=>{if(!$('readerView').hidden&&!['INPUT','TEXTAREA','SELECT','BUTTON'].includes(document.activeElement.tagName)&&!(e.altKey||e.ctrlKey||e.metaKey)){if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}if(e.key==='ArrowRight'){e.preventDefault();move(1)}}});
function applyZoom(){const width=Math.min($('documentWrap').clientWidth-26,790)*zoom/100;$('pageFrame').style.width=Math.max(230,width)+'px';$('pageFrame').style.maxWidth='none';$('zoomLabel').textContent=zoom+'%'}
$('zoomOut').onclick=()=>{zoom=Math.max(50,zoom-25);applyZoom()};
$('zoomIn').onclick=()=>{zoom=Math.min(250,zoom+25);applyZoom()};
$('fitBtn').onclick=()=>{zoom=100;applyZoom()};
window.addEventListener('resize',()=>{if(!$('readerView').hidden)applyZoom()});
function isSaved(v,p){return saved.some(s=>s.v===v&&s.p===p)}
function updateBookmark(){$('bookmarkBtn').textContent=isSaved(current.v,current.p)?'★ Saved':'☆ Save page';$('bookmarkBtn').setAttribute('aria-pressed',String(isSaved(current.v,current.p)))}
$('bookmarkBtn').onclick=()=>{let {v,p}=current;if(isSaved(v,p)){saved=saved.filter(s=>s.v!==v||s.p!==p);toast('Bookmark removed')}else{saved.unshift({v,p});toast('Page saved')}set('bookmarks',saved);updateBookmark()};
$('copyLink').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);toast('Page link copied')}catch{prompt('Copy this page link:',location.href)}};
function savedView(){show('savedView');const root=$('savedList');root.replaceChildren();if(!saved.length){root.append(el('div','empty','No bookmarks yet. Save a page while reading to find it here.'));return}
 for(const s of saved){const P=vol(s.v)?.pages[s.p-1];if(!P)continue;let row=el('div','saved-item');let a=el('a','result-body');a.href='./reader.html'+pageUrl(s.v,s.p);a.append(el('div','result-meta','VOLUME '+roman(s.v)+' · PDF PAGE '+s.p),el('h3',null,P.section));let b=el('button','outline-btn','Remove');b.onclick=()=>{saved=saved.filter(x=>x.v!==s.v||x.p!==s.p);set('bookmarks',saved);savedView()};row.append(a,b);root.append(row)}
}
const norm=s=>LibrarySearch.norm(s).replace(/\s+/g,' ').trim();
const index=D.flatMap(V=>V.pages.map(P=>({v:V.volume,p:P.p,raw:P.text.replace(/\s+/g,' ').trim(),section:P.section,image:P.image,hadith:P.hadith,norm:norm(P.text+' '+P.section)})));
function findResults(q){
 const search=norm(q);if(!search)return [];
 let numeric=search.match(/^(?:hadith\s*(?:no\.?\s*)?#?\s*)?#?(\d{1,4})$/i);
 let tokens=search.replace(/^"|"$/g,'').split(' ').filter(Boolean);
 let exact=search.replace(/^"|"$/g,'');
 let hits=[];
 for(const item of index){
  if(!$('volumeFilter').value.includes('all')&&+($('volumeFilter').value)!==item.v)continue;
  if(numeric){const n=+numeric[1];const hit=item.hadith.includes(n);const generic=new RegExp('(?:^|\\s)'+n+'\\s*\\.').test(item.raw);if(hit||generic)hits.push({...item,score:hit?100:10});continue}
  let phrase=item.norm.includes(exact),all=tokens.every(t=>item.norm.includes(t));
  if((search.startsWith('"')&&search.endsWith('"'))?!phrase:!all)continue;
  hits.push({...item,score:phrase?100:1})
 }
 return hits.sort((a,b)=>b.score-a.score||a.v-b.v||a.p-b.p)
}
function snippet(P,q){return LibrarySearch.node(P.raw||P.section,q)}
function searchView(q){
 currentQuery=q.trim();$('searchBox').value=currentQuery;show('searchView');$('searchHeading').textContent='Search results for “'+currentQuery+'”';visibleLimit=30;matches=findResults(currentQuery);renderResults()
}
function renderResults(){
 const root=$('searchResults');root.replaceChildren();$('resultCount').textContent=matches.length+' matching '+(matches.length===1?'page':'pages');
 if(!currentQuery){root.append(el('div','empty','Enter a word, phrase or hadith number to search both books.'));$('moreResults').hidden=true;return}
 if(!matches.length){root.append(el('div','empty','No matching pages. Try a shorter word, an alternate spelling or the original table of contents.'));$('moreResults').hidden=true;return}
 for(const P of matches.slice(0,visibleLimit)){
  let a=el('a','search-result');a.href='./reader.html'+pageUrl(P.v,P.p);let image=el('img','result-thumb');image.loading='lazy';image.src=P.image;image.alt='';let body=el('div','result-body');body.append(el('div','result-meta','VOLUME '+roman(P.v)+' · PDF PAGE '+P.p),el('h3',null,P.section),snippet(P,currentQuery));a.append(image,body,el('span','result-arrow','›'));root.append(a)
 }
 $('moreResults').hidden=visibleLimit>=matches.length;
}
$('moreResults').onclick=()=>{visibleLimit+=30;renderResults()};
$('volumeFilter').onchange=()=>{visibleLimit=30;matches=findResults(currentQuery);renderResults()};
$('searchForm').onsubmit=e=>{e.preventDefault();let q=$('searchBox').value.trim();if(q)location.hash='search='+encodeURIComponent(q)};
function route(){
 const h=location.hash.slice(1);const page=h.match(/^v([12])-p(\d+)$/);
 if(page){openReader(+page[1],+page[2]);return}if(h==='saved'){savedView();return}if(h.startsWith('search=')){try{searchView(decodeURIComponent(h.slice(7)))}catch{home()}return}home()
}
nav();route();window.addEventListener('hashchange',route);

ReadingState.bind(document.getElementById('readerBackup'),D,bookmarks=>{saved=bookmarks;if(location.hash==='#saved')savedView();else updateBookmark()});
window.addEventListener('storage',e=>{if(e.key==='al-lulu:bookmarks'){try{saved=ReadingState.read();if(location.hash==='#saved')savedView();else updateBookmark()}catch{}}if(e.key==='al-lulu:resume')resume=get('resume',null)});
window.addEventListener('pageshow',()=>{saved=get('bookmarks',[]);resume=get('resume',null);if(location.hash==='#saved')savedView();else if(location.hash==='#home'||!location.hash)home();else if(!document.getElementById('readerView').hidden)updateBookmark()});
