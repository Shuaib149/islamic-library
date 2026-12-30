/* One live Quran reader, with fixed controls and an independently scrolling page. */
(() => {
 'use strict';
 const $=id=>document.getElementById(id),reading=$('quranReading');
 if(!reading)return;
 const node=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
 const button=(label,action,icon)=>{const b=node('button');b.type='button';b.setAttribute('aria-label',label);if(icon){b.append(node('span','quran-reader-icon',icon),node('span','quran-reader-label',label))}else b.textContent=label;b.onclick=action;return b};
 const dialog=node('dialog','quran-fullscreen');dialog.id='quranFullscreen';dialog.setAttribute('aria-label','Quran reader');
 const top=node('div','quran-fullscreen-top'),exit=button('Close reader',close,'←'),title=button('Jump to page',()=>settings('jump')),options=button('Reading settings',()=>settings('display'),'⚙');
 title.className='quran-reader-location';exit.className='quran-reader-close';options.className='quran-reader-options';
 const heading=node('strong'),pageLabel=node('small');title.append(heading,pageLabel);title.firstChild.remove();top.append(exit,title,options);
 const scroll=node('div','quran-fullscreen-scroll');scroll.tabIndex=0;scroll.setAttribute('aria-label','Quran reading page');
 const panel=node('section','quran-fullscreen-settings quran-content');panel.hidden=true;panel.setAttribute('aria-label','Reader settings and search');
 const done=button('Return to reading',()=>hideSettings());done.className='quran-settings-done';panel.append(done);
 const status=node('p','quran-reader-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const toolbar=node('div','quran-fullscreen-toolbar');toolbar.setAttribute('role','toolbar');toolbar.setAttribute('aria-label','Quran reading controls');
 const prev=button('Previous',()=>navigate(-1),'‹'),save=button('Save',()=>{$('quranSave').click();status.textContent=$('quranMessage').textContent;sync()},'☆'),search=button('Search',()=>settings('search'),'⌕'),jump=button('Jump to',()=>settings('jump'),'↗'),next=button('Next',()=>navigate(1),'›');
 save.dataset.readingAction='save';toolbar.append(prev,save,search,jump,next);dialog.append(top,scroll,panel,status,toolbar);document.body.append(dialog);
 const dock=node('div','mobile-reading-controls quran-reader-launcher');dock.setAttribute('role','region');dock.setAttribute('aria-label','Reading controls');
 for(const [label,action,run] of [['← Previous','previous',()=>navigate(-1)],['☆ Save','save',()=>{$('quranSave').click();sync()}],['⛶ Full screen','fullscreen',open],['Next →','next',()=>navigate(1)]]){const b=button(label,run);b.dataset.readingAction=action;dock.append(b)}
 document.body.append(dock);
 const media=matchMedia('(max-width:700px), (max-height:500px) and (pointer:coarse)');
 let moved=[],returnFocus,bodyTop=0,windowTop=0,lastY=0,anchorY=0,lastDirection=0,lastPage='',settingsTrigger,keyboardNavigation=false;
 function move(el,parent){const marker=document.createComment('Quran reader original position');el.before(marker);moved.push([el,marker]);parent.append(el)}
 function open(){
  if(dialog.open)return;
  returnFocus=document.activeElement;bodyTop=document.body.scrollTop;windowTop=window.scrollY;
  move(reading,scroll);move(document.querySelector('.quran-controls'),panel);move(document.querySelector('.quran-search'),panel);
  document.body.classList.add('quran-fullscreen-open');dialog.showModal();sync();reset();exit.focus({preventScroll:true});
  document.dispatchEvent(new CustomEvent('readingmodechange',{detail:{active:true}}));
 }
 function close(){if(dialog.open)dialog.close()}
 dialog.addEventListener('close',()=>{
  hideSettings(false);for(const [el,marker] of moved)marker.replaceWith(el);moved=[];
  document.body.classList.remove('quran-fullscreen-open');sync();document.body.scrollTop=bodyTop;window.scrollTo({top:windowTop,behavior:'instant'});
  if(returnFocus?.isConnected&&returnFocus.getClientRects().length)returnFocus.focus({preventScroll:true});
  document.dispatchEvent(new CustomEvent('readingmodechange',{detail:{active:false}}));
 });
 function reset(){scroll.scrollTop=0;lastY=anchorY=lastDirection=0;dialog.classList.remove('controls-collapsed')}
 function navigate(delta){const source=$(delta<0?'quranPrev':'quranNext');if(!source.disabled){source.click();hideSettings(false);reset()}}
 function settings(kind){
  settingsTrigger=document.activeElement;dialog.classList.remove('controls-collapsed');panel.hidden=false;title.setAttribute('aria-expanded','true');options.setAttribute('aria-expanded','true');
  const searchPanel=panel.querySelector('.quran-search');searchPanel.open=kind==='search';
  requestAnimationFrame(()=>{const input=$(kind==='search'?'quranQuery':kind==='jump'?'quranPage':$('showTajweed')?'showTajweed':'quranSize');input.focus();input.scrollIntoView({block:'center'})});
 }
 function hideSettings(focus=true){panel.hidden=true;title.setAttribute('aria-expanded','false');options.setAttribute('aria-expanded','false');if(focus&&settingsTrigger?.isConnected)settingsTrigger.focus({preventScroll:true})}
 dialog.addEventListener('keydown',e=>{if(e.key==='Tab')keyboardNavigation=true;if(e.key==='Escape'&&!panel.hidden){e.preventDefault();e.stopPropagation();hideSettings()}});
 dialog.addEventListener('pointerdown',()=>{keyboardNavigation=false});
 panel.addEventListener('click',e=>{if(e.target.closest('#quranGo,#quranPageGo,#quranResults a')){hideSettings(false);reset();scroll.focus({preventScroll:true})}});
 scroll.addEventListener('scroll',()=>{
  const y=Math.max(0,scroll.scrollTop),delta=y-lastY;lastY=y;if(Math.abs(delta)<1)return;
  const direction=Math.sign(delta);if(direction!==lastDirection){anchorY=y;lastDirection=direction}
  if(y<16||direction<0&&anchorY-y>12)dialog.classList.remove('controls-collapsed');
  else if(direction>0&&y>60&&y-anchorY>24&&panel.hidden&&!(keyboardNavigation&&toolbar.contains(document.activeElement)))dialog.classList.add('controls-collapsed');
 },{passive:true});
 // Keyboard users keep every action visible while moving through the controls.
 toolbar.addEventListener('focusin',()=>dialog.classList.remove('controls-collapsed'));
 let swipe;
 scroll.addEventListener('touchstart',event=>{
  if(event.touches.length!==1||event.target.closest('a,button,input,select,textarea')||window.visualViewport?.scale>1.05){swipe=null;return}
  swipe={x:event.touches[0].clientX,y:event.touches[0].clientY,at:Date.now()};
 },{passive:true});
 scroll.addEventListener('touchend',event=>{
  if(!swipe)return;const start=swipe;swipe=null;const touch=event.changedTouches[0],dx=touch.clientX-start.x,dy=touch.clientY-start.y;
  if(Math.abs(dx)>=65&&Math.abs(dx)>Math.abs(dy)*1.5&&Date.now()-start.at<1200)navigate(dx<0?1:-1);
 },{passive:true});
 scroll.addEventListener('touchcancel',()=>{swipe=null},{passive:true});
 function sync(){
  const page=Number($('quranPage').value),data=window.QURAN_DATA,p=data.pages[page-1],first=data.verses[p.start],last=data.verses[p.end];
  heading.textContent=first.surah+'. '+data.surahs[first.surah-1].name+(last.surah!==first.surah?' / '+data.surahs[last.surah-1].name:'');
  pageLabel.textContent='Page '+page+' of '+data.pages.length;
  if(lastPage!==String(page)){lastPage=String(page);if(dialog.open){reset();status.textContent='';requestAnimationFrame(()=>{const selected=reading.querySelector('.is-target');if(selected)selected.scrollIntoView({block:'start'})})}}
  const saved=$('quranSave').getAttribute('aria-pressed')==='true';save.setAttribute('aria-pressed',String(saved));save.setAttribute('aria-label',$('quranSave').textContent);save.querySelector('.quran-reader-icon').textContent=saved?'★':'☆';
  prev.disabled=$('quranPrev').disabled;next.disabled=$('quranNext').disabled;
  dock.hidden=!media.matches||dialog.open;document.body.classList.toggle('has-mobile-reading-controls',!dock.hidden);
  for(const [action,source] of [['previous','quranPrev'],['next','quranNext'],['save','quranSave']]){const b=dock.querySelector('[data-reading-action='+action+']');b.disabled=$(source).disabled;if(action==='save'){b.textContent=saved?'★ Saved':'☆ Save';b.setAttribute('aria-label',$(source).textContent)}}
 }
 let scheduled=false;new MutationObserver(()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;sync()})}}).observe($('quranSave'),{childList:true,attributes:true,attributeFilter:['aria-pressed']});
 new MutationObserver(sync).observe($('quranPageNumber'),{childList:true});media.addEventListener('change',sync);
 function viewport(){const v=visualViewport;document.documentElement.style.setProperty('--reading-visible-height',(v&&v.scale===1?v.height:innerHeight)+'px')}
 window.visualViewport?.addEventListener('resize',viewport);window.addEventListener('resize',viewport);
 new ResizeObserver(()=>document.documentElement.style.setProperty('--mobile-reading-bar-height',dock.hidden?'0px':dock.getBoundingClientRect().height+'px')).observe(dock);
 window.QuranFullscreen={open,close};$('quranFocus').textContent='Full screen';$('quranFocus').onclick=open;viewport();sync();
})();
