/* Apply the Arabic face to mixed-language text without rewriting its content. */
(()=>{'use strict';
const arabic=/[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]+(?:[ \u00a0]+[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]+)*/g;
function apply(root){if(!root?.isConnected)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];let n;
while((n=walker.nextNode())){const parent=n.parentElement;if(!parent||parent.closest('script,style,pre,code,textarea,input,select,option,:lang(ar),:lang(ur)'))continue;arabic.lastIndex=0;if(arabic.test(n.data))nodes.push(n)}
for(const node of nodes){const fragment=document.createDocumentFragment(),raw=node.data;let start=0;arabic.lastIndex=0;for(const m of raw.matchAll(arabic)){fragment.append(raw.slice(start,m.index));const span=document.createElement('span');span.lang='ar';span.textContent=m[0];fragment.append(span);start=m.index+m[0].length}fragment.append(raw.slice(start));node.replaceWith(fragment)}}
apply(document.body);new MutationObserver(records=>{for(const r of records){if(r.type==='characterData'){apply(r.target.parentElement);continue}for(const n of r.addedNodes)if(n.nodeType===1)apply(n);else if(n.nodeType===3&&n.parentElement)apply(n.parentElement)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
