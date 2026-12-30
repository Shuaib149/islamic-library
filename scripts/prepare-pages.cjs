/* Package the successful build, without rebuilding between checking and upload. */
'use strict';
const fs=require('node:fs'),path=require('node:path');
const excluded=new Set(['scripts','cloudflare','node_modules','_site']);
function prepare(root,destination){
 root=path.resolve(root);destination=path.resolve(destination);
 if(root===destination||root.startsWith(destination+path.sep))throw Error('Choose a separate output directory.');
 if(fs.existsSync(destination)&&fs.readdirSync(destination).length)throw Error('Pages output must be empty; refusing to publish a stale package.');
 if(!fs.existsSync(path.join(root,'index.html')))throw Error('The checked site has no index.html.');
 const files=[];
 function visit(dir,relative=''){
  for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
   if(entry.name.startsWith('.')||entry.name==='node_modules'||(!relative&&excluded.has(entry.name)))continue;
   const from=path.join(dir,entry.name),rel=path.join(relative,entry.name);
   if(from===destination)continue;
   if(entry.isSymbolicLink())throw Error('Pages assets must be regular files: '+rel);
   if(entry.isDirectory())visit(from,rel);else if(entry.isFile())files.push([from,rel]);
  }
 }
 visit(root);fs.mkdirSync(destination,{recursive:true});let bytes=0;
 for(const [from,rel] of files){const to=path.join(destination,rel);fs.mkdirSync(path.dirname(to),{recursive:true});fs.copyFileSync(from,to);bytes+=fs.statSync(from).size}
 fs.writeFileSync(path.join(destination,'.nojekyll'),'');
 // Keep the existing domain file and copy exactly the built reader assets.
 for(const name of ['CNAME','quran.html','quran-data.js','quran/tajweed/spans.json']){
  const source=path.join(root,name);if(fs.existsSync(source)&&!fs.existsSync(path.join(destination,name)))throw Error('Missing published asset: '+name);
 }
 return {files:files.length+1,bytes,destination};
}
if(require.main===module){const result=prepare(path.resolve(__dirname,'..'),process.argv[2]||path.resolve(__dirname,'../_site'));console.log('Prepared '+result.files+' checked site files ('+(result.bytes/1048576).toFixed(1)+' MiB) in '+result.destination)}
module.exports={prepare};
