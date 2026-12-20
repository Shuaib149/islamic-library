/* Normalize for matching while retaining original OCR offsets for excerpts. */
(function(root){
 'use strict';
 const norm=s=>s.normalize('NFKD').replace(/[\p{M}\u0640\u200b-\u200f\ufeff]/gu,'').replace(/ٱ/g,'ا').toLowerCase().replace(/[’‘]/g,"'");
 function mapped(raw){let text='',offsets=[];let i=0;for(const c of raw){const normalized=norm(c);text+=normalized;for(let j=0;j<normalized.length;j++)offsets.push(i);i+=c.length}offsets.push(raw.length);return {text,offsets}}
 function excerpt(raw,query){raw=raw.replace(/\s+/g,' ').trim();const terms=norm(query).trim().split(/\s+/).filter(Boolean),m=mapped(raw);const matches=[];for(const term of terms){let i=0;while(term&&(i=m.text.indexOf(term,i))>=0){matches.push([m.offsets[i],m.offsets[i+term.length]]);i+=term.length}}matches.sort((a,b)=>a[0]-b[0]);const from=Math.max(0,(matches[0]?.[0]||0)-65),to=Math.min(raw.length,from+290),ranges=[];for(const [a,b] of matches){if(b<=from||a>=to)continue;const start=Math.max(from,a),end=Math.min(to,b);if(ranges.length&&start<=ranges.at(-1)[1])ranges.at(-1)[1]=Math.max(end,ranges.at(-1)[1]);else ranges.push([start,end])}return {raw,from,to,ranges}}
 function node(raw,query){const e=excerpt(raw,query),p=document.createElement('p');p.className='ocr-excerpt';if(e.from)p.append('…');let pos=e.from;for(const [a,b] of e.ranges){p.append(e.raw.slice(pos,a));const mark=document.createElement('mark');mark.textContent=e.raw.slice(a,b);p.append(mark);pos=b}p.append(e.raw.slice(pos,e.to)+(e.to<e.raw.length?'…':''));p.dir='auto';return p}
 root.LibrarySearch={norm,excerpt,node};
})(typeof window==='undefined'?globalThis:window);
