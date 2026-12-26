/* Keyboard visibility and concise reading announcements; native controls stay native. */
(() => {
 'use strict';if(window.LibraryAccessibility)return;
 let keyboard=false;document.addEventListener('keydown',e=>{if(e.key==='Tab')keyboard=true},true);document.addEventListener('pointerdown',()=>keyboard=false,true);
 document.addEventListener('focusin',event=>{const target=event.target;if(!keyboard||!(target instanceof HTMLElement)||target.closest('header,dialog,.site-nav-dock,.mobile-reading-controls'))return;requestAnimationFrame(()=>{if(!target.isConnected)return;const r=target.getBoundingClientRect(),header=document.querySelector('body>header'),top=document.body.classList.contains('reading-fullscreen')?0:header?.getBoundingClientRect().bottom||0,bar=document.querySelector('.mobile-reading-controls'),bottom=bar&&!bar.hidden?bar.getBoundingClientRect().top:innerHeight;if(r.top<Math.max(0,top)+8||r.bottom>bottom-8)target.scrollIntoView({block:'center',behavior:'instant'})})});
 for(const a of document.querySelectorAll('a.skip'))a.addEventListener('click',()=>requestAnimationFrame(()=>{const target=document.getElementById(a.hash.slice(1));target?.focus({preventScroll:true})}));
 const count=document.getElementById('adhkarCounter');if(count){count.setAttribute('role','status');count.setAttribute('aria-live','polite');count.setAttribute('aria-atomic','true')}
 const status=document.createElement('p');status.className='visually-hidden';status.setAttribute('role','status');status.setAttribute('aria-live','polite');status.setAttribute('aria-atomic','true');document.body.append(status);let last='';
 function reading(){const c=window.PassageTools?.current();if(!c)return;const text=c.title+' · '+c.reference;if(text!==last){last=text;status.textContent=text}}
 window.addEventListener('hashchange',()=>setTimeout(reading,100));document.getElementById('publicationPageImage')?.addEventListener('load',reading);const title=document.getElementById('adhkarTitle');if(title)new MutationObserver(reading).observe(title,{childList:true,subtree:true,characterData:true});
 window.LibraryAccessibility={reading};
})();
