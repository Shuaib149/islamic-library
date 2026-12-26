/* Shared, versioned bookmark backups. All processing stays on this device. */
(function(root){
 'use strict';
 const key='al-lulu:bookmarks';
 function validPage(x,data){return !!x&&Number.isInteger(x.v)&&Number.isInteger(x.p)&&x.p>=1&&!!data.find(v=>v.volume===x.v)?.pages[x.p-1]}
 function validate(value,data){
  if(!value||value.format!=='muslim-duas-bookmarks'||value.version!==1||!Array.isArray(value.bookmarks)||value.bookmarks.length>10000)throw Error('Choose a supported MuslimDuas bookmark backup (version 1).');
  if(!value.bookmarks.every(x=>validPage(x,data)))throw Error('This backup contains an invalid book or page. Nothing was changed.');
  return value.bookmarks.map(x=>({v:x.v,p:x.p}));
 }
 function merge(existing,incoming){const seen=new Set();return [...existing,...incoming].filter(x=>{const id=x.v+':'+x.p;if(seen.has(id))return false;seen.add(id);return true})}
 function read(){const value=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(value))throw Error('Saved bookmarks could not be read.');return value}
 function bind(container,data,onRestore){
  const message=container.querySelector('[data-backup-status]'),input=container.querySelector('input[type=file]');
  container.querySelector('[data-export]').onclick=()=>{try{const all=root.BookmarkLibrary?.backup(),bookmarks=read();if(!bookmarks.every(x=>validPage(x,data)))throw Error('Saved bookmarks contain an unknown page.');const blob=new Blob([JSON.stringify(all||{format:'muslim-duas-bookmarks',version:1,exportedAt:new Date().toISOString(),bookmarks},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='MuslimDuas-bookmarks-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);message.textContent=all?'Backup downloaded with bookmarks, folders and personal notes.':'Backup downloaded: '+bookmarks.length+' bookmarks.'}catch(e){message.textContent='Backup failed. '+e.message}};
  container.querySelector('[data-import]').onclick=()=>input.click();
  input.onchange=async()=>{const file=input.files[0];if(!file)return;try{if(file.size>5*1024*1024)throw Error('The backup must be smaller than 5 MB.');const parsed=JSON.parse(await file.text());if(root.BookmarkLibrary&&parsed.format==='muslimduas-library'){root.BookmarkLibrary.restore(parsed);onRestore?.(read());message.textContent='Bookmarks, folders and notes restored. Existing saves were kept.';return}const incoming=validate(parsed,data),existing=read();if(!existing.every(x=>validPage(x,data)))throw Error('Existing bookmarks could not be safely merged.');const combined=merge(existing,incoming);localStorage.setItem(key,JSON.stringify(combined));onRestore?.(combined);message.textContent=(combined.length-existing.length)+' bookmarks added; '+combined.length+' total. Existing bookmarks were kept.'}catch(e){message.textContent='Restore failed. '+e.message}finally{input.value=''}};
 }
 root.ReadingState={validPage,validate,merge,read,bind};
})(typeof window==='undefined'?globalThis:window);
