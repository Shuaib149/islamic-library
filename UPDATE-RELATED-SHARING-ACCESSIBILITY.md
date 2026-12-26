# Related reading, passage sharing and accessibility

Related reading uses editorial topic connections in `scripts/related-curation.cjs`, checked against supplied titles, Quran references, story references and existing collection categories. It does not infer themes from search keywords, claim that two narrations are identical, or create recitation/treatment benefits. Connections carry each destination’s own reference/context. New stories require a topic decision in the curation file before the build succeeds.

The build checks selected Quran verse references and local destinations/anchors, writes `reading-connections.json`, and adds crawlable related links to reading HTML. Entry-specific Related reading buttons load their lists only when expanded. Context updates with Quran selections, book page turns and Adkhar navigation. Older downloaded HTML gets the current tools through its cached shared script.

Copy reading link produces three plain-text lines: title, supplied reference (or a clear collection/source label), and the direct reading URL. It does not include passage quotations, personal notes, search terms or custom reading-plan contents. Adkhar links use the all-entry reader so the same entry can be opened without the sender’s personal plan. Clipboard refusal opens a keyboard-accessible dialog with selectable text; it never sends a message or invokes a social service.

Accessibility changes include a working main-content skip target, visible focus on all controls, keyboard focus kept clear of sticky reading controls, menu visibility while its controls have focus, focus entry/return for full-screen reading, named reading actions, a polite copy/reading status, accessible repetition counts, larger touch controls, wrapped 24px Adkhar progress targets, reduced-motion support and text contrast corrections. Gold decoration remains gold; informational text uses darker gold or theme text colours where needed. Source texts and author/publisher credits are preserved.

Rebuild with `node scripts/build-site.cjs`. Publish generated HTML together with `passage-tools.js`, `reading-access.css`, `accessibility.js`, `reading-connections.json` and the changed header/reader/offline scripts. The app shell cache version is now `muslimduas-app-shell-v85`; existing selected-reading download caches retain their names.

This is an implementation review with browser accessibility-tree, keyboard, contrast and layout checks. It is not a formal accessibility certification or a physical screen-reader/device test.

Validation completed:

- 29 selected reading destinations and 313 entry topic mappings; local destinations, entry anchors and Quran verse references checked during the build. Generated related links remain crawlable without JavaScript.
- Direct-copy payloads checked for Quran verses, collection entries, Fortress, Arabic/Urdu duas, feelings prayers, Adkhar and book pages. Adkhar links reopen independently of personal plans. Search parameters and notes are absent. An unsubmitted page-number edit cannot change the shared displayed page.
- Clipboard-refusal dialog: named field, selected text, fit within mobile viewport, Escape dismissal and focus return. Search dialog: keyboard focus containment and return on Escape. Skip link and full-screen entry/return checked using keyboard events.
- Expanded controls at 320px, 390px, landscape 844px and desktop 1440px; light/dark previews inspected. All 41 public pages fit at 320px with one main landmark and unique IDs. All seven book readers passed Next/Previous/full screen/exit at mobile, landscape and desktop widths.
- Browser accessibility-tree control names and computed text contrast checked for all 41 public pages in both themes; issues found were corrected and the affected pages checked again. No unnamed visible controls or measured text-contrast failures remained in the checked states. Decorative graphics, disabled controls and hidden skip-link states are excluded from text-contrast measurements.
- With the separate preview server stopped and ordinary browser cache cleared, downloaded content retained related suggestions, direct copying and the older-download compatibility loader. Related destinations still need their own download to be read offline.
- JavaScript syntax, whitespace, complete offline dependencies, unchanged 41-URL sitemap, single shared includes and repeat-build idempotence passed. No runtime exceptions were observed. Mobile checks used browser emulation.
