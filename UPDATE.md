# Reading tools update

Copy these nine files from this folder into your existing NAS document root, web/muslim_duas, replacing matching files and adding the new ones:

- index.html
- reader.html
- library.js
- library.css
- app.js
- reading-state.js (new)
- search-tools.js (new)
- reader-additions.css (new)
- geometry.svg (new)

No need to upload pages/, data.js, catalog.js, or style.css again. Keep the existing NAS folder and portal address. Back up the current website files before replacing them. Reload the website afterwards; if needed, refresh with the browser cache bypassed. No Web Station configuration change is needed.

Continue Reading appears after opening a page in the reader, and uses the position saved by that browser. Bookmark tools are below the homepage hero (expand Bookmark backup & restore) and in Saved pages in the reader. Back up bookmarks downloads a JSON file. Restore bookmarks selects that file and merges its bookmarks into this browser. Existing bookmarks remain; duplicates are removed. Restore does not transfer reading position, theme, or device settings. It is manual transfer, not automatic sync.

Search now supports highlighted OCR excerpts, chapter and volume filters, and hadith-number queries using the existing extracted index. The scans remain authoritative. Arabic normalization supports unvocalized queries where source OCR contains Arabic; it does not create missing Arabic OCR.

Checks: search mercy, filter to Volume 2 and As-Salam (Greetings), open the returned page, return home and use Continue Reading. Save a page; export a backup; restore it on another browser; import twice to confirm duplicates are avoided. Test again on your phone.

# Daily Dhikr content update

For this update copy these eight files into web/muslim_duas:

- index.html (updated asset references)
- library.js (supplied dhikr search results and section entrance)
- catalog.js (adds dhikr to global search)
- dhikr.html (new dedicated section page)
- dhikr.js (new section filters and navigation)
- dhikr.css (new section styling using the established colors)
- dhikr-data.js (18 supplied entries)
- supplied-dhikr.txt (the original supplied text, unchanged)

The preceding nine-file reading tools update must already be present. No ZIP is generated. Keep all other files and pages in place. Refresh after copying; open Daily Dhikr, then Explore Daily Dhikr. Entries are also available through global search. Each entry has a stable link such as dhikr.html#dhikr-01.

Occasion filters follow supplied text: General (7 entries), Morning (11), Evening (9), Afternoon (1), Day and night (1). Categories overlap. The original source references and wording have not been independently authenticated; review flags identify incomplete or apparently joined citations. No audio or evening text variant was invented. Repetition labels are as supplied.

# Reference review and Arabic typography — review edition

This update presents the audit before religious-text corrections are approved. Copy these updated/new items into the existing web/muslim_duas folder:

- dhikr.html
- dhikr.js
- dhikr.css
- dhikr-review.js (new)
- library.css
- arabesque.svg (new)
- REFERENCE-REVIEW.md (new)
- fonts/NotoNaskhArabic.ttf (new; preserve the fonts/ subfolder)
- fonts/OFL-NotoNaskhArabic.txt (new; font license)

The original dhikr-data.js and supplied-dhikr.txt are unchanged. Keep all existing assets. No ZIP was created. Reload the page after copying.

Neutral display titles and expandable source/narration panels improve reading; the original supplied titles remain inside Original narration & notes. The new Reference review filter distinguishes a weak route, disputed grading, proposed corrections, and sound checked references. Review details include named graders and optional external source links. These links open only when selected; the site and font operate locally without external requests.

All 18 entries have a review record. Some secondary citations could not be fully checked, especially Ibn Majah 3798; the audit records this limit. No claim is made that every wording and edition is proofread or every chain has been independently graded. The proposed citation, transliteration, timing and reward corrections require your approval before the underlying data is changed.

The Arabic font is bundled Noto Naskh Arabic from the official Google Fonts repository, under SIL OFL. It is a Naskh-style visual approximation of the supplied screenshot, whose exact font name is unknown. Use this same local font for future Arabic text. Reading sizes use rem units: Arabic 28px desktop / 26px phone at default browser settings, English body 16px, entry headings 22px, main labels 14px. Original scanned book images retain their printed typography.

# Latest update — approved corrections and replacement header

This section supersedes the earlier review-edition instructions above. Corrections are now applied with user approval. No ZIP is created.

Copy these ten files from this folder into web/muslim_duas, replacing matching files:

- index.html
- library.js
- catalog.js
- dhikr.html
- dhikr.js
- dhikr.css
- dhikr-data.js
- dhikr-review.js
- dhikr-header.svg (new local header artwork)
- REFERENCE-REVIEW.md

Keep all existing files, including pages/, supplied-dhikr.txt, search-tools.js, reading-state.js, geometry.svg and the reader files. If you have not installed the previous typography update, also copy library.css and the entire fonts/ folder (NotoNaskhArabic.ttf and its OFL license). The new header no longer uses arabesque.svg; leaving that unused file in place does no harm. No scan re-upload or Web Station configuration change is needed. Refresh the browser after the copy.

Current behavior:

- All 18 original entries remain, with original supplied fields preserved in an expandable archive.
- Active source lines, selected text variants, transliteration errors, timing and numerical-count metadata are corrected according to the approved review.
- Disputed entries 3, 5, 14 and 15 retain clear attributed labels. Entry 7 uses a separately sourced Bukhari prayer, with the original weak story explicitly distinguished and archived.
- Three supplied praise phrases in entry 18 are individual 100-fold items; no fourth clause is invented.
- The obsolete “Link to this entry” footer is removed. Stable entry IDs remain available for global-search links.
- The replacement header is locally drawn vector geometry with an emerald field, gold lattice and shaped frame, inspired by the supplied sample. Noto Naskh Arabic and the established reading sizes remain in use.

Tests run locally: corrected-source/timing/count assertions, original-archive equality, all-entry rendering, disputed/weak filters, Arabic search, reset behavior, separate praise items, valid SVG and no pending-approval placeholders. A browser preview confirmed the corrected page loads and displayed the new banner. Check the NAS copy and phone after upload.
