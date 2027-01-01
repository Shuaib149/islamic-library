/* Homepage only. UTC epoch slots turn over at 00:00 and 12:00 GMT. */
(() => {
  'use strict';
  const trigger = document.getElementById('homeHadithOpen');
  const entries = ['hisn-256', 'hisn-257', 'hisn-258', 'hisn-259', 'hisn-260', 'hisn-263']
    .map(id => window.FORTRESS_DATA?.entries.find(entry => entry.id === id));
  if (!trigger || entries.some(entry => !entry) || !window.HTMLDialogElement) {
    if (trigger) trigger.hidden = true;
    return;
  }
  const period = 12 * 60 * 60 * 1000;
  const storageKey = 'muslimduas:home-hadith:dismissed';
  const dialog = document.createElement('dialog');
  dialog.id = 'homeHadithPopup';
  dialog.setAttribute('aria-labelledby', 'homeHadithTitle');
  dialog.setAttribute('aria-describedby', 'homeHadithMeaning');
  dialog.innerHTML = `<div class="hadith-card">
    <button class="hadith-close-icon" data-card-export-ignore type="button" aria-label="Close hadith popup" autofocus>×</button>
    <h2 class="hadith-eyebrow" id="homeHadithTitle">HADITH OF THE DAY</h2>
    <div class="hadith-ornament" aria-hidden="true">✦</div>
    <p class="hadith-arabic" lang="ar" dir="rtl"></p>
    <p class="hadith-meaning" id="homeHadithMeaning"></p>
    <p class="hadith-reference"><span></span> · <a target="_blank" rel="noopener">Read the narration and reference ↗</a></p>
    <div class="hadith-actions" data-card-export-ignore><a>Explore remembrance →</a><button type="button">Continue reading</button></div>
    <p class="hadith-footnote">A quiet moment of remembrance.<span data-card-export-ignore><br>New message at noon and midnight GMT.</span></p>
    <div class="hadith-brand" aria-label="MuslimDuas — muslimduas.com"><span class="hadith-brand-mark" aria-hidden="true">✧</span><span>MuslimDuas<small>muslimduas.com</small></span></div>
    </div><div class="hadith-gold-rule" aria-hidden="true"></div>`;
  document.body.append(dialog);
  // Prepare a full-height snapshot before the user taps Share, keeping iOS user activation.
  const shareTools=document.createElement('div');shareTools.className='hadith-share-tools';shareTools.dataset.cardExportIgnore='';
  shareTools.innerHTML='<button type="button" class="hadith-share" disabled>Share card</button><button type="button" class="hadith-download" disabled>Save image</button><p class="hadith-share-status" role="status">Preparing your card…</p>';
  dialog.append(shareTools);
  const shareButton=shareTools.querySelector('.hadith-share'),downloadButton=shareTools.querySelector('.hadith-download'),shareStatus=shareTools.querySelector('.hadith-share-status');
  let imageFile=null,imageRun=0,rendererPromise=null,resizeTimer;
  function renderer(){if(window.htmlToImage)return Promise.resolve(window.htmlToImage);if(!rendererPromise)rendererPromise=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='./vendor/html-to-image-2.3.94.js';script.onload=()=>resolve(window.htmlToImage);script.onerror=()=>{script.remove();rendererPromise=null;reject(Error('The image tools could not load. Please reconnect and try again.'))};document.head.append(script)});return rendererPromise}
  async function prepareCard(){
    if(!dialog.open)return;const run=++imageRun;imageFile=null;shareButton.disabled=downloadButton.disabled=true;shareStatus.textContent='Preparing your card…';
    let clone;
    try{
      const image=await renderer();await document.fonts.ready;
      if(run!==imageRun||!dialog.open)return;
      // A detached full-height copy preserves this card's computed typography and colours,
      // including name colouring, instead of redrawing the quotation with different fonts.
      clone=document.createElement('div');clone.id='homeHadithPopup';clone.className='hadith-export-copy';clone.setAttribute('aria-hidden','true');clone.inert=true;
      for(const child of dialog.children)if(!child.hasAttribute('data-card-export-ignore'))clone.append(child.cloneNode(true));
      // Remove popup-only content before measuring, so both export paths have no empty gaps.
      clone.querySelectorAll('[data-card-export-ignore]').forEach(node=>node.remove());
      const width=dialog.getBoundingClientRect().width;
      Object.assign(clone.style,{position:'fixed',left:'-10000px',top:'0',width:width+'px',height:'auto',maxHeight:'none',overflow:'visible',margin:'0',animation:'none',transform:'none',boxShadow:'none',scrollbarGutter:'auto'});
      for(const child of clone.children){const original=dialog.querySelector('.'+child.classList[0]);if(original)child.style.width=original.getBoundingClientRect().width+'px'}
      document.body.append(clone);await new Promise(requestAnimationFrame);
      const height=Math.ceil(clone.getBoundingClientRect().height);
      const blob=await image.toBlob(clone,{width:Math.ceil(width),height,pixelRatio:Math.min(4,1080/width),backgroundColor:'#faf7ef',preferredFontFormat:'woff2',style:{position:'static',left:'auto',top:'auto',height:height+'px',maxHeight:'none',overflow:'visible',margin:'0',transform:'none'}});
      if(!blob)throw Error('The image could not be prepared.');
      if(run!==imageRun||!dialog.open)return;
      imageFile=new File([blob],'muslimduas-hadith-'+dialog.dataset.entry+'.png',{type:'image/png'});shareButton.disabled=downloadButton.disabled=false;shareStatus.textContent='Share the card as an image, or save it for your story or post.';
    }catch(error){if(run!==imageRun)return;shareStatus.textContent=error.message||'The card could not be prepared. Close and reopen the popup to retry.'}
    finally{clone?.remove()}
  }
  function downloadCard(){if(!imageFile)return;const url=URL.createObjectURL(imageFile),a=document.createElement('a');a.href=url;a.download=imageFile.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);shareStatus.textContent='Image saved. You can add it to your social media story or post.'}
  downloadButton.onclick=downloadCard;
  shareButton.onclick=()=>{
    if(!imageFile)return;
    const payload={files:[imageFile]};
    if(navigator.share&&navigator.canShare?.(payload)){
      // Call directly from the click: awaiting rendering here would lose Safari activation.
      navigator.share(payload).then(()=>{shareStatus.textContent='Card shared.'}).catch(error=>{if(error.name!=='AbortError')shareStatus.textContent='Sharing was unavailable. Use Save image, then attach it to your post.'});
    }else downloadCard();
  };
  window.addEventListener('resize',()=>{if(!dialog.open)return;clearTimeout(resizeTimer);resizeTimer=setTimeout(prepareCard,180)});

  let slot, timer, returnFocus;
  // Alternating groups prevent an immediate repeat; a seeded pick keeps the
  // random selection consistent for everyone throughout each 12-hour slot.
  function pick(currentSlot) {
    let seed = (currentSlot ^ 0x4d445541) >>> 0;
    seed = Math.imul(seed ^ (seed >>> 16), 0x45d9f3b);
    seed = Math.imul(seed ^ (seed >>> 16), 0x45d9f3b);
    seed = (seed ^ (seed >>> 16)) >>> 0;
    return entries[(currentSlot % 2) * 3 + seed % 3];
  }
  function refresh() {
    const nextSlot = Math.floor(Date.now() / period);
    if (slot !== nextSlot) {
      slot = nextSlot;
      const entry = pick(slot);
      dialog.querySelector('.hadith-arabic').textContent = entry.paragraphs[0];
      dialog.querySelector('.hadith-meaning').textContent = entry.paragraphs[2];
      dialog.querySelector('.hadith-reference span').textContent = entry.paragraphs.find(p => p.startsWith('Reference:')) || 'Fortress of the Muslim';
      dialog.querySelector('.hadith-reference a').href = entry.referenceUrl;
      dialog.querySelector('.hadith-actions a').href = './fortress.html#' + entry.id;
      dialog.dataset.entry = entry.id;
      dialog.scrollTop = 0;
      if(dialog.open)prepareCard();
    }
    clearTimeout(timer);
    timer = setTimeout(refresh, Math.max(100, (slot + 1) * period - Date.now() + 50));
  }
  function open() {
    refresh();
    if (dialog.open) return;
    returnFocus = document.activeElement;
    dialog.showModal();
    document.documentElement.classList.add('home-hadith-open');
    dialog.scrollTop = 0;
    prepareCard();
  }
  function close() { dialog.close(); }
  trigger.addEventListener('click', open);
  dialog.querySelector('.hadith-close-icon').addEventListener('click', close);
  dialog.querySelector('.hadith-actions button').addEventListener('click', close);
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) close();
  });
  dialog.addEventListener('close', () => {
    if(dialog.open)return;
    imageRun++;imageFile=null;clearTimeout(resizeTimer);
    document.documentElement.classList.remove('home-hadith-open');
    try { localStorage.setItem(storageKey, String(slot)); } catch (_) { /* Private browsing still supports dismissal. */ }
    if (returnFocus instanceof HTMLElement && returnFocus !== document.body) returnFocus.focus({preventScroll:true});
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  window.addEventListener('pageshow', refresh);
  refresh();
  let dismissed = false;
  try { dismissed = localStorage.getItem(storageKey) === String(slot); } catch (_) { /* Storage is optional. */ }
  if (!dismissed) open();
})();
