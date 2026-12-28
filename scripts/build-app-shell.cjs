/* Small installation shell; reading content is still downloaded on demand. */
const fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..');
const files=new Set(['my-reading.html','learning.html','glossary.html','reading-connections.json','offline.html','bookmarks.html','contact.html','manifest.webmanifest','app-icons/icon-192.png','app-icons/icon-512.png','app-icons/apple-touch-icon.png']);
const base=new URL('https://muslimduas.com/');
function add(raw,file){try{const u=new URL(raw,new URL(file,base));if(u.origin!==base.origin)return;const relative=decodeURIComponent(u.pathname.slice(1));if(relative&&!relative.includes('..')&&fs.existsSync(path.join(root,relative)))files.add(relative)}catch{}}
const checked=new Set();while([...files].some(f=>!checked.has(f))){for(const file of [...files]){if(checked.has(file))continue;checked.add(file);if(!/\.(html|css)$/.test(file))continue;const text=fs.readFileSync(path.join(root,file),'utf8');if(file.endsWith('.html')){for(const m of text.matchAll(/<(?:script|link)\b[^>]*?(?:src|href)=["']([^"']+)["'][^>]*>/g))add(m[1],file)}else for(const m of text.matchAll(/url\(\s*['"]?([^'"\s)]+)['"]?\s*\)/g))if(!m[1].startsWith('data:'))add(m[1],file)}}
fs.writeFileSync(path.join(root,'app-shell.json'),JSON.stringify([...files].sort(),null,2)+'\n');
console.log(files.size+' app shell assets (no reading scans or full-library data)');
