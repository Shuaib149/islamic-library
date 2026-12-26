/* This static-site form prepares an email; delivery happens in the visitor's mail app. */
(()=>{'use strict';const form=document.getElementById('contactForm'),status=document.getElementById('contactStatus');
// Reports only prefill the form. Nothing is sent until the visitor sends the email.
const params=new URLSearchParams(location.search);if(params.get('report')==='correction'){
 form.elements.category.value='Content correction or reference';
 let page='';try{const u=new URL(params.get('page'));if(u.origin===location.origin)page=u.href.slice(0,1200)}catch{}
 const reading=(params.get('reading')||'').slice(0,300),reference=(params.get('reference')||'').slice(0,500);
 form.elements.message.value=['Content correction',page?'Page: '+page:'',reading?'Reading: '+reading:'',reference?'Reference shown: '+reference:'','','What needs correcting:','', 'Suggested correction or supporting reference:',''].filter((v,i)=>v||i>=4).join('\n');
 status.textContent='The reading details are included below. Describe the correction, then open an email draft or copy your message.';
}
function message(){if(!form.reportValidity())return null;const name=form.elements.name.value.trim(),email=form.elements.email.value.trim(),category=form.elements.category.value,text=form.elements.message.value.trim();if(!name||!text){status.textContent='Please enter your name and message.';return null}return {subject:'MuslimDuas · '+category,body:'Name: '+name+'\nReply email: '+email+'\nCategory: '+category+'\n\n'+text}}
form.addEventListener('submit',event=>{event.preventDefault();const draft=message();if(!draft)return;const url='mailto:muslimduas@outlook.com?subject='+encodeURIComponent(draft.subject)+'&body='+encodeURIComponent(draft.body);status.textContent='Your email draft is ready. Send it from your email app. If no app opens, copy your message and email muslimduas@outlook.com directly.';window.location.href=url});
document.getElementById('copyContactMessage').addEventListener('click',async()=>{const draft=message();if(!draft)return;try{await navigator.clipboard.writeText('To: muslimduas@outlook.com\nSubject: '+draft.subject+'\n\n'+draft.body);status.textContent='Message copied. Paste it into an email to muslimduas@outlook.com and send it.'}catch{status.textContent='Copying is unavailable in this browser. You can select your message and email it directly to muslimduas@outlook.com.'}});
})();
