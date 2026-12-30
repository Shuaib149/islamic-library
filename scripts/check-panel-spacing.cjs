/* Browser regression checks for panel insets, card gaps and mobile overflow.
   Run after a rebuild: node scripts/check-panel-spacing.cjs
   Requires Chrome/Chromium and Node 22+. Uses a temporary browser profile and local server. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),http=require('node:http'),{spawn}=require('node:child_process'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),pause=ms=>new Promise(r=>setTimeout(r,ms));
const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const cases=[
 {page:'index.html',panels:[]},
 {page:'quran.html',panels:['.quran-controls']},
 {page:'fortress.html',panels:[]},
 {page:'illness-death-funerals.html',panels:['.learn-reference-item'],gaps:'#references .learn-reference-item'},
 {page:'caring-for-the-heart.html',panels:['.learn-reference-item'],gaps:'#references .learn-reference-item'},
 {page:'first-mosque-visit.html',panels:['.learn-reference-item'],gaps:'#references .learn-reference-item'},
 {page:'urdu-duas.html',panels:['#urdu','#urdu .urdu-topic-group','#urdu .urdu-reading-notes'],gaps:'#urdu .urdu-topic-group'},
 {page:'quranic-duas.html',panels:['#duaEntries .dua-entry'],gaps:'#duaEntries .dua-entry'},
 {page:'understanding-hadith.html',panels:['.learn-reference-item'],gaps:'#references .learn-reference-item'},
 {page:'understanding-quran.html',panels:['.learn-reference-item'],gaps:'#references .learn-reference-item'},
 {page:'learn-arabic-reading.html',panels:['.learn-reference-item'],gaps:'#references .learn-reference-item'},
 {page:'morning-adhkar.html',panels:['.adhkar-setup']}
];
// Executed inside the browser. Check visible geometry, not just declarations in a stylesheet.
function measure(test){
 const errors=[],shown=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden',rect=e=>e.getBoundingClientRect();
 const identify=e=>e.id?'#'+e.id:e.className||e.tagName;
 for(const selector of test.panels){
  const panels=[...document.querySelectorAll(selector)].filter(shown);
  if(!panels.length)errors.push('Missing panels: '+selector);
  for(const panel of panels){
   const style=getComputedStyle(panel),box=rect(panel),bl=parseFloat(style.borderLeftWidth)||0,br=parseFloat(style.borderRightWidth)||0;
   if(parseFloat(style.paddingLeft)<15||parseFloat(style.paddingRight)<15)errors.push(identify(panel)+': needs at least 16px of horizontal inset');
   for(const child of [...panel.children].filter(shown)){
    const childBox=rect(child);
    if(childBox.width&&Math.min(childBox.left-box.left-bl,box.right-br-childBox.right)<14.5)errors.push(identify(panel)+': '+identify(child)+' touches or crosses a side edge');
   }
  }
 }
 if(test.gaps){const cards=[...document.querySelectorAll(test.gaps)].filter(shown);for(let i=1;i<cards.length;i++)if(rect(cards[i]).top-rect(cards[i-1]).bottom<14.5)errors.push('Less than 16px between '+test.gaps+' cards')}
 if(test.page==='urdu-duas.html'){
  const panel=document.querySelector('#urdu'),first=panel.querySelector('.dua-tools'),box=rect(panel);
  if(rect(first).top-box.top<15)errors.push('Urdu controls touch the top edge');
  for(const header of document.querySelectorAll('.urdu-topic-heading')){
   const title=header.querySelector('h3'),description=header.querySelector('p');
   if(rect(title).top-rect(header).top>2||Math.abs(rect(title).left-rect(description).left)>2)errors.push('Urdu topic heading inherited masthead padding or a horizontal layout');
  }
  if(document.querySelectorAll('.urdu-entry').length!==85)errors.push('Missing Urdu prayers');
 }
 for(const panel of document.querySelectorAll('.reading-preferences')){
  if(!shown(panel))continue;const summary=panel.querySelector(':scope > summary');if(!summary)continue;
  if(parseFloat(getComputedStyle(summary).paddingLeft)<12||parseFloat(getComputedStyle(summary).paddingRight)<12)errors.push('Reading preferences summary has insufficient inset');
 }
 for(const panel of document.querySelectorAll('#homeBackup,.library-backup')){
  if(!shown(panel)||panel.open)continue;
  const summary=panel.querySelector(':scope > summary'),box=rect(panel),label=rect(summary),style=getComputedStyle(summary);
  if(parseFloat(style.paddingLeft)<16||parseFloat(style.paddingRight)<16)errors.push('Bookmark backup label needs consistent side padding');
  if(Math.abs(label.top-box.top-1)>2||Math.abs(box.bottom-label.bottom-1)>2)errors.push('Closed bookmark backup has uneven empty space');
 }
 if(document.documentElement.scrollWidth>innerWidth+1||document.body.scrollWidth>innerWidth+1)errors.push('Horizontal overflow');
 return {errors,width:innerWidth};
}
// Real reader actions: Arabic-only saving, dismissible selection, contrast and completion.
async function checkReaderInteractions(page){
 const check=(condition,message)=>{if(!condition)throw Error(page+': '+message)},$=id=>document.getElementById(id),pause=ms=>new Promise(r=>setTimeout(r,ms));
 if(page==='index.html'){
  $('homeHadithOpen').click();
  const dialog=$('homeHadithPopup'),share=dialog.querySelector('.hadith-share'),download=dialog.querySelector('.hadith-download');
  for(let i=0;i<200&&share.disabled;i++)await pause(50);
  check(!share.disabled,'Daily card PNG must prepare: '+dialog.querySelector('.hadith-share-status').textContent);
  check(!document.querySelector('.hadith-export-copy'),'Export copy must be cleaned up');
  check(dialog.querySelector('.hadith-brand')?.textContent.includes('MuslimDuas')&&dialog.querySelector('.hadith-brand-mark')?.textContent==='✧','Daily card must include the MuslimDuas wordmark and site logo');
  const originalURL=URL.createObjectURL,originalShare=Object.getOwnPropertyDescriptor(navigator,'share'),originalCanShare=Object.getOwnPropertyDescriptor(navigator,'canShare');let file,shared;const prevent=event=>{if(event.target.closest('a[download]'))event.preventDefault()};
  try{
   URL.createObjectURL=blob=>{if(blob instanceof File)file=blob;return originalURL(blob)};
   // Prevent navigation in this check; still exercise the actual download handler.
   document.addEventListener('click',prevent,true);download.click();
   check(file?.type==='image/png','Save image must export a PNG file');
   const bytes=new Uint8Array(await file.slice(0,8).arrayBuffer());check([...bytes].join(',')==='137,80,78,71,13,10,26,10','Export must contain an encoded PNG');
   const bitmap=await createImageBitmap(file);check(bitmap.width>=1000&&bitmap.height>200,'Export must be a high-resolution complete card');bitmap.close();
   Object.defineProperty(navigator,'canShare',{configurable:true,value:data=>!!data.files?.length});Object.defineProperty(navigator,'share',{configurable:true,value:data=>{shared=data;return Promise.resolve()}});share.click();
   check(shared?.files[0]===file,'Native sharing must receive the rendered image, not just a reading link');
   Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>false});file=null;share.click();check(file?.type==='image/png','Unsupported native sharing must fall back to PNG download');
  }finally{
   document.removeEventListener('click',prevent,true);URL.createObjectURL=originalURL;for(const [name,descriptor]of [['share',originalShare],['canShare',originalCanShare]]){if(descriptor)Object.defineProperty(navigator,name,descriptor);else delete navigator[name]}
   dialog.querySelector('.hadith-close-icon').click();
  }
 }

 if(page==='quran.html'){
  const selection=()=>document.querySelector('#quranVerses .is-target');
  const ar=()=>document.querySelector('#quranVerses .quran-arabic-text');
  check(await QuranTajweed.ready(),'Local Tajweed data must validate and load');
  if(!$('showTajweed').checked)$('showTajweed').click();
  const sourcePages=JSON.stringify(QURAN_DATA.pages),marksBefore=JSON.stringify(JSON.parse(localStorage.getItem('muslimduas:quran:v1')).bookmarks);
  let coloured=0;
  for(const verse of QURAN_DATA.verses){const el=document.createElement('span');el.textContent=verse.arabic;QuranTajweed.decorate(el,verse);check(el.textContent===verse.arabic,'Tajweed must preserve every character: '+verse.surah+':'+verse.ayah);coloured+=el.querySelectorAll('.tajweed-token').length}
  check(coloured===60665,'Every published annotation span must render across all 6,236 ayahs');
  const originalText=ar().textContent;$('showTajweed').click();check(!document.querySelector('#quranVerses .tajweed-token'),'Turning colours off must remove annotation markup');check(ar().textContent===originalText,'Plain mode must preserve Arabic');
  check(JSON.parse(localStorage.getItem('muslimduas:quran:v1')).settings.showTajweed===false,'Tajweed choice must persist');
  $('showTajweed').click();await pause(20);check(document.querySelector('#quranVerses .tajweed-token'),'Turning colours back on must repaint the current page');
  check(JSON.stringify(QURAN_DATA.pages)===sourcePages&&QURAN_DATA.pages.length===610,'Tajweed must keep all 610 page boundaries');
  check(JSON.stringify(JSON.parse(localStorage.getItem('muslimduas:quran:v1')).bookmarks)===marksBefore,'Tajweed settings must preserve existing bookmarks');
  check(!document.querySelector('#quranVerses .quran-tajweed-active .name-allah'),'Decorative name highlighting must not override Tajweed');
  check($('quranVerses').classList.contains('quran-arabic-flow'),'Expected Arabic-only test');
  ar().click();check(selection(),'Tapping Arabic must select an ayah');
  const selected=selection(),button=selected.querySelector('.quran-verse-tools button');
  check(button.getClientRects().length&&getComputedStyle(button.parentElement).display!=='none','Arabic-only Save ayah must be visible');
  const reference=selected.dataset.verse,[surah,ayah]=reference.split(':').map(Number);
  button.click();check(JSON.parse(localStorage.getItem('muslimduas:quran:v1')).bookmarks.some(m=>m.type==='verse'&&m.surah===surah&&m.ayah===ayah),'Save ayah must persist the exact Arabic-only ayah');
  check(selection()===selected,'Saving must preserve selection');
  const mobileSave=document.querySelector('[data-reading-action=save]');(mobileSave&&mobileSave.getClientRects().length?mobileSave:$('quranSave')).click();check(!JSON.parse(localStorage.getItem('muslimduas:quran:v1')).bookmarks.some(m=>m.type==='verse'&&m.surah===surah&&m.ayah===ayah),'Main/mobile Save must act on the selected ayah');
  const rgb=color=>color.match(/[\d.]+/g).slice(0,3).map(Number),luminance=c=>rgb(c).map(n=>{n/=255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0),fg=luminance(getComputedStyle(selected.querySelector('.quran-arabic-text')).color),bg=luminance(getComputedStyle(selected).backgroundColor);
  check((Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)>=4.5,'Selected Arabic needs readable contrast');
  for(const token of selected.querySelectorAll('.tajweed-token')){const colour=luminance(getComputedStyle(token).color);check((Math.max(colour,bg)+.05)/(Math.min(colour,bg)+.05)>=3,'Selected Tajweed needs large-text contrast')}
  document.querySelector('.quran-page-heading').click();check(!selection(),'Clicking elsewhere must dismiss selection');
  ar().click();document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));check(!selection(),'Escape must dismiss selection');
  ar().dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));check(selection(),'Arabic must be keyboard selectable');
  $('showTransliteration').click();check($('quranVerses').classList.contains('quran-translation-view'),'Transliteration must still render');ar().click();check(selection(),'Translation view must support Arabic selection');
  check(document.querySelector('#quranVerses .tajweed-token'),'Tajweed must also render with transliteration');
  $('showTransliteration').click();check($('quranVerses').classList.contains('quran-arabic-flow'),'Arabic-only mode must restore');
  for(const ayah of [109,110,110]){ $('quranSurah').value='11';$('quranAyah').value=String(ayah);$('quranGo').click();await pause(80);check(selection()?.id==='ayah-11-'+ayah,'Jump must select the requested ayah, including repeated jumps') }
  document.querySelector('.quran-page-heading').click();check(!selection(),'Jump highlight must dismiss');
  for(const disclosure of document.querySelectorAll('.quran-bookmarks,.quran-source')){
   const summary=disclosure.querySelector(':scope > summary'),box=disclosure.getBoundingClientRect(),label=summary.getBoundingClientRect(),style=getComputedStyle(summary);
   check(parseFloat(style.paddingLeft)>=16&&parseFloat(style.paddingRight)>=16,'Disclosure heading needs padding');
   check(Math.abs(label.top-box.top-1)<2&&Math.abs(box.bottom-label.bottom-1)<2,'Closed disclosure must have even vertical spacing');
   disclosure.open=true;check(document.documentElement.scrollWidth<=innerWidth+1,'Open disclosure must fit viewport');disclosure.open=false;
  }
  const originalParent=$('quranReading').parentElement,originalPage=Number($('quranPage').value),dialog=$('quranFullscreen');
  $('quranFocus').click();await pause(60);check(dialog.open,'Full screen must open a fixed reader');
  const pane=dialog.querySelector('.quran-fullscreen-scroll'),toolbar=dialog.querySelector('.quran-fullscreen-toolbar');
  check($('quranReading').parentElement===pane,'Full screen must reuse the live Quran page');
  check(pane.querySelector('.tajweed-token'),'Tajweed must remain active inside the full-screen reader');
  check(Math.abs(dialog.getBoundingClientRect().height-innerHeight)<2,'Reader must fit the viewport height');
  check(pane.clientHeight>80&&pane.getBoundingClientRect().bottom<=toolbar.getBoundingClientRect().top+1,'Reading area must remain above the controls');
  ar().click();check(selection(),'Arabic-only ayah selection must work in full screen');
  const [selectedSurah,selectedAyah]=selection().dataset.verse.split(':').map(Number),hasMark=()=>JSON.parse(localStorage.getItem('muslimduas:quran:v1')).bookmarks.some(m=>m.type==='verse'&&m.surah===selectedSurah&&m.ayah===selectedAyah),wasSaved=hasMark();
  toolbar.querySelector('[data-reading-action=save]').click();await pause(30);
  check(hasMark()!==wasSaved,'Full-screen save must toggle the exact selected ayah');
  pane.focus();pane.scrollTop=0;await pause(60);pane.scrollTop=100;await pause(60);pane.scrollTop=200;await pause(60);
  if(pane.scrollHeight-pane.clientHeight>200){check(dialog.classList.contains('controls-collapsed'),'Scrolling down must minimize both bars');pane.scrollTop=150;await pause(40);pane.scrollTop=100;await pause(40);check(!dialog.classList.contains('controls-collapsed'),'Scrolling up must restore controls')}
  dialog.querySelector('.quran-reader-options').click();await pause(30);check(!dialog.querySelector('.quran-fullscreen-settings').hidden,'Settings must be available inside the reader');
  $('showTransliteration').click();check($('quranVerses').classList.contains('quran-translation-view'),'Reader settings must affect the live page');$('showTransliteration').click();
  dialog.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));check(dialog.open&&dialog.querySelector('.quran-fullscreen-settings').hidden,'Escape must close settings before leaving the reader');
  toolbar.querySelector('button:last-child').click();await pause(100);check(Number($('quranPage').value)===originalPage+1,'Full-screen next must preserve the page map');
  check(pane.scrollTop<2,'A new page must begin at the top');
  check(dialog.scrollWidth<=innerWidth+1,'Full-screen reader must not overflow horizontally');
  dialog.querySelector('.quran-reader-close').click();await pause(40);check(!dialog.open&&$('quranReading').parentElement===originalParent,'Closing must restore the live reading page');
  check(document.querySelectorAll('#quranReading').length===1,'Reader must never duplicate Quran content');
 }
 if(page==='morning-adhkar.html'){
  const D=window.MORNING_EVENING_DATA,d=new Date(),date=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),ledger=AdhkarProgress.open(date,D.entries),entries=D.entries.filter(e=>D.plans.easy.includes(e.number)&&['morning','both','daily'].includes(e.occasion));
  const mobileDialog=$('adhkarMobileReader');if(mobileDialog.open)mobileDialog.querySelector('.adhkar-mobile-close').click();
  for(const occasion of ['morning','evening','custom','general']){$('adhkarOccasion').value=occasion;$('adhkarOccasion').dispatchEvent(new Event('change'));check(!mobileDialog.open,'Occasion selection must leave plan choices visible: '+occasion);check(document.querySelector('.adhkar-mobile-open').hidden,'Reader shortcut must wait for a plan choice')}
  $('adhkarOccasion').value='morning';$('adhkarOccasion').dispatchEvent(new Event('change'));
  for(const choice of ['medium','hard','easy']){document.querySelector('[data-plan='+choice+']').click();if(innerWidth<=700){check(mobileDialog.open,'Choosing '+choice+' must open the mobile reader');if(choice!=='easy')mobileDialog.querySelector('.adhkar-mobile-close').click()}}
  $('adhkarReset').click();const progress=$('adhkarProgress');
  if(innerWidth<=700){
   const dialog=$('adhkarMobileReader'),pane=dialog.querySelector('.adhkar-mobile-scroll');check(dialog.open,'Selected dhikr must open a mobile reading window');
   const frame=dialog.getBoundingClientRect();check(frame.top===0&&Math.abs(frame.height-innerHeight)<=1&&Math.abs(frame.width-innerWidth)<=1,'Mobile window must fit the viewport');
   check(pane.clientHeight>70&&pane.scrollHeight>pane.clientHeight,'Long Arabic must scroll inside the window');
   const footer=$('adhkarNext').getBoundingClientRect();pane.scrollTop=500;check(Math.abs($('adhkarNext').getBoundingClientRect().top-footer.top)<1,'Scrolling Arabic must not move navigation');
   const size=dialog.querySelector('.adhkar-mobile-size');size.open=true;$('adhkarFontSize').value='64';$('adhkarFontSize').dispatchEvent(new Event('input'));
   check($('adhkarCountHint').getBoundingClientRect().bottom<=innerHeight+1,'Count instructions must remain inside the viewport at large font sizes');
   $('adhkarFontReset').click();size.open=false;
   dialog.querySelector('.adhkar-mobile-close').click();check(!dialog.open&&$('adhkarReading').contains($('adhkarCard')),'Close must return the live card to its page');
   document.querySelector('.adhkar-mobile-open').click();check(dialog.open&&dialog.contains($('adhkarCard')),'Reader must reopen without cloning counters');
  }

  check(progress.getAttribute('aria-valuenow')==='0','New session starts at zero');
  const box=progress.getBoundingClientRect();check(box.height>0&&box.height<=6,'Completion bar must be thin');check(progress.parentElement===$('adhkarCard')&&progress.nextElementSibling.classList.contains('adhkar-card-meta'),'Bar belongs immediately above Dhikr label');
  $('adhkarNext').click();check(progress.getAttribute('aria-valuenow')==='0','Skipping must not count as completion');
  ledger.change(entries[0],'morning',entries[0].repetitions);$('adhkarBack').click();
  check(Number(progress.getAttribute('aria-valuenow'))===Math.round(100/entries.length),'Bar tracks completed entries');
  const fill=progress.firstElementChild.getBoundingClientRect(),track=progress.getBoundingClientRect();check(Math.abs(fill.left-track.left)<1&&fill.width>0&&fill.width<track.width,'Progress fills from the left');
  for(const e of entries)ledger.change(e,'morning',e.repetitions);for(let i=0;i<entries.length;i++)$('adhkarNext').click();
  check(progress.getAttribute('aria-valuenow')==='100'&&!progress.closest('[hidden]'),'Completed session must show 100 percent');
  check(Math.abs(progress.firstElementChild.getBoundingClientRect().width-progress.getBoundingClientRect().width)<1,'100 percent reaches the right side');
  $('adhkarStartAgain').click();check(progress.getAttribute('aria-valuenow')==='0','Restart resets bar');
  // Preferences and Undo are exercised through the real controls and persisted ledger.
  const setOption=(id,value)=>{$(id).checked=value;$(id).dispatchEvent(new Event('change'))};
  setOption('adhkarAutoAdvance',false);$('adhkarReset').click();
  const firstTitle=$('adhkarTitle').textContent;$('adhkarPlus').click();
  check($('adhkarTitle').textContent===firstTitle&&$('adhkarCount').textContent==='1','Auto-advance off must stay on the completed dhikr');
  check(JSON.parse(localStorage.getItem('muslimduas:adhkar:reader-options:v1')).autoAdvance===false,'Auto-advance choice must persist');
  $('adhkarUndo').click();check($('adhkarCount').textContent==='0'&&$('adhkarUndo').disabled,'Undo must reverse the last count once');
  setOption('adhkarAutoAdvance',true);$('adhkarPlus').click();check($('adhkarTitle').textContent!==firstTitle,'Auto-advance on must move to the next dhikr');
  $('adhkarUndo').click();check($('adhkarTitle').textContent===firstTitle&&ledger.count(entries[0],'morning')===0,'Undo after auto-advance must return to the counted dhikr');
  $('adhkarNext').click();$('adhkarPlus').click();$('adhkarPlus').click();$('adhkarMinus').click();$('adhkarUndo').click();check(ledger.count(entries[1],'morning')===2,'Undo must also reverse a mistaken decrement');
  $('adhkarReset').click();
  for(const entry of entries.slice(0,-1))ledger.change(entry,'morning',entry.repetitions);
  const lastEntry=entries.at(-1);ledger.change(lastEntry,'morning',lastEntry.repetitions-1);
  for(let i=1;i<entries.length;i++)$('adhkarNext').click();
  const previousRounds=ledger.view('morning').rounds||0;$('adhkarPlus').click();
  check(!$('adhkarSummary').hidden&&!$('adhkarSummaryUndo').disabled,'Completed session must still offer Undo');
  $('adhkarSummaryUndo').click();check($('adhkarSummary').hidden&&ledger.count(lastEntry,'morning')===lastEntry.repetitions-1,'Undo must restore counters after automatic session reset');
  check((ledger.view('morning').rounds||0)===previousRounds,'Undo must remove the mistaken completed round');
  check(entries.slice(0,-1).every(entry=>ledger.count(entry,'morning')===entry.repetitions),'Undo must preserve the other completed adhkar');
  $('adhkarReset').click();
  // Stub the device API: tests never depend on OS power settings or hold a real wake lock.
  const wakeDescriptor=Object.getOwnPropertyDescriptor(navigator,'wakeLock'),visibilityDescriptor=Object.getOwnPropertyDescriptor(document,'visibilityState');let requests=0,deny=false;const locks=[];
  const fakeWake={request:async type=>{check(type==='screen','Screen-awake must request the screen');requests++;if(deny)throw new Error('device denied');const sentinel=new EventTarget();sentinel.released=false;sentinel.release=async()=>{if(!sentinel.released){sentinel.released=true;sentinel.dispatchEvent(new Event('release'))}};locks.push(sentinel);return sentinel}};
  try{
   Object.defineProperty(navigator,'wakeLock',{configurable:true,value:fakeWake});setOption('adhkarKeepAwake',true);await pause(20);
   check(locks.length===1&&!locks[0].released&&$('adhkarWakeStatus').textContent.includes('is on'),'Screen-awake must acquire and show active state');
   $('adhkarNext').click();await pause(10);check(requests===1,'Changing dhikr must reuse an active lock');
   Object.defineProperty(document,'visibilityState',{configurable:true,value:'hidden'});document.dispatchEvent(new Event('visibilitychange'));await pause(10);check(locks[0].released,'Backgrounding must release screen-awake');
   Object.defineProperty(document,'visibilityState',{configurable:true,value:'visible'});document.dispatchEvent(new Event('visibilitychange'));await pause(20);check(locks.length===2&&!locks[1].released,'Returning must reacquire screen-awake');
   if(innerWidth<=700){mobileDialog.querySelector('.adhkar-mobile-close').click();await pause(10);check(locks.at(-1).released,'Closing reader must release screen-awake');document.querySelector('.adhkar-mobile-open').click();await pause(20);check(!locks.at(-1).released,'Reopening reader must honour the awake preference')}
   window.dispatchEvent(new Event('pagehide'));await pause(10);check(locks.at(-1).released,'Leaving the page must release screen-awake');
   window.dispatchEvent(new Event('pageshow'));await pause(20);check(!locks.at(-1).released,'Restoring the page must honour the awake preference');
   setOption('adhkarKeepAwake',false);await pause(10);check(locks.every(lock=>lock.released),'Turning screen-awake off must release its lock');
   deny=true;setOption('adhkarKeepAwake',true);await pause(20);check($('adhkarWakeStatus').textContent.includes('could not'),'Device denial must show a readable status without breaking counts');
   Object.defineProperty(navigator,'wakeLock',{configurable:true,value:undefined});document.dispatchEvent(new Event('visibilitychange'));check($('adhkarKeepAwake').disabled&&$('adhkarWakeStatus').textContent.includes('unavailable'),'Unsupported browsers must show the unavailable state');
  }finally{
   if(visibilityDescriptor)Object.defineProperty(document,'visibilityState',visibilityDescriptor);else delete document.visibilityState;
   if(wakeDescriptor)Object.defineProperty(navigator,'wakeLock',wakeDescriptor);else delete navigator.wakeLock;
   setOption('adhkarKeepAwake',false);setOption('adhkarAutoAdvance',true);$('adhkarReset').click();
  }

 }
 return true;
}

(async()=>{
 let browser,server,ws,profile;const pending=new Map();let sequence=0,stderr='',views=0,proved=false;
 try{
  const candidates=[process.env.CHROME_BIN,'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].filter(Boolean),chrome=candidates.find(p=>fs.existsSync(p));
  if(!chrome)throw Error('Chrome/Chromium was not found. Set CHROME_BIN to its executable path.');
  server=http.createServer((req,res)=>{
   let file;try{file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname))}catch{res.writeHead(400).end();return}
   if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}
   fs.stat(file,(error,stat)=>{if(error||!stat.isFile()){res.writeHead(404).end();return}res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res)});
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port;
  profile=fs.mkdtempSync(path.join(os.tmpdir(),'muslimduas-spacing-'));
  browser=spawn(chrome,['--headless=new','--no-first-run','--no-default-browser-check','--disable-extensions','--remote-debugging-address=127.0.0.1','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','pipe']});
  browser.stderr.on('data',data=>{stderr=(stderr+data).slice(-4096)});
  let launchError;browser.on('error',error=>{launchError=error});
  const portFile=path.join(profile,'DevToolsActivePort');
  for(let i=0;i<200&&!fs.existsSync(portFile);i++){if(launchError)throw launchError;if(browser.exitCode!==null)throw Error('Chrome exited: '+stderr);await pause(50)}
  if(!fs.existsSync(portFile))throw Error('Chrome did not start: '+stderr);
  const port=fs.readFileSync(portFile,'utf8').split('\n')[0],tabs=await(await fetch('http://127.0.0.1:'+port+'/json')).json();
  ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject});
  ws.onmessage=event=>{const message=JSON.parse(event.data),request=pending.get(message.id);if(!request)return;pending.delete(message.id);clearTimeout(request.timer);if(message.error)request.reject(Error(JSON.stringify(message.error)));else request.resolve(message.result)};
  const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++sequence,timer=setTimeout(()=>{pending.delete(id);reject(Error('Browser request timed out: '+method))},15000);pending.set(id,{resolve,reject,timer});ws.send(JSON.stringify({id,method,params}))});
  const evaluate=async expression=>{const result=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(result.exceptionDetails)throw Error(JSON.stringify(result.exceptionDetails));return result.result.value};
  await send('Page.enable');await send('Network.enable');await send('Network.setCacheDisabled',{cacheDisabled:true});await send('Network.setBypassServiceWorker',{bypass:true});
  for(const width of process.env.READER_CHECK_WIDTHS?process.env.READER_CHECK_WIDTHS.split(',').map(Number):[320,390,700,768,1440]){
   await send('Emulation.setDeviceMetricsOverride',{width,height:width===320?568:width===390?844:width===700?390:1000,deviceScaleFactor:1,mobile:width<600});
   for(const test of cases){
    if(process.env.READER_CHECK_PAGES&&!process.env.READER_CHECK_PAGES.split(',').includes(test.page))continue;
    const before=await evaluate('performance.timeOrigin');await send('Page.navigate',{url:base+'/'+test.page});let ready=false;
    for(let i=0;i<200;i++){if(await evaluate(`performance.timeOrigin!==${before}&&location.pathname===${JSON.stringify('/'+test.page)}&&document.readyState==='complete'&&typeof SiteTheme!=='undefined'`)){ready=true;break}await pause(50)}
    assert(ready,'Page did not load: '+test.page);if(test.page==='morning-adhkar.html')assert(await evaluate("!document.getElementById('adhkarMobileReader').open"),'Occasion page must show plan selection before its reader');await evaluate('document.fonts.ready');await pause(100);
    for(const theme of ['light','dark']){
     await evaluate(`SiteTheme.set('${theme}')`);
     if(!proved&&test.page==='urdu-duas.html'){
      await evaluate(`(()=>{const style=document.createElement('style');style.id='spacing-regression-probe';style.textContent='#urdu.dua-category{padding:0!important}#urdu .urdu-topic-heading{display:flex;padding:20px 5%;min-height:110px}';document.head.append(style)})()`);
      const broken=await evaluate('('+measure.toString()+')('+JSON.stringify(test)+')');
      await evaluate(`document.getElementById('spacing-regression-probe').remove()`);
      assert(broken.errors.some(e=>e.includes('#urdu: needs')),'Regression guard failed to catch removed outer padding');
      assert(broken.errors.some(e=>e.includes('masthead')),'Regression guard failed to catch inherited masthead spacing');
      proved=true;
      console.log('PASS regression guard catches removed panel padding and inherited masthead spacing');
     }
     const result=await evaluate('('+measure.toString()+')('+JSON.stringify(test)+')');
     assert(result.width<=width+1,test.page+' '+theme+' inflated the '+width+'px viewport');
     assert(!result.errors.length,test.page+' '+width+'px '+theme+':\n'+result.errors.slice(0,10).join('\n')+(result.errors.length>10?'\n… '+result.errors.length+' spacing failures':''));views++;
     if(['index.html','quran.html','morning-adhkar.html'].includes(test.page))await evaluate('('+checkReaderInteractions.toString()+')('+JSON.stringify(test.page)+')');
    }
   }
   console.log('PASS '+width+'px: panel insets, card gaps, heading alignment and both themes');
  }
  if(!process.env.READER_CHECK_PAGES||process.env.READER_CHECK_PAGES.split(',').includes('quran.html'))for(const mode of ['unavailable','invalid']){
   const injection=await send('Page.addScriptToEvaluateOnNewDocument',{source:`window.__realTajweedFetch=window.fetch.bind(window);window.fetch=async(...args)=>{if(String(args[0]).includes('/quran/tajweed/spans.json')){if(${JSON.stringify(mode)}==='unavailable')throw Error('offline test');const response=await window.__realTajweedFetch(...args),data=await response.json();data.verses[0].spans[0][1]=100000;return new Response(JSON.stringify(data),{status:200})}return window.__realTajweedFetch(...args)}`});
   await send('Page.navigate',{url:base+'/quran.html'});let failed=false;
   for(let i=0;i<200;i++){if(await evaluate("document.getElementById('quranTajweedStatus')?.textContent.includes('could not load')")){failed=true;break}await pause(30)}
   assert(failed,'Fallback must report '+mode+' annotation data');
   assert(await evaluate("!document.getElementById('showTajweed').checked&&[...document.querySelectorAll('#quranVerses .quran-verse')].every(e=>{const v=QURAN_DATA.verses.find(v=>v.surah+':'+v.ayah===e.dataset.verse),text=e.querySelector('.quran-arabic-text').textContent;return text.length&&v.arabic.endsWith(text)})&&!document.querySelector('#quranVerses .tajweed-token')"),'Failed data must keep original Arabic readable');
   await evaluate("window.fetch=window.__realTajweedFetch;document.getElementById('showTajweed').click()");
   assert(await evaluate("QuranTajweed.ready()"),'Retry must load verified local colours');
   assert(await evaluate("!!document.querySelector('#quranVerses .tajweed-token')"),'Retry must repaint colours');
   await send('Page.removeScriptToEvaluateOnNewDocument',{identifier:injection.identifier});
   console.log('PASS Tajweed '+mode+' data fallback and retry');
  }
  console.log('PASS '+views+' responsive views.');
 }finally{
  for(const request of pending.values())clearTimeout(request.timer);
  ws?.close();
  if(browser&&browser.exitCode===null){browser.kill();await Promise.race([new Promise(resolve=>browser.once('exit',resolve)),pause(1500)]);if(browser.exitCode===null)browser.kill('SIGKILL')}
  if(server){server.closeAllConnections();await new Promise(resolve=>server.close(resolve))}
  if(profile)fs.rmSync(profile,{recursive:true,force:true,maxRetries:5,retryDelay:100});
 }
})().catch(error=>{console.error(error.message);process.exitCode=1});
