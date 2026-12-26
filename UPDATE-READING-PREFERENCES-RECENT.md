# Shared reading preferences and recently viewed

Reading preferences appear in a compact disclosure on the home page, Saved Bookmarks, Offline favourites and reading pages. They save Arabic/Urdu prayer size, translation/story text size, line spacing, and English/Urdu/transliteration visibility where supplied. Existing section sizes and Quran language choices remain the default until a shared setting is selected. Existing size sliders and Quran checkboxes also update the shared preference.

The local key is `muslimduas:reading-preferences:v1`. Restore reading defaults removes text-size overrides and restores Quran display defaults without deleting bookmarks, personal notes, counters or the current reading page. Original book scans retain their printed sizes and existing zoom controls. Text preferences follow the Quran into full screen. References, review notes and unclassified source narration remain available when translations are hidden.

Recently viewed appears beside Continue reading on the home page and on Saved Bookmarks. It keeps up to 20 local readings, shows six initially, and supports Show all, individual removal, Pause/Resume and Clear history. Books have one latest-page item per title; individual duas and Fortress entries have distinct reading links. Quran remembers its latest page/verse, Adkhar its current session/entry, and stories their reading page. Visits in hidden tabs are not recorded. No search terms, personal notes, contact form messages or external URLs are stored in this history.

History is stored in `muslimduas:recently-viewed:v1`, independently of bookmark and progress stores. Clearing it preserves those stores. Both features remain local to the current browser/app and do not sync across devices. Neither is included in bookmark backups.

Build using `node scripts/build-site.cjs`. This regenerates shared includes, the unchanged 41-URL sitemap, search data and the small app shell. Publish the generated HTML together with `reading-preferences.js`, `reading-preferences.css`, `recently-viewed.js`, the changed Quran/offline/shared scripts and `app-shell.json`. The worker now uses `muslimduas-app-shell-v84`; reading download caches retain their existing names. A compatibility loader lets older downloaded HTML use the updated controls through its cached shared script.

Validation completed:

- Saved sizes, line spacing, translation visibility, reset, legacy sliders and original Quran defaults; source references stay visible.
- Distinct dua history, latest-page book deduplication, exact reading links, pause/resume persistence, individual removal, history clearing, twenty-item cap and Show all. Bookmark notes and reading progress are preserved.
- Reading sections at 320px and 390px mobile widths, 844px landscape and 1440px desktop, including the largest text/spacing settings. Light and dark previews inspected.
- All seven books: Next, Previous, full screen and exit at mobile, landscape and desktop widths. Large Quran text and translations in full screen.
- With the preview server stopped and ordinary browser cache cleared: preferences and history persist; pausing survives reload; notes remain; the app opens offline; a previously downloaded book page loads the updated tools without duplicate controls.
- JavaScript syntax, generated asset inclusion, unchanged 41-URL sitemap, offline shell dependencies, repeat-build idempotence and whitespace checks passed. No runtime exceptions were observed. Mobile checks used browser emulation.
