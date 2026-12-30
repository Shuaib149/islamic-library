'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict'),{prepare}=require('./prepare-pages.cjs');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'muslimduas-package-')),root=path.join(temp,'source'),out=path.join(temp,'site');
function file(name,text){const target=path.join(root,name);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,text)}
try{
 const publicFiles={'index.html':'<h1>Checked site</h1>',CNAME:'muslimduas.com','quran.html':'<p>Quran reader</p>','quran-data.js':'window.QURAN_DATA={};','quran/tajweed/spans.json':'{"version":1}','publications/book/page.png':Buffer.from([137,80,78,71]),'sources/TANZIL-NOTICE.txt':'Source attribution','reviews/quran-70-review.html':'Correction record'};
 for(const [name,text] of Object.entries(publicFiles))file(name,text);
 for(const name of ['.git/config','.wrangler/state','scripts/build.cjs','cloudflare/backend.js','node_modules/dependency/index.js','_site/old.html'])file(name,'Not a site asset');
 prepare(root,out);
 for(const name of Object.keys(publicFiles))assert.deepEqual(fs.readFileSync(path.join(out,name)),fs.readFileSync(path.join(root,name)),'Published bytes changed: '+name);
 assert(fs.existsSync(path.join(out,'.nojekyll')));
 for(const name of ['.git','.wrangler','scripts','cloudflare','node_modules','_site'])assert(!fs.existsSync(path.join(out,name)),'Development files included: '+name);
 assert.throws(()=>prepare(root,out),/must be empty/);assert.throws(()=>prepare(root,root),/separate output/);
 fs.symlinkSync(path.join(root,'index.html'),path.join(root,'linked.html'));assert.throws(()=>prepare(root,path.join(temp,'bad-links')),/regular files/);
 console.log('PASS Pages packaging: exact checked assets, domain, source notices, excluded development files, stale-output protection and symlink rejection.');
}finally{fs.rmSync(temp,{recursive:true,force:true})}
