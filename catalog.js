window.LIBRARY_SECTIONS=[{id:'books',href:'./books.html',title:'Books',description:'Al-Lu’lu’ wal-Marjān · Two volumes'},{id:'duas',href:'./duas.html',title:'Duas'},{id:'fortress',href:'./fortress.html',title:'Fortress'},{id:'dhikr',href:'./dhikr.html',title:'Adkhar',description:'34 entries · Verified placement; disputed reports labelled'},{id:'quran',href:'./quran.html',title:'Quran'},{id:'stories',href:'./stories.html',title:'Stories'}];
// Distinguish supplied text from the book OCR and retain its provenance.
window.EXTRA_RECORDS=[];

window.EXTRA_RECORDS.push(...(window.DUAS_DATA||[]).filter(d=>d.status==='supplied').map(d=>({section:'duas',title:d.title,text:[d.reference,d.suppliedTitle,d.topic,d.displayArabic||d.arabic,d.transliteration,d.translation].join(' '),source:'Quran '+d.reference+' · Reference and meaning checked',quranArabic:true,referenceChecked:true,href:'./duas.html#'+d.id,kind:'supplied'})));

window.EXTRA_RECORDS.push(...(window.ARABIC_DUAS_DATA||[]).map(d=>({section:'duas',title:d.title,text:[d.group,d.displayArabic||d.arabic,d.transliteration,d.translation,d.source].join(' '),source:'Arabic Duas · '+d.source+(d.referenceStatus?' · '+d.referenceStatus:' · Review pending'),quranArabic:!!d.quranArabic,referenceChecked:/^Quran /.test(d.source),href:'./duas.html#'+d.id,kind:'supplied'})));

// Additional book: original scans plus a separate OCR search layer.
if(window.MEDICINE_DATA){const m=window.MEDICINE_DATA;window.EXTRA_RECORDS.push(...m.pages.filter(p=>p.text.trim()).map(p=>({section:'books',book:'prophetic-medicine',page:p.page,title:m.title+' · '+p.chapter,text:[p.text,...p.ingredients.flatMap(id=>{const f=m.ingredients.find(f=>f.id===id);return f?[f.name,...f.aliases]:[]})].join(' '),source:m.title+' · '+(p.printedPage?'Book page '+p.printedPage+' · ':'')+'PDF page '+p.page+' · Automatic OCR',href:'./prophetic-medicine.html#p'+p.page,kind:'book-ocr',lines:p.lines})));}

if(window.FORTRESS_DATA)window.EXTRA_RECORDS.push(...window.FORTRESS_DATA.entries.map(e=>({section:"fortress",title:e.title,text:e.paragraphs.join("\n"),source:"Hisn al-Muslim "+e.label,href:"./fortress.html#"+e.id,kind:"supplied"})));

if(window.QURAN_DATA)window.EXTRA_RECORDS.push(...window.QURAN_DATA.verses.map(v=>({section:"quran",title:window.QURAN_DATA.surahs[v.surah-1].name+" · "+v.surah+":"+v.ayah,text:[v.arabic,v.english,v.urdu,v.transliteration.replace(/<[^>]*>/g,"")].join("\n"),source:"Quran · supplied Tanzil text · "+v.surah+":"+v.ayah,href:"./quran.html#verse-"+v.surah+"-"+v.ayah,kind:"quran-text"})));

if(window.MORNING_EVENING_DATA)window.EXTRA_RECORDS.push(...window.MORNING_EVENING_DATA.entries.map(e=>({section:"dhikr",title:e.title,text:[e.arabic,e.transliteration,e.meaning].join("\n"),source:"Morning and Evening Adhkar · Entry "+e.number+" · Reference: "+e.source,href:"./morning-evening.html#"+e.id,kind:"adhkar-supplied"})));

if(window.DUA_COLLECTIONS)window.EXTRA_RECORDS.push(...window.DUA_COLLECTIONS.entries.map(e=>({section:"duas",title:e.title,text:[e.original,...(e.surahs||[]).map(s=>s.title+' '+s.reference),...e.blocks.map(b=>b.text)].join(' '),source:window.DUA_COLLECTIONS.collections.find(c=>c.id===e.collection).title+" · Supplied text and references",href:"./dua-collection.html?collection="+e.collection+"#"+e.id,kind:"duas-collection"})));

if(window.LEARN_DATA)window.EXTRA_RECORDS.push(...window.LEARN_DATA);

if(window.URDU_DUAS_DATA)window.EXTRA_RECORDS.push(...window.URDU_DUAS_DATA.map(e=>({section:'duas',title:e.title,text:[e.topic,e.aliases||'',e.text].join(' '),source:'Urdu Duas · '+(e.origin==='supplied'?'Language-edited supplied prayer':'Additional personal supplication')+(e.reference?' · '+e.reference.label:''),href:'./duas.html#'+e.id,kind:'urdu-dua'})));

if(window.HEART_DUAS_DATA)window.EXTRA_RECORDS.push(...window.HEART_DUAS_DATA.categories.flatMap(c=>c.entries.map(id=>{const e=window.HEART_DUAS_DATA.entries.find(e=>e.id===id);return {section:'duas',title:'Duas for Every Feeling · '+c.title,text:[c.title,c.aliases||'',e.arabic,e.transliteration,e.translation,e.reference,e.note||''].join(' '),source:'Duas for Every Feeling · '+c.title+' · '+e.reference,href:'./duas.html#heart-'+c.id+'-'+id,kind:'heart-dua'}})));

if(window.STORIES_DATA)window.EXTRA_RECORDS.push(...window.STORIES_DATA.map(s=>({section:'stories',title:s.title,text:[s.topic,...s.narration,...s.moral,...s.lessons,...(s.reflection||[]),s.narrator,s.authenticity,...s.references.map(r=>r.label),s.sourceNote||''].join(' '),source:'Stories · Retelling · '+s.references.map(r=>r.label).join(' · '),href:s.href,kind:'islamic-story'})));

if(window.QURAN_TRANSLATIONS_DATA)window.EXTRA_RECORDS.push(...window.QURAN_TRANSLATIONS_DATA.map(t=>({section:"quran",title:"Quran translation · "+t.languageName+" · "+t.name,text:[t.languageName,t.nativeName,t.name,t.translator].join(" "),source:"Quran translation · "+t.translator,href:"./quran.html?translations="+encodeURIComponent(t.id)+"#verse-1-1",kind:"quran-translation"})));

if(window.MUSLIMDUAS_LEARNING){const d=window.MUSLIMDUAS_LEARNING;window.EXTRA_RECORDS.push(...d.glossary.map(t=>({section:'books',title:'Islamic glossary · '+t.name,text:[t.arabic,t.meaning,...t.aliases].join(' '),source:'Islamic glossary · Short explanation with linked reading',href:'./glossary.html#'+t.id,kind:'intro-guide'})),...d.paths.map(p=>({section:'books',title:'Guided learning · '+p.title,text:[p.subtitle,p.school||'',...p.steps.flatMap(s=>[s.title,s.text])].join(' '),source:'Guided learning path'+(p.school?' · '+p.school:''),href:'./learning.html#'+p.id,kind:'intro-guide'})));}
