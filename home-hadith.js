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
    <button class="hadith-close-icon" type="button" aria-label="Close hadith popup" autofocus>×</button>
    <h2 class="hadith-eyebrow" id="homeHadithTitle">HADITH OF THE DAY</h2>
    <div class="hadith-ornament" aria-hidden="true">✦</div>
    <p class="hadith-arabic" lang="ar" dir="rtl"></p>
    <p class="hadith-meaning" id="homeHadithMeaning"></p>
    <p class="hadith-reference"><span></span> · <a target="_blank" rel="noopener">Read the narration and reference ↗</a></p>
    <div class="hadith-actions"><a>Explore remembrance →</a><button type="button">Continue reading</button></div>
    <p class="hadith-footnote">A quiet moment of remembrance.<br>New message at noon and midnight GMT.</p>
    </div><div class="hadith-gold-rule" aria-hidden="true"></div>`;
  document.body.append(dialog);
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
