/* Shared text preferences. Existing per-page defaults stay in effect until changed. */
(() => {
 'use strict';
 if(window.ReadingPreferences)return;
 const key='muslimduas:reading-preferences:v1',defaults={version:1,arabic:null,translation:null,spacing:'default',english:'default',urdu:'default',transliteration:'default'};
 const normalize=value=>{const out={...defaults};if(!value||typeof value!=='object')return out;for(const [name,min,max]of [['arabic',20,64],['translation',14,26]])if(Number.isInteger(value[name])&&value[name]>=min&&value[name]<=max)out[name]=value[name];if(['default','compact','comfortable','spacious'].includes(value.spacing))out.spacing=value.spacing;for(const name of ['english','urdu','transliteration'])if(['default','show','hide'].includes(value[name]))out[name]=value[name];return out};
 function read(){try{return normalize(JSON.parse(localStorage.getItem(key)))}catch{return {...defaults}}}
 let prefs=read(),syncing=false,status,panel;const controls={},root=document.documentElement;
 function attributes(){for(const name of ['arabic','translation','spacing','english','urdu','transliteration']){const value=prefs[name];if(value!==null&&value!=='default')root.setAttribute('data-rp-'+name,String(value));else root.removeAttribute('data-rp-'+name)}for(const name of ['arabic','translation']){if(prefs[name]!==null)root.style.setProperty('--reading-'+name+'-size',prefs[name]+'px');else root.style.removeProperty('--reading-'+name+'-size')}}
 attributes(); // Runs in the head so saved font sizes apply before reading text is painted.
 function save(next){prefs=normalize({...prefs,...next});let saved=true;try{localStorage.setItem(key,JSON.stringify(prefs))}catch{saved=false}apply();if(status)status.textContent=saved?'Reading preferences saved on this browser.':'Your changes apply here, but this browser cannot save them.';document.dispatchEvent(new CustomEvent('readingpreferenceschange',{detail:{...prefs}}))}
 const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
 const legacySizes={'quranSize':'quranSizeLabel','collectionSize':'collectionSizeValue','adhkarFontSize':'adhkarFontValue','arabicDuaSize':'arabicDuaSizeValue','urduSize':'urduSizeValue','quranicDuaSize':null,'fortressSize':null,'heartSize':null};
 function syncLegacy(){syncing=true;try{if(prefs.arabic!==null)for(const id of Object.keys(legacySizes)){const input=document.getElementById(id);if(!input)continue;input.min=20;input.max=64;input.step=1;input.value=prefs.arabic;const output=document.getElementById(legacySizes[id])||input.parentElement.querySelector('output');if(output)output.textContent=prefs.arabic+(id==='quranSize'?'':' px')}
  window.QuranTranslations?.applyLanguagePreferences(prefs);let quranDefaults={};try{quranDefaults=JSON.parse(localStorage.getItem('muslimduas:quran:v1'))?.settings||{}}catch{}for(const [name,id]of [['english','showEnglish'],['urdu','showUrdu'],['transliteration','showTransliteration']]){if(window.QuranTranslations&&name!=='transliteration')continue;const checkbox=document.getElementById(id),checked=prefs[name]==='default'?quranDefaults[id]===true:prefs[name]==='show';if(checkbox&&checkbox.checked!==checked){checkbox.checked=checked;checkbox.dispatchEvent(new CustomEvent('change',{bubbles:true,detail:{readingPreferences:true}}))}}
 }finally{syncing=false}}
 const disclosureState=new WeakMap();
 function language(text){const ar=(text.match(/[\u0600-\u06ff]/g)||[]).length,latin=(text.match(/[a-z]/ig)||[]).length;return ar>latin?'urdu':'english'}
 function decorate(){
  const textSelectors='.dua-meaning,[data-kind="meaning"]>p,#adhkarMeaning,.quran-translation:not(:has(small:first-child:last-child))';
  for(const e of document.querySelectorAll(textSelectors)){if(e.classList.contains('quran-translation')&&e.querySelector('small')?.textContent==='Transliteration')e.dataset.readingLanguage='transliteration';else if(e.classList.contains('quran-translation')&&e.lang)e.dataset.readingLanguage=e.lang==='ur'?'urdu':e.lang==='en'?'english':e.lang;else e.dataset.readingLanguage=e.lang==='ur'?'urdu':language(e.textContent);e.classList.add('reading-translation-text');const heading=e.previousElementSibling;if(heading?.matches('h3,h4')&&/translation|meaning/i.test(heading.textContent))heading.dataset.readingLanguage=e.dataset.readingLanguage}
  for(const e of document.querySelectorAll('.dua-transliteration,.adhkar-reading-help')){
   const summary=e.querySelector(':scope>summary');if(!summary)continue;let name;if(/transliteration/i.test(summary.textContent)){name='transliteration';e.dataset.readingLanguage=name;for(const p of e.querySelectorAll(':scope>p'))p.classList.add('reading-translation-text')}
   else if(/translation|meaning/i.test(summary.textContent)||e.dataset.kind==='meaning'){for(const p of e.querySelectorAll(':scope>p')){p.dataset.readingLanguage=language(p.textContent);p.classList.add('reading-translation-text')}const langs=[...new Set([...e.querySelectorAll(':scope>p')].map(p=>p.dataset.readingLanguage))];if(langs.length===1){name=langs[0];e.dataset.readingLanguage=name}}
   if(!name)continue;const previous=disclosureState.get(e)||{original:e.open,choice:'default'},choice=prefs[name];if(choice!==previous.choice){if(choice==='show')e.open=true;else if(choice==='default')e.open=previous.original}disclosureState.set(e,{...previous,choice});
  }
  for(const e of document.querySelectorAll('.fortress-entry>p:not(.fortress-arabic):not(.fortress-meta):not(.fortress-reference),.story-article .card>p,.story-article .card>ul,.story-article .card>ol,.hanafi-content .guide-step-copy>p:not(.hanafi-arabic):not(.guide-inline-formula)'))e.classList.add('reading-prose-text');
  // Fortress source paragraphs are unlabelled. Recognise standalone romanised
  // prayers and their immediately following meaning; leave other narration alone.
  for(const e of document.querySelectorAll('.fortress-entry>p.reading-prose-text')){
   const text=e.textContent,english=/\b(the|and|with|for|from|praise|there|you|your|who|none|has|say|lord|his|our|have|this|these|which|recite|whoever|prophet)\b/i.test(text),roman=/[āīūḥṣṭḍẓ]|(?:aa|ee|oo)|\b(?:allahumma|bismillah|subhan|alhamdu|laa|astaghfir|aoodhu)\b/i.test(text);
   if(roman&&!english){e.dataset.readingLanguage='transliteration';const next=e.nextElementSibling;if(next?.matches('p.reading-prose-text')&&!/^(?:Reference:|Whoever|Recite|Repeat|The Prophet|When |One |Note:|[([])/i.test(next.textContent))next.dataset.readingLanguage='english'}
  }
 }
 function syncControls(){for(const name of ['arabic','translation'])if(controls[name]){controls[name].value=prefs[name]??(name==='arabic'?(matchMedia('(max-width:600px)').matches?32:36):16);controls[name].nextElementSibling.textContent=prefs[name]===null?'Page default':prefs[name]+' px'}for(const name of ['spacing','english','urdu','transliteration'])if(controls[name])controls[name].value=prefs[name]}
 function apply(){attributes();if(!document.body)return;syncLegacy();decorate();syncControls()}
 function reset(){
  prefs={...defaults};try{localStorage.removeItem(key);for(const k of ['muslimduas:dua-collections:size','muslimduas:urdu-size','muslimduas:adhkar:arabic-size','muslimduas:arabic-duas:size','muslimduas:quranic-duas:size','muslimduas:fortress:size','muslimduas:heart:size'])localStorage.removeItem(k)}catch{}
  attributes();syncing=true;try{for(const bar of document.querySelectorAll('[data-reading-size],.arabic-size-control,.adhkar-font-control'))bar.querySelector('button')?.click();document.getElementById('urduSizeReset')?.click();document.dispatchEvent(new Event('readingpreferencesreset'))}finally{syncing=false}apply();if(status)status.textContent='Original reading defaults restored. Bookmarks, notes and progress are kept.';
 }
 function init(){
  const file=window.LibraryRoute?.kind||location.pathname.split('/').pop(),isStory=document.body.classList.contains('story-detail-page');
  const eligible=['hanafi-prayer-guide.html','duas.html','dua-collection.html','fortress.html','morning-evening.html','dhikr.html','quran.html','publication.html'];
  const home=document.body.classList.contains('landing-home'),saved=file==='bookmarks.html'||file==='offline.html';
  if(home||saved||eligible.includes(file)||isStory){
   panel=node('details',undefined,'reading-preferences');panel.id='readingPreferences';panel.append(node('summary','Reading preferences'));const content=node('div',undefined,'reading-preferences-content'),intro=node('p','Make reading comfortable. These choices follow you across text reading pages on this browser.','feature-help'),grid=node('div',undefined,'reading-preferences-grid');
   for(const [name,title,min,max]of [['arabic','Arabic / Urdu text size',20,64],['translation','Translation / story text size',14,26]]){const label=node('label',title),input=node('input'),out=node('output');input.type='range';input.min=min;input.max=max;input.step=1;input.id='readingPreference-'+name;label.htmlFor=input.id;out.htmlFor=input.id;input.oninput=()=>save({[name]:+input.value});controls[name]=input;label.append(input,out);grid.append(label)}
   for(const [name,title,options]of [['spacing','Line spacing',[['default','Page default'],['compact','Compact'],['comfortable','Comfortable'],['spacious','Spacious']]],['english','English translation',[['default','Page default'],['show','Show'],['hide','Hide']]],['urdu','Urdu translation (where supplied)',[['default','Page default'],['show','Show'],['hide','Hide']]],['transliteration','Transliteration',[['default','Page default'],['show','Show'],['hide','Hide']]]]){const label=node('label',title),select=node('select');select.id='readingPreference-'+name;label.htmlFor=select.id;for(const [value,title]of options){const o=node('option',title);o.value=value;select.append(o)}select.onchange=()=>save({[name]:select.value});controls[name]=select;label.append(select);grid.append(label)}
   const actions=node('div',undefined,'feature-actions'),resetButton=node('button','Restore reading defaults');resetButton.type='button';resetButton.onclick=reset;actions.append(resetButton);status=node('p',undefined,'feature-help');status.setAttribute('role','status');status.setAttribute('aria-live','polite');content.append(intro,grid,node('p','Language choices affect supplied translations and transliterations. Source references stay visible. Original scanned book pages keep their printed layout; use the reader’s View controls to zoom.','feature-help'),actions,status);panel.append(content);
   const anchor=home?document.getElementById('homeBackup'):saved?document.getElementById('bookmarkGroups')||document.getElementById('offlineItems'):document.querySelector('.favourite-reading-bar');
   if(home)anchor?.before(panel);else if(saved)anchor?.before(panel);else if(anchor)anchor.after(panel);else (document.querySelector('main .section-banner')||document.querySelector('main'))?.after(panel);
   // Keep the panel inside main when a page has no banner or favourites bar.
   if(panel.isConnected&&!panel.closest('main'))document.querySelector('main')?.prepend(panel);
  }
  apply();
  document.addEventListener('input',event=>{if(syncing||!Object.hasOwn(legacySizes,event.target.id))return;save({arabic:+event.target.value})});
  document.addEventListener('change',event=>{if(syncing||event.target.closest('#quranTranslationPicker'))return;const name=({showEnglish:'english',showUrdu:'urdu',showTransliteration:'transliteration'})[event.target.id];if(name)save({[name]:event.target.checked?'show':'hide'})});
  document.addEventListener('click',event=>{if(syncing)return;const b=event.target.closest('button');if(b&&(b.closest('[data-reading-size]')||['collectionSizeReset','adhkarFontReset','arabicDuaSizeReset','urduSizeReset'].includes(b.id))&&b.type!=='range'&&!b.closest('.reading-preferences')){prefs.arabic=null;try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}apply()}});
  let pending=false;new MutationObserver(records=>{if(pending||!records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&!n.closest?.('.reading-preferences,.recently-viewed'))))return;pending=true;requestAnimationFrame(()=>{pending=false;decorate()})}).observe(document.body,{childList:true,subtree:true});
  window.addEventListener('storage',event=>{if(event.key===key||event.key===null){prefs=read();apply()}});window.addEventListener('pageshow',()=>{prefs=read();apply()});
  for(const nav of document.querySelectorAll('.site-footer-inner>div:last-child nav')){const a=node('a','Reading preferences');a.href='./bookmarks.html#readingPreferences';nav.append(a)}
  if(location.hash==='#readingPreferences'&&panel){panel.open=true;requestAnimationFrame(()=>panel.scrollIntoView({block:'start'}))}
 }
 window.ReadingPreferences={key,get:()=>({...prefs}),set:save,reset};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
