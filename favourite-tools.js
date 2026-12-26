/* Small reading actions; folders and downloads live alongside existing controls. */
(() => {
 'use strict';
 const B=window.BookmarkLibrary,O=window.OfflineLibrary;if(!B||!O)return;
 const file=location.pathname.split('/').pop(),params=new URLSearchParams(location.search),node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
 function current(){
  if(file==='publication.html'){const id=params.get('book'),match=location.hash.match(/^#page-(\d+)$/),page=match?Number(match[1]):Number(document.getElementById('publicationPage')?.value);return B.bookItem(id,page)}
  if(file==='quran.html'){const m=location.hash.match(/^#verse-(\d+)-(\d+)$/);if(m)return B.quranItem('verse',+m[1],+m[2]);return B.quranItem('page',Number(document.getElementById('quranPage')?.value)||1)}
  const types={'morning-evening.html':'dhikr','dhikr.html':'dhikr','dua-collection.html':'duas','duas.html':'duas','fortress.html':'fortress'};if(!types[file])return null;
  const u=new URL(location.href);u.searchParams.delete('highlight');const url='./'+file+u.search+u.hash;let title=document.querySelector('main h1')?.textContent.trim()||document.title;
  if(file==='morning-evening.html'){const occasion=params.get('occasion')||'morning',plan=params.get('plan')||'easy';title=(occasion[0].toUpperCase()+occasion.slice(1))+' Adkhar · '+plan;u.hash='';return {id:'saved:'+u.pathname+u.search,type:'dhikr',section:'dhikr',title,url:'./'+file+u.search,text:document.getElementById('adhkarArabic')?.textContent||''}}
  const target=u.hash?document.getElementById(decodeURIComponent(u.hash.slice(1))):null;if(target)title=target.querySelector('h2,h3')?.textContent||title;
  return {id:'saved:'+u.pathname+u.search+u.hash,type:types[file],section:types[file],title,url,text:target?.textContent.slice(0,20000)||''};
 }
 function openFolder(item){
  const dialog=node('dialog',undefined,'folder-picker');dialog.setAttribute('aria-labelledby','folderPickerTitle');const heading=node('h2','Save to a folder');heading.id='folderPickerTitle';const title=node('p',item.title),form=node('form'),label=node('label','Folder'),select=node('select');select.id='favouriteFolder';label.htmlFor=select.id;for(const f of [{id:'',name:'Unfiled'},...B.state().folders]){const o=node('option',f.name);o.value=f.id;select.append(o)}select.value=B.list().find(i=>i.id===item.id)?.folder||'';
  const newLabel=node('label','Or create a folder'),input=node('input');input.id='favouriteNewFolder';input.maxLength=60;input.placeholder='e.g. Daily reading';newLabel.htmlFor=input.id;const help=node('p','A new folder name takes priority over the selection above.','feature-help'),message=node('p');message.setAttribute('role','status');const actions=node('div',undefined,'feature-actions'),save=node('button','Save bookmark'),cancel=node('button','Cancel');save.type='submit';cancel.type='button';cancel.onclick=()=>dialog.close();actions.append(save,cancel);form.append(label,select,newLabel,input,help,actions,message);form.onsubmit=event=>{event.preventDefault();try{const folder=input.value.trim()?B.createFolder(input.value):select.value;B.add(item,folder);dialog.close();barMessage.textContent='Saved to '+(B.state().folders.find(f=>f.id===folder)?.name||'Unfiled')+'.'}catch(error){message.textContent=error.message}};dialog.append(heading,title,form);document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove());dialog.showModal();select.focus();
 }
 const item=current();if(item){
  const bar=node('section',undefined,'favourite-reading-bar'),actions=node('div',undefined,'feature-actions'),folder=node('button','☆ Save to folder'),download=node('button','↓ Keep offline'),link=node('a','Saved Bookmarks →');folder.type=download.type='button';link.href='./bookmarks.html';bar.setAttribute('aria-label','Reading favourites');const caption=node('p',item.title,'favourite-current');var barMessage=node('p',undefined,'feature-help');barMessage.setAttribute('role','status');bar.append(caption,actions,barMessage);actions.append(folder,download,link);
  const anchor=file==='publication.html'?document.getElementById('publicationSearch'):file==='quran.html'?document.querySelector('.quran-controls'):file==='morning-evening.html'?document.getElementById('adhkarSession'):document.querySelector('main .section-banner');if(anchor){if(file==='publication.html'||file==='morning-evening.html')anchor.before(bar);else anchor.after(bar)}else document.querySelector('main')?.append(bar);
  function update(){const next=current();caption.textContent=next?.title||'';folder.disabled=download.disabled=!next;download.hidden=!O.supported}window.addEventListener('hashchange',()=>setTimeout(update,0));window.addEventListener('pageshow',update);document.addEventListener('change',update);folder.onclick=()=>{const item=current();if(item)openFolder(item)};
  download.onclick=async()=>{const item=current();if(!item)return;download.disabled=true;try{barMessage.textContent='Preparing your download…';await O.download(item,p=>{barMessage.textContent='Downloading… '+p+'%'});B.add(item);barMessage.textContent='Ready offline. Open it from Saved Bookmarks or Offline favourites.'}catch(error){barMessage.textContent=error.message}finally{download.disabled=false}};
  // The reader fills in the current page asynchronously.
  const source=document.getElementById('publicationPageImage');if(source)source.addEventListener('load',update);
 }
 // Make the offline library reachable from every page, including while offline.
 for(const nav of document.querySelectorAll('.site-footer-inner>div:last-child nav')){const a=node('a','Offline favourites');a.href='./offline.html';nav.append(a)}
 window.FavouriteTools={current,openFolder};
})();
