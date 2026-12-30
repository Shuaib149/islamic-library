/* Local annotation spans decorate the supplied text; they never replace it. */
(() => {
 'use strict';
 const url=new URL('./quran/tajweed/spans.json?v=115',document.currentScript.src),originals=new WeakMap();
 const labels={ghunnah:'Ghunnah',hamzat_wasl:'Hamzat al-wasl',idghaam_ghunnah:'Idgham with ghunnah',idghaam_mutajanisayn:'Idgham mutajanisayn',idghaam_mutaqaribayn:'Idgham mutaqaribayn',idghaam_no_ghunnah:'Idgham without ghunnah',idghaam_shafawi:'Idgham shafawi',ikhfa:'Ikhfa',ikhfa_shafawi:'Ikhfa shafawi',iqlab:'Iqlab',lam_shamsiyyah:'Lam shamsiyyah',madd_2:'Natural madd (2 counts)',madd_246:'Madd when stopping (2, 4 or 6 counts)',madd_6:'Madd lazim (6 counts)',madd_munfasil:'Madd munfasil',madd_muttasil:'Madd muttasil',qalqalah:'Qalqalah',silent:'Silent letter'};
 let data,pending,options,enabled=false;
 const checkbox=()=>document.getElementById('showTajweed'),status=()=>document.getElementById('quranTajweedStatus');
 function validate(raw){
  const verses=window.QURAN_DATA.verses;
  if(raw.version!==1||!Array.isArray(raw.rules)||raw.rules.length!==18||raw.rules.some(r=>!Object.hasOwn(labels,r))||new Set(raw.rules).size!==18||!Array.isArray(raw.verses)||raw.verses.length!==verses.length)throw Error('Invalid Tajweed data');
  const rows=new Map();
  raw.verses.forEach((row,i)=>{
   const v=verses[i],key=v.surah+':'+v.ayah;if(row.key!==key||row.length!==v.arabic.length||!Array.isArray(row.spans))throw Error('Tajweed text mismatch');let at=0;
   for(const span of row.spans){if(!Array.isArray(span)||span.length!==3)throw Error('Invalid Tajweed span');const [start,end,rules]=span;if(!Number.isInteger(start)||!Number.isInteger(end)||start<at||end<=start||end>row.length||!Array.isArray(rules)||!rules.length||rules.some(n=>!Number.isInteger(n)||n<0||n>=raw.rules.length))throw Error('Invalid Tajweed offset');at=end}
   rows.set(key,row);
  });return {rules:raw.rules,rows};
 }
 function paint(el){
  const original=originals.get(el);if(!original)return;
  const {text,key,offset}=original,row=data?.rows.get(key),active=enabled&&!!row;
  el.classList.toggle('quran-tajweed-active',active);
  if(!active){el.textContent=text;return}
  const fragment=document.createDocumentFragment();let at=0;
  for(const [a,b,ids] of row.spans){
   const start=Math.max(0,a-offset),end=Math.min(text.length,b-offset);if(end<=start)continue;
   fragment.append(document.createTextNode(text.slice(at,start)));const token=document.createElement('span'),rules=ids.map(i=>data.rules[i]);
   token.className='tajweed-token tajweed-'+rules.at(-1);token.dataset.tajweedRules=rules.join(' ');token.title=rules.map(r=>labels[r]).join(' · ');token.textContent=text.slice(start,end);fragment.append(token);at=end;
  }
  fragment.append(document.createTextNode(text.slice(at)));el.replaceChildren(fragment);
 }
 function repaint(){for(const el of document.querySelectorAll('#quranVerses .quran-arabic-text,#quranVerses .quran-bismillah'))paint(el)}
 async function ensure(){
  if(data)return true;
  if(!pending){status().textContent='Loading Tajweed colours…';pending=(async()=>{
   try{const response=await fetch(url);if(!response.ok)throw Error('Tajweed data unavailable');const raw=await response.json();data=validate(raw);status().textContent='';repaint();return true}
   catch{enabled=false;checkbox().checked=false;status().textContent='Tajweed colours could not load. The original text is shown. Select the option to try again.';repaint();return false}
   finally{pending=null}
  })()}
  return pending;
 }
 async function setEnabled(value,persist=true){
  enabled=value===true;checkbox().checked=enabled;
  if(persist){options.settings.showTajweed=enabled;options.save()}
  if(enabled){await ensure();repaint()}else{status().textContent='';repaint()}
 }
 window.QuranTajweed={
  init(config){options=config;checkbox().onchange=()=>setEnabled(checkbox().checked);setEnabled(config.settings.showTajweed!==false,false)},
  decorate(el,verse,offset=0){const text=el.textContent;if(verse.arabic.slice(offset,offset+text.length)!==text)throw Error('Arabic display slice changed');originals.set(el,{text,key:verse.surah+':'+verse.ayah,offset});paint(el)},
  reset(){delete options.settings.showTajweed;return setEnabled(true,false)},
  ready:ensure,
  enabled:()=>enabled&&!!data
 };
})();
