/* One local, dependency-free rebuild after changing content or templates. */
require('./build-urdu-duas.cjs');
require('./build-prayer-types.cjs');
require('./build-hanafi-guide.cjs');
require('./build-quran-translations.cjs');
require('./build-quran-tajweed.cjs');
require('./build-ramadan-guide.cjs');
require('./build-purification-guide.cjs');
require('./build-womens-worship.cjs');
require('./build-zakah-guide.cjs');
require('./build-manners-guide.cjs');
require('./build-halal-living.cjs');
require('./build-arabic-reading.cjs');
require('./build-hajj-umrah.cjs');
require('./build-articles-of-faith.cjs');
require('./build-repentance-guide.cjs');
require('./build-patience-gratitude-trust.cjs');
require('./build-sincerity-intention.cjs');
require('./build-practical-prayer.cjs');
require('./build-understanding-quran.cjs');
require('./build-understanding-hadith.cjs');
require('./build-first-mosque-visit.cjs');
require('./build-illness-death-funerals.cjs');
require('./build-caring-for-the-heart.cjs');
require('./build-learning.cjs');
require('./build-seerah.cjs');
require('./build-reading.cjs');
require('./build-reflections.cjs');
require('./build-site-pages.cjs');
require('./build-related-content.cjs');
require('./build-search-index.cjs');
require('./build-app-shell.cjs');

// Opt into the browser layout gate before publishing generated pages.
if(process.argv.includes('--check-layout')){
 require('./check-adhkar-progress.cjs');
 const result=require('node:child_process').spawnSync(process.execPath,[require('node:path').join(__dirname,'check-panel-spacing.cjs')],{stdio:'inherit'});
 if(result.error)throw result.error;
 if(result.status!==0)process.exit(result.status||1);
}
