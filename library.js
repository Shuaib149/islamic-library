"use strict";
const $=id=>document.getElementById(id);
function readingPlace(){const target=$('continueReading');target.replaceChildren();target.hidden=true;try{
 const books=window.PUBLICATIONS_DATA||[],candidates=[],read=key=>{try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}};
 const add=(id,page,readAt)=>{const book=books.find(b=>b.id===id);if(book&&Number.isInteger(page)&&page>=1&&page<=book.pages)candidates.push({book,page,readAt:Number(readAt)||0})};
 const latest=read('muslimduas:last-book:v1');if(latest)add(latest.book,latest.page,latest.readAt);const primary=candidates[0];
 const publications=read('muslimduas:publications:v1');for(const book of books){const entry=publications?.[book.id];if(entry?.lastReadAt)add(book.id,entry.page,entry.lastReadAt)}
 const medicine=read('prophetic-medicine:resume');if(medicine)add('prophetic-medicine',medicine.page,medicine.updated);
 const legacy=read('al-lulu:resume');if(legacy)add('al-lulu-'+legacy.v,legacy.p,legacy.readAt||legacy.updatedAt);
 candidates.sort((a,b)=>b.readAt-a.readAt);const latestBook=primary||candidates[0];if(!latestBook)return;const {book,page}=latestBook,text=element('div','');text.append(element('small','CONTINUE READING'),element('h3',book.title),element('p','Page '+page+' of '+book.pages));const link=element('a','Continue reading');link.className='primary';link.href='./publication.html?book='+book.id+'#page-'+page;target.append(text,link);target.hidden=false;
 }catch{}}
function storyCount(){const count=window.STORIES_DATA?.length;if(!Number.isInteger(count))return;for(const label of document.querySelectorAll('[data-story-count]'))label.textContent=count+' '+(count===1?'story':'stories')}
storyCount();window.addEventListener('pageshow',storyCount);
ReadingState.bind($('homeBackup'),window.LIBRARY_DATA);
readingPlace();window.addEventListener('pageshow',readingPlace);window.addEventListener('storage',readingPlace);


function element(tag,text){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e}
const params=new URLSearchParams(location.search),labels=LibraryFinder.labels;
let active=Object.hasOwn(labels,params.get('section'))?params.get('section'):'all',book=params.get('book')||'all',limit=24,request=0,index;
const filters=$('searchFilters');filters.hidden=false;filters.innerHTML='<div class="search-section-filters" role="group" aria-label="Filter search results by section"></div><label class="search-book-filter" hidden>Book<select id="searchBook"><option value="all">All books</option></select></label><button id="clearFilters" type="button">Reset filters</button>';
const chips=filters.querySelector('.search-section-filters'),bookSelect=$('searchBook');
for(const [id,title] of Object.entries({all:'All sections',...labels})){const b=element('button',title);b.type='button';b.dataset.section=id;b.setAttribute('aria-pressed',String(active===id));b.onclick=()=>{active=id;book='all';bookSelect.value='all';limit=24;render()};chips.append(b)}
function syncURL(){const url=new URL(location.href),query=$('query').value.trim();for(const key of ['q','section','book'])url.searchParams.delete(key);if(query){url.searchParams.set('q',query);if(active!=='all')url.searchParams.set('section',active);if(book!=='all')url.searchParams.set('book',book)}history.replaceState(null,'',url)}
function passage(href){const url=new URL(href,location.href);url.searchParams.set('highlight',$('query').value.trim());return url.href}
function show(hits,query){$('results').replaceChildren();for(const r of hits.slice(0,limit)){const card=element('article');card.className='search-card';const badge=element('small',labels[r.section]||'Library');badge.className='badge';const h=element('h3'),a=element('a');a.href=passage(r.href);if(window.SiteSearchText)a.append(SiteSearchText.highlighted(r.title,query));else a.textContent=r.title;h.append(a);const source=element('p',r.source);source.className='search-result-source';const snippet=LibrarySearch.node(r.text,query);snippet.dir='auto';const action=element('a',r.section==='books'?'Read page →':'Read entry →');action.href=passage(r.href);action.className='collection-action';card.append(badge,h,source,snippet,action);$('results').append(card)}$('more').hidden=hits.length<=limit;if(!hits.length){const empty=element('article');empty.className='search-empty';empty.append(element('h3','No matching results'),element('p','Try fewer words, another section, or reset the filters. Use quotation marks for an exact phrase, or a reference such as 2:255.'));$('results').append(empty)}}
async function render(){
 const token=++request,query=$('query').value.trim();syncURL();for(const chip of chips.children)chip.setAttribute('aria-pressed',String(chip.dataset.section===active));bookSelect.parentElement.hidden=active!=='books';$('scope').textContent=active==='all'?'Search books, Quran, duas, Adkhar and stories':'Searching '+labels[active];$('results').hidden=!query;$('searchResultsHeader').hidden=!query;$('heading').textContent='Search results';$('more').hidden=true;if(!query){$('status').textContent='';$('results').replaceChildren();return}
 $('status').textContent='Searching the library…';
 try{index=await LibraryFinder.load();if(token!==request)return;if(bookSelect.options.length===1){for(const b of index.books){const o=element('option',b.title);o.value=b.id;bookSelect.append(o)}if([...bookSelect.options].some(o=>o.value===book))bookSelect.value=book;else book='all'}
 const counts=LibraryFinder.search(index,query);for(const chip of chips.children){const id=chip.dataset.section;chip.textContent=(id==='all'?'All sections':labels[id])+' ('+(id==='all'?counts.length:counts.filter(r=>r.section===id).length)+')'}
 const hits=LibraryFinder.search(index,query,active,book);$('status').textContent=hits.length+' result'+(hits.length===1?'':'s')+(index.offline?' · Searching downloaded favourites':' · Book excerpts may contain OCR errors. Open the original page to check.');show(hits,query);
 }catch{$('results').replaceChildren();$('status').textContent='Search could not load. Check your connection and try again. Downloaded favourites remain available from Saved Bookmarks.'}
}
$('search').onsubmit=e=>{e.preventDefault();limit=24;render()};let debounce;$('query').addEventListener('input',()=>{clearTimeout(debounce);++request;debounce=setTimeout(()=>{limit=24;render()},220)});bookSelect.onchange=()=>{book=bookSelect.value;limit=24;render()};$('clearFilters').onclick=()=>{active='all';book='all';bookSelect.value='all';limit=24;render()};$('more').onclick=()=>{limit+=24;render()};$('query').value=params.get('q')||'';render();
