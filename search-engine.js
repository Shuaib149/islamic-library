/* One index and matching policy for the homepage and the header search. */
(() => {
  'use strict';
  const labels={books:'Books',duas:'Duas',fortress:'Fortress',dhikr:'Adkhar',quran:'Quran',seerah:'Seerah',stories:'Stories'};
  const norm=value=>String(value||'').normalize('NFKD').replace(/[\p{M}\u0640\u200b-\u200f\ufeff]/gu,'').replace(/[ٱأإآ]/g,'ا').toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
  const terms=query=>[...String(query).matchAll(/"([^"]+)"|(\S+)/g)].map(m=>norm(m[1]||m[2])).filter(Boolean);
  let pending;
  function prepare(record){return {...record,normal:norm(record.title+' '+record.source+' '+record.text),titleNormal:norm(record.title),sourceNormal:norm(record.source)}}
  async function load(){
    if(!pending)pending=fetch('./search-index.json?v=143').then(r=>{if(!r.ok)throw Error('Search unavailable');return r.json()}).then(data=>({...data,records:data.records.map(prepare)})).catch(error=>{pending=null;throw error});
    try{return await pending}catch(error){
      if(window.OfflineLibrary){const saved=await OfflineLibrary.list();if(saved.length)return {books:[],offline:true,records:saved.map(item=>prepare({section:item.section||'duas',title:item.title,text:item.text||'',source:'Downloaded favourite',href:item.url,bookId:item.bookId}))}}
      throw error;
    }
  }
  function search(data,query,section='all',book='all',chapter='all'){
    const words=terms(query),q=norm(query),verse=q.match(/^(?:quran\s*)?(\d+)\s*:\s*(\d+)$/),hadith=q.match(/^(?:hadith\s*(?:no\.?\s*)?#?\s*|#)(\d{1,4})$/);
    if(!words.length)return [];
    return data.records.filter(r=>(section==='all'||r.section===section)&&(book==='all'||r.section==='books'&&r.bookId===book)&&(chapter==='all'||r.title===chapter)&&(verse?r.section==='quran'&&r.href.split('?')[0]&&new URL(r.href,location.href).hash==='#verse-'+Number(verse[1])+'-'+Number(verse[2]):hadith?(r.hadith||[]).includes(Number(hadith[1])):words.every(word=>r.normal.includes(word))))
      .map(r=>({record:r,score:(r.titleNormal===q?100:0)+(r.titleNormal.includes(q)?25:0)+(r.sourceNormal.includes(q)?12:0)+words.reduce((n,w)=>n+(r.titleNormal.includes(w)?5:0),0)}))
      .sort((a,b)=>b.score-a.score).map(hit=>hit.record);
  }
  window.LibraryFinder={labels,norm,terms,load,search};
})();
