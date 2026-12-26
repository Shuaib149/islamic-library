/* Optional app installation and contextual correction links. No automatic messages. */
(() => {
 'use strict';
 // Older downloaded HTML can use the current tools through its cached shared script.
 if(!window.ReadingPreferences&&!document.querySelector('script[src*="reading-preferences.js"]')){
  const css=document.createElement('link');css.rel='stylesheet';css.href='./reading-preferences.css?v=84';document.head.append(css);
  const script=document.createElement('script');script.src='./reading-preferences.js?v=84';document.head.append(script);
 }
 if(!window.RecentlyViewed&&!document.querySelector('script[src*="recently-viewed.js"]')){const script=document.createElement('script');script.src='./recently-viewed.js?v=84';document.head.append(script)}

 if(!window.PassageTools&&!document.querySelector('script[src*="passage-tools.js"]')){const css=document.createElement('link');css.rel='stylesheet';css.href='./reading-access.css?v=85';document.head.append(css);const script=document.createElement('script');script.src='./passage-tools.js?v=85';document.head.append(script)}
 if(!window.LibraryAccessibility&&!document.querySelector('script[src*="accessibility.js"]')){const script=document.createElement('script');script.src='./accessibility.js?v=85';document.head.append(script)}
 const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
 const file=location.pathname.split('/').pop(),kind=window.LibraryRoute?.kind||file;
 let installPrompt=null;
 const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 let panel,installButton,installStatus,steps;
 function updateInstall(){if(!panel)return;const installed=standalone();installButton.hidden=installed;steps.hidden=installed;installStatus.textContent=installed?'You’re using MuslimDuas from your home screen. Download favourites below for offline reading.':'';installButton.textContent=installPrompt?'Install MuslimDuas':'How to add to home screen'}
 // The browser decides whether to offer its native install prompt.
 window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;updateInstall()});
 window.addEventListener('appinstalled',()=>{installPrompt=null;if(installStatus)installStatus.textContent='MuslimDuas has been installed. You can open it from your home screen or apps.';if(installButton)installButton.hidden=true;if(steps)steps.hidden=true});
 if(file==='offline.html'||file==='bookmarks.html'){
  panel=node('section',undefined,'install-app');panel.id='installApp';panel.setAttribute('aria-labelledby','installAppTitle');const heading=node('h2','Keep MuslimDuas close');heading.id='installAppTitle';const intro=node('p','Add MuslimDuas to your home screen for a direct way back to your library. Keep individual favourites offline to read without a connection.');installButton=node('button','How to add to home screen');installButton.type='button';steps=node('details',undefined,'install-steps');const summary=node('summary','Instructions for your browser'),list=node('ol');
  const instructions=apple?['Open this website in Safari.','Tap Share, then Add to Home Screen (you may need to scroll through the actions).','Confirm Add. Open MuslimDuas from its new home screen icon.']:['In Chrome or Edge, open the browser menu and look for Install MuslimDuas, Install app or Add to home screen. On desktop, an install icon may also appear beside the address bar.','In Safari on Mac, choose File → Add to Dock. If your browser has no install option, bookmark Offline favourites for quick access.'];
  for(const text of instructions)list.append(node('li',text));steps.append(summary,list);installStatus=node('p',undefined,'feature-help');installStatus.setAttribute('role','status');installStatus.setAttribute('aria-live','polite');const actions=node('div',undefined,'feature-actions'),shelf=node('a',file==='bookmarks.html'?'Open offline favourites →':'Saved Bookmarks →');shelf.href=file==='bookmarks.html'?'./offline.html':'./bookmarks.html';actions.append(installButton,shelf);panel.append(heading,intro,actions,steps,node('p','Installation is optional. Notes, bookmarks and downloads belong to this browser or installed app; they do not sync between devices.','feature-help'),installStatus);
  const root=document.querySelector('#bookmarksContent');root?.prepend(panel);updateInstall();
  installButton.onclick=async()=>{if(!installPrompt){steps.open=true;summary.focus({preventScroll:true});return}const prompt=installPrompt;installPrompt=null;try{await prompt.prompt();const choice=await prompt.userChoice;updateInstall();installStatus.textContent=choice.outcome==='accepted'?'Installation requested. Follow your browser’s instructions to finish.':'Installation dismissed. You can add MuslimDuas later from your browser menu.'}catch{updateInstall();steps.open=true;installStatus.textContent='Use the instructions below to add MuslimDuas from your browser.'}};
  matchMedia('(display-mode: standalone)').addEventListener('change',updateInstall);
  if(location.hash==='#installApp')requestAnimationFrame(()=>panel.scrollIntoView({block:'start'}));
 }
 for(const nav of document.querySelectorAll('.site-footer-inner>div:last-child nav')){const a=node('a','Add to home screen');a.href='./offline.html#installApp';nav.append(a)}
 // Register the existing offline worker to support installation. Only the small
 // app shell is cached here; reading downloads remain an explicit choice.
 if(isSecureContext&&'serviceWorker'in navigator)navigator.serviceWorker.register(new URL('./offline-worker.js',location.href),{scope:new URL('./',location.href).pathname,updateViaCache:'none'}).catch(()=>{});
 function reportLink(target){
  const page=new URL(location.href);page.searchParams.delete('highlight');page.searchParams.delete('q');
  if(target?.id)page.hash=target.id;
  const reading=target?.querySelector('h2,h3')?.textContent.trim()||target?.getAttribute('aria-label')||document.getElementById('adhkarTitle')?.textContent.trim()||window.FavouriteTools?.current()?.title||document.querySelector('main h1')?.textContent.trim()||document.title;
  const reference=target?[...target.querySelectorAll('.heart-reference,.dua-reference,.fortress-reference,.source-reference,.dua-source,.fortress-source,[data-kind=source]')].map(e=>e.textContent.trim()).join(' · ').slice(0,500):document.getElementById('adhkarSource')?.textContent.trim()||'';
  const u=new URL('./contact.html',location.href);u.searchParams.set('report','correction');u.searchParams.set('page',page.href);u.searchParams.set('reading',reading.slice(0,300));if(reference)u.searchParams.set('reference',reference);
  return u.href;
 }
 function addReport(parent,target,cls='content-correction'){if(parent.querySelector(':scope > .content-correction'))return;const a=node('a','Report a correction',cls);a.href=reportLink(target);a.setAttribute('aria-label','Report a correction for '+(target?.querySelector('h2,h3')?.textContent.trim()||target?.getAttribute('aria-label')||document.querySelector('main h1')?.textContent.trim()||'this reading'));a.addEventListener('click',()=>{a.href=reportLink(target)});parent.append(a)}
 const excluded=['index.html','books.html','bookmarks.html','offline.html','contact.html','stories.html'];
 if(!excluded.includes(file)){
  const bar=node('div',undefined,'page-correction');bar.append(node('span','Missing translation or incorrect reference? '));addReport(bar,null);document.querySelector('main')?.append(bar);
  const selectors='main article.dua-entry,main article.urdu-entry,main article.fortress-entry,main article.dhikr-entry';
  function entries(){for(const article of document.querySelectorAll(selectors))addReport(article,article)}
  entries();let pending=false;const main=document.querySelector('main');if(main)new MutationObserver(records=>{if(pending||!records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&!n.matches('.content-correction'))))return;pending=true;requestAnimationFrame(()=>{pending=false;entries()})}).observe(main,{childList:true,subtree:true});
 }
 window.LibraryExtras={reportLink};
})();
