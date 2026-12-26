/* Appended to the generated route table by build-site-pages.cjs. */
(() => {
 'use strict';
 const base=new URL('./',document.currentScript.src),defs=window.MUSLIMDUAS_PAGES;
 const filename=url=>new URL(url,base).pathname.split('/').pop()||'index.html';
 const current=()=>defs.find(d=>d.file===filename(location.href));
 function params(){const p=new URLSearchParams(location.search);for(const [k,v]of Object.entries(current()?.params||{}))if(!p.has(k))p.set(k,v);return p}
 function canonical(raw){const url=new URL(raw,base);if(url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return url.href;const file=filename(url);let kind=defs.find(d=>d.file===file)?.kind||file,p=new URLSearchParams(url.search);for(const [k,v]of Object.entries(defs.find(d=>d.file===file)?.params||{}))if(!p.has(k))p.set(k,v);
  let match;
  if(kind==='duas.html'){let section=url.hash.slice(1)||p.get('section');if(section==='rabbana')section='quranic';if(section?.startsWith('heart-'))section='heart';if(!['quranic','arabic','urdu','heart'].includes(section)){const original=section;section=window.MUSLIMDUAS_DUA_IDS?.[section];if(section)url.hash=original}match=defs.find(d=>d.kind===kind&&d.params.section===section);if(match){p.delete('section');if(['quranic','rabbana','arabic','urdu','heart'].includes(url.hash.slice(1)))url.hash=''}}
  else{if(kind==='morning-evening.html'&&!p.has('occasion')&&!url.hash)p.set('occasion','morning');match=defs.find(d=>d.kind===kind&&Object.entries(d.params).every(([k,v])=>p.get(k)===v));}
  if(match){url.pathname=new URL(match.file,base).pathname;for(const k of Object.keys(match.params))p.delete(k);url.search=p.toString()}
  return url.href;
 }
 function legacyURL(){const d=current(),url=new URL(location.href);if(!d)return url;const p=new URLSearchParams();for(const [k,v]of Object.entries(d.params))if(k!=='section')p.set(k,v);for(const [k,v]of url.searchParams)p.set(k,v);url.pathname=new URL(d.kind,base).pathname;url.search=p.toString();if(d.params.section&&!url.hash)url.hash=d.params.section;return url}
 function syncMetadata(){const d=current();if(!d)return;document.title=d.title;if(!document.querySelector('link[rel=canonical]')){const link=document.createElement('link');link.rel='canonical';document.head.append(link)}const set=(selector,attr,value)=>{const e=document.querySelector(selector);if(e)e.setAttribute(attr,value)};set('link[rel=canonical]','href','https://muslimduas.com/'+d.file);set('meta[property="og:url"]','content','https://muslimduas.com/'+d.file);set('meta[name=description]','content',d.description);set('meta[property="og:title"]','content',d.title);set('meta[property="og:description"]','content',d.description);const schema=document.getElementById('siteStructuredData');if(schema)try{const data=JSON.parse(schema.textContent),page=data['@graph'][0],url='https://muslimduas.com/'+d.file;Object.assign(page,{'@id':url,url,name:d.title,description:d.description});for(const b of data['@graph'].filter(x=>x['@type']==='BreadcrumbList'))Object.assign(b.itemListElement.at(-1),{name:d.name,item:url});schema.textContent=JSON.stringify(data)}catch{}}
 function replaceURL(raw){history.replaceState(null,'',canonical(raw));syncMetadata();window.dispatchEvent(new Event('libraryroutechange'))}
 window.LibraryRoute={get kind(){return current()?.kind||filename(location.href)},get params(){return params()},get section(){return current()?.params.section||''},canonical,legacyURL,replaceURL};
 const target=canonical(location.href);if(new URL(target).pathname!==location.pathname){location.replace(target);return}
 const p=params(),file=filename(location.href);
 if((file==='index.html'&&p.has('q'))||((file==='publication.html'||file==='dua-collection.html'||file==='morning-evening.html')&&!current())||p.get('plan')==='custom'||p.get('occasion')==='custom'){
  let robots=document.querySelector('meta[name=robots]');if(!robots){robots=document.createElement('meta');robots.name='robots';document.head.append(robots)}robots.content='noindex,follow';
 }
 function patch(anchor){const raw=anchor.getAttribute('href');if(!raw||anchor.hasAttribute('download'))return;let source=anchor.href;
  if(raw.startsWith('#')){if(LibraryRoute.kind!=='duas.html')return;source=new URL('duas.html'+raw,base).href}
  const next=canonical(source);if(new URL(next).pathname!==new URL(source).pathname)anchor.href=next;
 }
 document.addEventListener('click',event=>{const a=event.target.closest('a[href]');if(a)patch(a)},true);
 function start(){document.querySelectorAll('a[href]').forEach(patch);new MutationObserver(records=>{for(const r of records){if(r.type==='attributes'){patch(r.target);continue}for(const n of r.addedNodes)if(n.nodeType===1){if(n.matches('a[href]'))patch(n);n.querySelectorAll('a[href]').forEach(patch)}}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
