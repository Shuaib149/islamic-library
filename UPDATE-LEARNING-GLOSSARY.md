# Guided learning and Islamic glossary

Two static pages are added without changing existing reading URLs, bookmark storage or the main header navigation.

## Guided learning — learning.html

Four paths connect 22 existing readings:

- First steps in Islam: six readings on belief, the pillars, the Prophet, a short surah and dua.
- Learn wudu and Salah: six readings, with the Hanafi school explicitly labelled on the card and the path.
- Build a daily remembrance routine: five readings linking existing morning, after-Salah, evening and before-sleep resources.
- Quran reading and good character: five readings connecting Quran passages with stories and reflection.

Each step has its own stable anchor, a reading link and relevant glossary words. Optional review checkboxes update a progress bar and a Continue path link. The last selected path is remembered. Checkmarks record reviewed readings, not mastery or religious practice; following a link does not automatically mark a step reviewed.

Progress uses the separate `muslimduas:learning-paths:v1` browser key. Existing bookmarks, notes, Quran settings and Adhkar counters are untouched. Storage failures retain the current visit's checkmarks and show a clear message. Progress is local to the browser and is not included in the existing bookmark backup or synced to another device.

## Glossary — glossary.html

39 short definitions include Arabic names, alternate spellings, related words and links to the site's existing readings and their source context. Five topic filters cover faith/pillars, Quran/hadith, prayer/purification, remembrance and character/giving.

Search matches names, aliases, Arabic and meanings. Matching ignores diacritics and common apostrophe variations, so searches such as “wudhu”, “ablution”, “rak'ah” and Arabic spellings work. A–Z navigation and direct term anchors remain usable when a filter is active. Query/topic filters can be shared in the URL. Definitions and all reading links are present in the static HTML; scripts only enhance filtering and review checklists.

## Discovery and integration

- A compact “Learn at your own pace” section is added to the homepage.
- Every shared footer links to both resources.
- Relevant existing reading pages have “Words in this reading” links.
- Global search includes the four paths and 39 glossary terms.
- Both canonical pages have metadata and sitemap entries; the sitemap now contains 47 URLs.
- The small app shell includes both pages and their local data, script, styles and fonts. After it has installed while connected, glossary search and path progress work offline. Linked readings still need a connection unless separately available offline.
- Arabic keeps the existing Scheherazade/Naskh family choices; English UI/body and headings keep Noto Sans and Lora.

## Editing

Edit `sources/learning-content.json`, then run `node scripts/build-site.cjs`. Do not edit the generated `learning-data.js` or page bodies directly. The learning builder checks duplicate IDs, topic/term references, local reading files and reading anchors, including Quran verse references and book page numbers. Keep existing term/path/step IDs stable when editing: they are used by direct links and saved progress.

The short definitions are introductory explanations based on existing site readings. Preserve school distinctions and source context when extending them.

## Validation

Functional checks cover stored and reversible progress, next-step resume links, storage-denied memory fallback, unchanged bookmark keys, alias/Arabic/topic searches, empty/reset states, shared filters, direct and related term links, global search and no-script readability. Browser checks cover 320px, 390px, 844px landscape and 1440px desktop in light/dark themes, visible form controls, touch-target heights, no horizontal overflow and exactly one stylesheet/footer link pair. Native Tab/Space controls and offline reads are also checked after clearing the browser HTTP cache and disconnecting the network.

These are browser-emulation checks, not physical-device certification. No changes have been pushed.
