/* Rebuild just the Stories shelf using the same renderer as the full site build. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{renderStoryCards}=require('./story-cards.cjs');
const root=path.resolve(__dirname,'..'),context={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'stories-data.js'),'utf8'),context);
const file=path.join(root,'stories.html'),html=fs.readFileSync(file,'utf8'),grid=/<nav class="stories-grid"[^>]*>[\s\S]*?<\/nav>/;
if(!grid.test(html))throw Error('Stories card grid was not found');
fs.writeFileSync(file,html.replace(grid,()=>'<nav class="stories-grid" aria-label="Choose a story">'+renderStoryCards(context.window.STORIES_DATA,root)+'</nav>'));
console.log('Built '+context.window.STORIES_DATA.length+' illustrated story cards, newest first');
