/* Local daily ledger. Old session records remain untouched for recovery. */
window.AdhkarProgress={open(date,entries,storage=localStorage){
 const key='muslimduas:adhkar:v2:'+date,blank=()=>({version:2,counts:{daily:{},morning:{},evening:{},general:{},custom:{}},views:{}});
 const parse=k=>{try{return JSON.parse(storage.getItem(k)||'null')}catch{return null}};
 const clamp=(n,e)=>Number.isInteger(n)&&n>=0?Math.min(n,e.repetitions):0;
 let state=parse(key);
 if(!state||state.version!==2){state=blank();const legacy={};for(const o of ['morning','evening','all'])legacy[o]=parse('muslimduas:morning-evening:'+date+':'+o)||{};
  for(const e of entries){if(e.countScope==='daily')state.counts.daily[e.id]=Math.max(...Object.values(legacy).map(v=>clamp(v.counts?.[e.id],e)));else for(const o of ['morning','evening'])if(e.occasion==='both'||e.occasion===o)state.counts[o][e.id]=Math.max(clamp(legacy[o].counts?.[e.id],e),o==='morning'&&e.occasion==='both'||e.occasion===o?clamp(legacy.all.counts?.[e.id],e):0)}
  for(const [o,v] of Object.entries(legacy))state.views[o]={plan:v.plan||'easy',current:v.current};
  try{storage.setItem(key,JSON.stringify(state))}catch{}
 }
 const fresh=()=>{const v=parse(key);if(v?.version===2)state=v;for(const o of ['daily','morning','evening','general','custom'])state.counts[o]||={};state.views||={};return state};
 const commit=()=>{storage.setItem(key,JSON.stringify(state))};
 const slot=(e,o)=>o==='custom'?'custom':e.countScope==='daily'?'daily':['morning','evening'].includes(o)?o:e.occasion==='both'?(o==='evening'?'evening':'morning'):e.occasion;
 let finishedUndo=null;
 const revision=()=>Number.isSafeInteger(state.revision)?state.revision:0;
 return {key,slot,
  revision(){fresh();return revision()},
  finish(list,o,plan){
   fresh();if(!list.length||!list.every(e=>clamp(state.counts[slot(e,o)]?.[e.id],e)>=e.repetitions))return null;
   const previous=state.views[o],record={at:new Date().toISOString(),entries:list.length,plan},counts=list.map(e=>({id:e.id,scope:slot(e,o),value:state.counts[slot(e,o)][e.id]}));
   for(const e of list)delete state.counts[slot(e,o)][e.id];
   state.views[o]={...previous,plan,current:list[0].id,rounds:(previous?.rounds||0)+1,lastCompletion:record};state.revision=revision()+1;commit();
   finishedUndo={counts,occasion:o,previous,view:JSON.stringify(state.views[o]),revision:state.revision};return record;
  },
  count(e,o){return clamp(fresh().counts[slot(e,o)]?.[e.id],e)},
  change(e,o,delta){fresh();const group=state.counts[slot(e,o)]||={},before=clamp(group[e.id],e),after=Math.max(0,Math.min(e.repetitions,before+delta));if(after!==before){group[e.id]=after;state.revision=revision()+1;commit()}return after},
  undo(change){
   fresh();const e=entries.find(e=>e.id===change?.id);
   if(!e||change.key!==key||change.scope!==slot(e,change.occasion)||!Number.isInteger(change.before)||!Number.isInteger(change.after)||Math.abs(change.after-change.before)!==1||change.before<0||change.before>e.repetitions)return false;
   if(revision()!==change.revision){
    const finished=finishedUndo;
    if(!finished||finished.revision!==revision()||change.revision+1!==revision()||JSON.stringify(state.views[finished.occasion])!==finished.view||!finished.counts.some(c=>c.id===e.id&&c.scope===change.scope)||finished.counts.some(c=>(state.counts[c.scope][c.id]||0)!==0))return false;
    for(const c of finished.counts)state.counts[c.scope][c.id]=c.value;
    if(finished.previous)state.views[finished.occasion]=finished.previous;else delete state.views[finished.occasion];
   }
   if(clamp(state.counts[change.scope]?.[e.id],e)!==change.after)return false;
   state.counts[change.scope][e.id]=change.before;state.revision=revision()+1;commit();finishedUndo=null;return true;
  },
  reset(list,o){fresh();for(const e of list)delete state.counts[slot(e,o)][e.id];state.revision=revision()+1;commit();finishedUndo=null},
  view(o){return fresh().views[o]||{}},
  setView(o,v){fresh();state.views[o]={...state.views[o],...v};commit()}
 };
}};
