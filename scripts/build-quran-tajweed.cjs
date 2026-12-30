/* Project published annotation offsets onto the unchanged, supplied Arabic.
   No networking, inferred recitation rules, or fuzzy matching. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),zlib=require('node:zlib'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'quran/tajweed'),manifest=JSON.parse(fs.readFileSync(path.join(dir,'source-manifest.json'),'utf8'));
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
function source(name){const raw=zlib.gunzipSync(fs.readFileSync(path.join(dir,'source',name+'.gz')));assert.equal(hash(raw),manifest.sourceSha256[name],'Tajweed source checksum changed: '+name);return raw.toString('utf8')}
assert.equal(hash(fs.readFileSync(path.join(root,'quran/quran-uthmani.txt'))),manifest.arabicFileSha256,'Supplied Arabic changed; review the mapping before rebuilding');
assert.equal(hash(fs.readFileSync(path.join(root,'quran/page-map.json'))),manifest.pageMapFileSha256,'The 610-page map changed');
const context={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'quran-data.js'),'utf8'),context);
const D=context.window.QURAN_DATA;assert.equal(D.pages.length,610);assert.equal(D.verses.length,6236);
const rawVerses=new Map(fs.readFileSync(path.join(root,'quran/quran-uthmani.txt'),'utf8').split(/\r?\n/).filter(l=>/^\d+\|\d+\|/.test(l)).map(l=>{const [s,a,...text]=l.split('|');return [s+':'+a,text.join('|')]}));
const reference=new Map(source('reference.txt').split(/\r?\n/).filter(l=>/^\d+\|\d+\|/.test(l)).map(l=>{const [s,a,...text]=l.split('|');return [s+':'+a,text.join('|')]}));
const annotations=JSON.parse(source('annotations.json'));
const rules=['ghunnah','hamzat_wasl','idghaam_ghunnah','idghaam_mutajanisayn','idghaam_mutaqaribayn','idghaam_no_ghunnah','idghaam_shafawi','ikhfa','ikhfa_shafawi','iqlab','lam_shamsiyyah','madd_2','madd_246','madd_6','madd_munfasil','madd_muttasil','qalqalah','silent'];
const byKey=new Map(annotations.map(v=>[v.surah+':'+v.ayah,v]));assert.equal(byKey.size,6236);assert.equal(reference.size,6236);
const audit={insertions:{},replacements:{},sourceAnnotations:0,overlapCharacters:0};
function count(group,key){audit[group][key]=(audit[group][key]||0)+1}
function align(old,text,key){
 const a=Array.from(old),b=Array.from(text),map=[];let i=0,j=0;
 assert.equal(text.length,b.length,'A non-BMP character needs an explicitly reviewed offset conversion');
 while(i<a.length||j<b.length){
  if(i<a.length&&a[i]===b[j]){map[i++]=[j,j+1];j++;continue}
  // Two documented Tanzil representations of the same hamza/small ya.
  if(a[i]==='ء'&&b[j]==='ـ'&&b[j+1]==='ٔ'){map[i++]=[j,j+2];j+=2;count('replacements','hamza');continue}
  if(a[i]==='ۦ'&&b[j]==='ـ'&&b[j+1]==='ۧ'){map[i++]=[j,j+2];j+=2;count('replacements','small-ya');continue}
  // Older ya-seat versus elongation stroke in this exact published word only.
  if(['12:39','12:41'].includes(key)&&a[i]==='ى'&&b[j]==='ـ'&&a.slice(i-2,i+2).join('')==='صَىٰ'&&b.slice(j-2,j+2).join('')==='صَـٰ'){
   map[i++]=[j,j+1];j++;count('replacements','ya-seat:'+key);continue;
  }
  // These source-edition additions receive no invented Tajweed annotation.
  if(b[j]&&/[ـ\u06d6-\u06dc\u06de\u06e9 ]/.test(b[j])){count('insertions',b[j]);j++;continue}
  throw Error('Unrecognised Tajweed alignment difference at '+key+' reference '+i+' / supplied '+j+': '+JSON.stringify([a.slice(i,i+12).join(''),b.slice(j,j+12).join('')]));
 }
 assert.equal(map.length,a.length,'Incomplete source-character mapping: '+key);return map;
}
const verses=D.verses.map(v=>{
 const key=v.surah+':'+v.ayah;assert.equal(v.arabic,rawVerses.get(key),'Reader Arabic differs from supplied source: '+key);
 const old=reference.get(key),row=byKey.get(key);assert(old!==undefined&&row,'Missing Tajweed reference '+key);
 const map=align(old,v.arabic,key),labels=Array(v.arabic.length);
 for(const a of row.annotations){
  const rule=rules.indexOf(a.rule);assert(rule>=0,'Unknown Tajweed rule '+a.rule);assert(Number.isInteger(a.start)&&Number.isInteger(a.end)&&a.start>=0&&a.start<a.end&&a.end<=map.length,'Invalid source offset '+key);
  audit.sourceAnnotations++;
  for(let i=a.start;i<a.end;i++)for(let j=map[i][0];j<map[i][1];j++){labels[j]??=[];if(!labels[j].includes(rule))labels[j].push(rule)}
 }
 const spans=[];
 for(let i=0;i<labels.length;){if(!labels[i]){i++;continue}let end=i+1;while(end<labels.length&&JSON.stringify(labels[end])===JSON.stringify(labels[i]))end++;spans.push([i,end,labels[i]]);i=end}
 audit.overlapCharacters+=labels.filter(l=>l&&l.length>1).length;
 // Slicing and rejoining must preserve every supplied character, including pauses.
 let at=0,rebuilt='';for(const [start,end] of spans){assert(start>=at&&end>start&&end<=v.arabic.length);rebuilt+=v.arabic.slice(at,start)+v.arabic.slice(start,end);at=end}rebuilt+=v.arabic.slice(at);assert.equal(rebuilt,v.arabic);
 return {key,length:v.arabic.length,spans};
});
const payload={version:1,source:manifest.url,license:manifest.annotationLicense,arabicSha256:manifest.arabicFileSha256,pageMapSha256:manifest.pageMapFileSha256,rules,verses};
const report={...audit,verses:verses.length,pages:D.pages.length,spans:verses.reduce((n,v)=>n+v.spans.length,0),policy:'Exact character mapping with enumerated edition differences only. Source text and page map are not rewritten. Overlapping source rules are retained in source order; the last supplies the display colour.'};
for(const [name,value] of [['spans.json',payload],['alignment-report.json',report]]){
 const output=JSON.stringify(value)+'\n',file=path.join(dir,name);
 if(process.argv.includes('--check'))assert.equal(fs.readFileSync(file,'utf8'),output,'Stale Tajweed output: '+name);else fs.writeFileSync(file,output);
}
console.log('PASS Tajweed: '+verses.length+' exact verse mappings; 610 unchanged page groups; '+report.sourceAnnotations+' source annotations.');
