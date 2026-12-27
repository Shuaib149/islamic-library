/* Shared static story cards. Publication dates stay fixed when a story is edited. */
const fs=require('node:fs'),path=require('node:path');
const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
function publication(story){
 const value=story.publishedAt;
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(value)||!Number.isFinite(Date.parse(value)))throw Error('Set a valid publishedAt timestamp for story: '+story.id);
 const day=value.slice(0,10),date=new Date(day+'T00:00:00Z');
 if(date.toISOString().slice(0,10)!==day)throw Error('Invalid story publication date: '+story.id);
 return {value,stamp:Date.parse(value),short:new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(date),long:new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(date)};
}
function newestFirst(stories){return stories.map((story,index)=>({story,index,date:publication(story)})).sort((a,b)=>b.date.stamp-a.date.stamp||b.index-a.index).map(item=>item.story)}
function readingMinutes(story){const words=['narration','moral','lessons','reflection'].flatMap(key=>story[key]||[]).join(' ').replace(/<[^>]*>/g,' ').match(/\S+/g)||[];return Math.max(1,Math.ceil(words.length/200))}
function renderStoryCards(stories,root){return newestFirst(stories).map(story=>{
 const image=story.image;if(!image?.alt?.trim()||!fs.existsSync(path.join(root,image.src)))throw Error('Missing story artwork: '+story.title);
 const position=image.position||'0 0';if(!/^(?:0|100%) (?:0|100%)$/.test(position))throw Error('Invalid story image position');
 const date=publication(story),minutes=readingMinutes(story);
 return `<a class="story-card" href="${esc(story.href.split('#')[0])}"><div class="story-card-image" role="img" aria-label="${esc(image.alt)}" style="background-image:url('${esc(image.src)}');background-position:${position}${image.layout==='single'?';background-size:cover':''}"></div><small>${esc(story.topic)}</small><h3>${esc(story.title)}</h3><p>${esc(story.summary)}</p><span class="story-card-footer"><span class="story-card-reading"><span>Read story →</span><small class="story-card-duration" aria-label="Estimated reading time: ${minutes} ${minutes===1?'minute':'minutes'}">· ${minutes} min</small></span><time datetime="${esc(date.value)}" aria-label="Published ${esc(date.long)}" title="Published ${esc(date.long)}">${esc(date.short)}</time></span></a>`;
}).join('')}
module.exports={renderStoryCards,newestFirst,readingMinutes};
