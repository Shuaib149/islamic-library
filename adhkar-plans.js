/* Persistent selections; reading counts stay in the daily ledger. */
window.AdhkarPlans={
 key:'muslimduas:adhkar:custom-plans:v1',
 has(name){return name==='custom'||Object.hasOwn(window.MORNING_EVENING_DATA.plans,name)},
 eligible(e,occasion){return ['morning','evening','custom'].includes(occasion)},
 read(){try{const v=JSON.parse(localStorage.getItem(this.key)||'{}');return v&&typeof v==='object'?v:{}}catch{return {}}},
 ids(name,occasion){const D=window.MORNING_EVENING_DATA;if(name!=='custom')return D.plans[name]||[];const stored=this.read()[occasion];return D.entries.filter(e=>this.eligible(e,occasion)&&Array.isArray(stored)&&stored.includes(e.id)).map(e=>e.number)},
 remove(occasion){const data=this.read();delete data[occasion];localStorage.setItem(this.key,JSON.stringify(data))},
 save(occasion,ids){if(!['morning','evening','custom'].includes(occasion))throw Error('Choose a reading plan');const D=window.MORNING_EVENING_DATA,selected=D.entries.filter(e=>this.eligible(e,occasion)&&ids.includes(e.id)).map(e=>e.id);if(!selected.length)throw Error('Choose at least one dhikr before saving.');const data=this.read();data[occasion]=selected;localStorage.setItem(this.key,JSON.stringify(data));return selected}
};
