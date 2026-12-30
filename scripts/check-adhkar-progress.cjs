/* Undo must preserve the ledger's independent scopes and completed-round reset. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const context=vm.createContext({window:{}});vm.runInContext(fs.readFileSync(path.join(__dirname,'../adhkar-progress.js'),'utf8'),context);
const entries=[{id:'daily',countScope:'daily',occasion:'daily',repetitions:1},{id:'timed',occasion:'both',repetitions:2}],open=context.window.AdhkarProgress.open;
function setup(){const data=new Map(),storage={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)},ledger=open('2026-12-30',entries,storage);return{data,storage,ledger}}
function change(ledger,e,o,delta){const before=ledger.count(e,o),after=ledger.change(e,o,delta);return{key:ledger.key,id:e.id,occasion:o,scope:ledger.slot(e,o),before,after,revision:ledger.revision()}}
{
 const {ledger}=setup(),e=entries[0],last=change(ledger,e,'morning',1);assert.equal(ledger.count(e,'evening'),1);assert.equal(ledger.count(e,'custom'),0);assert.equal(ledger.undo(last),true);assert.equal(ledger.count(e,'evening'),0);assert.equal(ledger.undo(last),false);
 const personal=change(ledger,e,'custom',1);assert.equal(ledger.count(e,'morning'),0);assert.equal(ledger.undo(personal),true);
}
{
 const {ledger}=setup();ledger.change(entries[0],'morning',1);ledger.change(entries[1],'morning',1);ledger.change(entries[1],'evening',1);
 ledger.setView('morning',{plan:'easy',current:'timed',rounds:2,lastCompletion:{at:'previous-round'}});
 const last=change(ledger,entries[1],'morning',1);assert.ok(ledger.finish(entries,'morning','easy'));assert.equal(ledger.count(entries[0],'morning'),0);assert.equal(ledger.view('morning').rounds,3);
 assert.equal(ledger.undo(last),true);assert.equal(ledger.count(entries[0],'evening'),1);assert.equal(ledger.count(entries[1],'morning'),1);assert.equal(ledger.count(entries[1],'evening'),1);assert.equal(ledger.view('morning').rounds,2);assert.equal(ledger.view('morning').lastCompletion.at,'previous-round');
}
{
 const {ledger,storage}=setup(),last=change(ledger,entries[0],'morning',1),other=open('2026-12-30',entries,storage);other.change(entries[1],'evening',1);assert.equal(ledger.undo(last),false);assert.equal(ledger.count(entries[0],'morning'),1);
}
{
 const {ledger,storage}=setup();ledger.change(entries[0],'morning',1);ledger.change(entries[1],'morning',1);const last=change(ledger,entries[1],'morning',1);ledger.finish(entries,'morning','easy');const other=open('2026-12-30',entries,storage);other.change(entries[0],'evening',1);assert.equal(ledger.undo(last),false);assert.equal(ledger.count(entries[0],'evening'),1);
}
console.log('PASS Adhkar Undo: independent counters, completion rollback, previous rounds and concurrent changes.');
