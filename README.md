# Islamic Digital Library — local workspace

Recovered from the original private Site source commit dcf2ef93dc59fc8ee646fed7256af93578eb73d3. This is a new package; the earlier ZIP and hosted Site were not modified.

## Deployment

GitHub Pages publishes through `.github/workflows/pages.yml` (shown as **Deploy site**). Main-branch pushes and manual runs on `main` build, package and publish the site. Deployment does not install Chrome or run the automated layout checks. Pull requests and other branches do not publish. The old `panel-spacing.yml` workflow has been removed; layout checks remain available for manual use when requested.

Keep [repository Settings → Pages](https://github.com/Shuaib149/islamic-library/settings/pages) set to **GitHub Actions** under **Build and deployment → Source**, with the existing custom domain and DNS settings. The workflow uses GitHub's built-in token and `github-pages` environment; no additional secret is needed. See [GitHub's publishing-source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

The built files are staged with `node scripts/prepare-pages.cjs <empty-output-directory>`. This keeps `CNAME`, Quran/page data, books, fonts, linked source notices and correction records, adds `.nojekyll`, and omits repository metadata, build scripts, dependencies and the separately deployed Cloudflare service. The deploy job publishes that artifact without a second rebuild. Main-branch runs are serialized. `node scripts/check-pages-package.cjs` is available for manual packaging verification.

For NAS hosting:

1. Copy the contents of this folder into your NAS website document root (currently web/muslim_duas). No new ZIP is needed. See UPDATE.md for the changed-file list.
2. In your installed Synology Web Station, configure a static website whose document root is this folder (the folder containing index.html). Use a free local portal port. Exact screens depend on your DSM/Web Station version.
3. Open that portal using your NAS local hostname or LAN IP. Keep the portal limited to your local network; no internet publication or port forwarding is required.
4. Open both volumes, try search, save a page, reload, and check that the bookmark persists.

All assets are local. Internet is unnecessary while the NAS is reachable. For use without the NAS, copy the complete folder to your computer and open index.html. This package does not cache the entire library in a browser service worker.

## Existing bookmarks and links

The original reader remains in reader.html with its original app.js, data.js, style.css and pages. Original localStorage keys remain unchanged. Bookmarks belong to a browser and origin (scheme, hostname and port). A different NAS address or port does not automatically inherit them. Keep the old portal available until bookmarks have been migrated. Old root hash links now need reader.html before the hash. Bookmark backup and restore are available on the homepage and the reader Saved pages view. Backups contain bookmark page references only. Restore merges and deduplicates entries; it does not replace bookmarks or move the reading position.

## Content and extension

The five top-level sections are Books, Duas, Fortress of the Muslim, Daily Dhikr and Quran. Daily Dhikr now contains 18 user-supplied entries, with attributed reference assessments and approved corrections applied. Duas, Fortress of the Muslim, and Quran remain pending source material. Search covers the two original volumes and the supplied dhikr entries through EXTRA_RECORDS. OCR is imperfect and is not an exact transcription; consult the scans.

catalog.js defines sections and EXTRA_RECORDS. Each additional search entry uses section, title, text, source and href fields; href must point to a local content page. Supply and verify that page separately. Keep future books in their own subdirectories with their original scans. Do not mix their volume numbering into the legacy two-volume reader. Update the collection cards in library.js when adding a new book or activating a pending section. Future import tooling remains to be built.

## Verification limits

JavaScript syntax, backup validation/merge behavior, normalized excerpt offsets, and browser search/filter/Continue Reading flows were checked locally. The current update has not been installed on your Synology NAS; check it there after copying the changed files.

## Design agreement

Preserve the current emerald/gold colors, five-section navigation, homepage layout, and existing reader structure unless the user explicitly requests a format change. Decorative additions use original local geometric linework inspired by the supplied references, without copying their images. No external fonts, scripts, or services. Do not generate a ZIP for routine updates.

## Arabic typography and reference reviews

Use the locally bundled Noto Naskh Arabic as the standard for editable Arabic text going forward; CSS exposes --arabic-reading-font. Do not silently substitute device fonts as the first choice. The screenshot's exact typeface has not been identified. Preserve text access and diacritic spacing; never stretch Arabic letter spacing. Original scanned book pages remain images.

The dhikr review is in dhikr-review.js and REFERENCE-REVIEW.md. It is separate from original dhikr-data.js: source corrections have been approved and applied; the original supplied wording is retained inside each entry archive. Avoid rerunning the earlier import scripts as an update process; they are scratch scripts and may overwrite later manual changes. New entries should use stable IDs and retain provenance, original text and attributed grading evidence.

The current Daily Dhikr header uses dhikr-header.svg. The approved correction log is REFERENCE-REVIEW.md. Retain the local Naskh font, stable entry IDs and source provenance when extending the collection. Original-text archives are historical, uncorrected versions and must remain visually distinguished from active reading text.

## Current Arabic font standard — supersedes earlier Noto-first guidance

Use KFGQPC Uthman Taha Naskh Regular version 2.0, downloaded from the Complex's official Unicode Naskh font page. All pages load arabic-font.css and arabic-font.js. Keep this as the first choice for Arabic, including mixed-language dynamic content. Keep fonts/NotoNaskhArabic.ttf only as fallback for source characters missing from the primary face (currently U+0671, U+06E2 and U+06E5). Do not modify/subset/convert the King Fahd font. Preserve its bundled license and attribution. Existing reading sizes, English fonts and structure are unchanged. Scanned book pages retain their printed typography. See FONT-NOTE.md and UPDATE-FONT.md.

## Current Quranic text rendering — supersedes Naskh-only guidance

Use the unchanged KFGQPC Uthman Taha Naskh v2 for general Arabic and the unchanged KFGQPC Hafs v3 for whole Quran quotations, via the quran-arabic class in arabic-font.css. The Hafs face fixes Quranic mark placement; do not strip source marks, edit font files or position individual marks by hand. Preserve both local font licenses and the Quran source attribution. All 70 Quranic excerpts have approved corrections applied, with original English meanings unchanged. See reviews/QURAN-70-REVIEW.md and UPDATE-DUAS.md. Preserve the existing theme, colors, structure and these King Fahd faces in future changes unless the user requests a change.

## Current Arabic font — user-selected Scheherazade New

This supersedes earlier King Fahd Naskh/Hafs typography guidance. Use locally bundled Scheherazade New 4.500 consistently for all editable Arabic, including Quran quotations. Keep the existing 36px desktop/32px phone reading sizes, theme, colors, structure and religious text. Do not switch fonts in future edits unless the user requests it. Keep the bundled SIL OFL license. The old King Fahd assets are retained for history but are not the current faces. See UPDATE-SCHEHERAZADE.md and FONT-NOTE.md.

## The Prophetic Medicine addition

See UPDATE-MEDICINE.md for the changed-file list and source limitations. The Books section now includes the supplied 653-page edition, with original scans, separate automatic English/Arabic OCR, contents, ingredient navigation and editorial topic/benefit filters. The current font remains Scheherazade New; Arabic Duas and Quranic Duas use identical 36px desktop / 32px phone reading sizes.

## Fortress of the Muslim

Now populated from the supplied 132-chapter, 268-entry text. See UPDATE-FORTRESS.md and FORTRESS-REVIEW.md. Editorial occasion categories and review notes are separate from supplied wording. All pages now load the single floating Go to top control. Current working site: Documents/Codex/Islamic/islamic-library.

## Quran reader

Quran now contains all four supplied text layers and the later 15-line reference PDF. The reader follows 610 source-specific verse groups and preserves 6,236 original verse records. It adds search, optional meanings/transliteration, bookmarks and reading memory. See UPDATE-QURAN.md and quran/SOURCES.md. The responsive text layout reflows; the original PDF preserves exact printed lines.


## Reading goals and completion

`my-reading.html` keeps goals and explicit finished records for books, chapters and stories. Reading controls are also available beside a story and in book readers. Data stays in this browser by default; local completion and reading backups work offline. The page is intentionally excluded from search indexing.

Run `node scripts/check-reading-state.cjs` for local goals, completion and backup checks. `node scripts/build-site.cjs` rebuilds the reading catalog, page and offline shell along with the existing content.


## Moderated community reflections

Ordinary website pages include moderated community comments. Visitor comments and replies require approval; email addresses are excluded from public responses. Private feedback and corrections use a separate moderator-only inbox, also used by Contact Us for direct browser submissions. Private messages cannot be published. The protected dashboard supports review status, private notes and permanent removal alongside the existing public moderation tools.

The service uses Cloudflare Workers + D1 alongside GitHub Pages. The private inbox database migration and updated Worker were deployed on 31 December 2026. The owner can publish the rebuilt website; a real browser security challenge and private-inbox submission should then be checked. See [cloudflare/reflections/SETUP.md](cloudflare/reflections/SETUP.md) and [deployment status](cloudflare/reflections/DEPLOYMENT-STATUS.md) for activation and privacy/retention details. Site rebuilds regenerate allowed thread/page registries; redeploy the Worker when those change. No live submissions or notifications were sent during local testing.

Urdu prayers and their meaning-based categories are maintained in `sources/urdu-duas.json`. Run `node scripts/build-site.cjs` to regenerate the collection, dedicated pages and search index. Keep existing prayer IDs stable; label newly composed personal supplications separately from material based on Quran or hadith.

Layout checks are manual and are not part of deployment. When requested, run `node scripts/build-site.cjs --check-layout`. This rebuilds the site and checks actual panel insets, gaps between cards, topic heading alignment and horizontal overflow at 320, 390, 700 (landscape), 768 and 1440 pixels in light and dark themes. It covers the Urdu and Quranic duas, learning reference cards, reading preferences, Quran disclosures and Adhkar setup. Reader interaction checks also cover Arabic-only ayah selection and bookmarking, dismissal and repeated jumps, selected-text contrast in both themes, and Adhkar completion from zero to 100% without counting skipped entries. They also verify the fixed mobile reader, independently scrolling Arabic, closing and reopening without cloning counters, PNG card export and native-share/download fallback. Chrome/Chromium and Node 22+ are required; set `CHROME_BIN` if Chrome is installed in a nonstandard location. The check uses a temporary browser profile and local server.

Filled or bordered reading panels must own their horizontal inset (at least 16px), and stacked cards must retain at least 16px of separation. Keep these rules in the component stylesheet; do not remove a panel’s inset to compensate for nested padding. Section headings using a semantic `header` must reset the site masthead’s layout. Add new panel components to `scripts/check-panel-spacing.cjs` when introducing them.

The illness/funerals and caring-for-the-heart guides are maintained in `sources/illness-death-funerals-guide.json` and `sources/caring-for-the-heart-guide.json`. Their builders share `scripts/build-topic-guide.cjs` so new chapters, examples and source cards keep the established guide spacing. Both pages are included in the browser layout checks.

The twice-daily homepage popup uses the approved emerald gradient, faint gold geometric pattern and cream/gold text in both website themes. It exports its live card design, including the MuslimDuas wordmark, four-point star and site address, as a full-height PNG. Popup navigation buttons, the close control and the noon/midnight schedule are omitted from the shared/saved image; the quiet-remembrance line and branding remain. Share uses the device share sheet when image-file sharing is available; Save image provides a download fallback. Rendering is prepared before the tap to preserve mobile browser user activation. The MIT-licensed html-to-image bundle in `vendor/` loads only when the popup opens.

On phones, choosing an occasion first shows the reading plans. Choosing Easy, Medium, Hard or a saved Custom plan then opens a native full-screen reading dialog using the existing live card and ledger. Arabic, optional translations and source notes scroll in the middle pane; the completion bar, counter, navigation and count guidance remain visible. Close returns to reading plans. The desktop reader keeps its page layout.

Adhkar reader options: auto-advance defaults to on and can be disabled; the screen-awake preference defaults to off and requests the native Screen Wake Lock API only while a chosen reading session is active and visible. It releases on close, completion, backgrounding and page exit, and resumes on return where supported. Both preferences are saved on this browser. Undo reverses the most recent increment or decrement, returns to its dhikr after auto-advance, and can undo the final count from the completion screen. Undo restores that completed round without overwriting later counter changes from another tab. The Undo action itself is limited to the current visit and clears on plan changes, restart or reset. `scripts/check-adhkar-progress.cjs` verifies ledger scope, completed-round recovery and concurrent-update handling; it runs when the manual layout checks are requested.

Pending projects are recorded in [PENDING.md](PENDING.md).

## Seerah journey — all ten parts

`seerah.html` implements the painterly ten-part journey. All ten parts each have four chapters. Part 3 follows the first revelation, the renewed call to arise and warn, the first believers, and the warning at Safa. Part 4 follows persecution, refuge across the Red Sea, Hamzah and Umar joining Islam, and the boycott.

Content, connection guides, people profiles and bibliographic notes live in `sources/seerah.json`; regenerate with `node scripts/build-seerah.cjs`, also included in the normal site build. Global chapter IDs remain sequential while `part` groups the chapters; the builder derives the local number and total. Part availability must match its chapters. Previous/Next crosses part boundaries; Back returns to the current part. Existing chapter slugs, story anchors and saved positions remain unchanged.

All forty chapters share the approved 1080px reading width, warm section cards, At a glance, sticky section guide, source passages, reflections and closed-by-default people cards. Story and search links open the selected person automatically. All 284 chapter profiles are searchable. Header names flow inline; chapter rows share a baseline; navigation links have consistent pointer and keyboard feedback in both themes.

Source notes distinguish historical Seerah/tafsir accounts from directly cited Quran and authenticated hadith. Later events or recollections are labelled separately. The opening account is linked to Sahih Muslim 160a and Sahih al-Bukhari 3/4953; renewed revelation to al-Bukhari 4; the early-circle recollection to 3660; and Safa and the warning to relatives to 4770/2753. Quran passages include 96:1–5, 74:1–7, 87:14–17, 26:214–215, 111 and 15:94. The later teaching at 49:13 is explicitly labelled later. The family meetings and broader conversion sequence remain historical biography, not details independently authenticated by unrelated hadith. Exact dates, pause length, conversion rankings and early prayer schedules are not reconstructed. Dar al-Arqam’s later use is introduced without shifting it into the first days of revelation.

Quran passages reuse unchanged Arabic/Pickthall text from the existing library, with Tanzil attribution retained. Narrative summaries and editorial reflections are distinct from the quotations. Artwork is conceptual, not a reconstruction; no Prophet, family member, companion or angel is depicted. The four Part 3 paintings show an empty Hira setting in ordinary natural light, a folded covering, a learning courtyard and the setting of Safa. Provenance is recorded in `seerah-art/story-art-notes.json`.

The overview has ten scroll-linked stages and a sticky navigator. A painted four-frame camel follows the trail only during scrolling, pausing for Reduce motion or background tabs. Darkened dots show page position, not chapter completion. Saved reading positions use `muslimduas:seerah:reading:v1`; adding a part preserves previous positions. The Arabia map remains self-contained, using public-domain Natural Earth coastlines and approximate regional washes rather than exact historic borders. `scripts/build-seerah-map.cjs` regenerates it during the build.


Part 4 adds 29 story sections, 26 chapter-specific people profiles and four new Stories-style paintings. Quran passages reuse unchanged library text. Hadith summaries link to their narrations; the Musnad Ahmad 1740 and Tirmidhi 3681 grading notes are explicit. Historical accounts (including Hamzah’s conversion and the detailed boycott narrative) remain labelled separately. The familiar detailed Umar conversion scene and the insects/document report are not presented as authenticated scenes. See [Part 4 source and artwork review](sources/seerah-part4-review.md).


Part 5 adds four chapters covering loss and Ta’if, the Night Journey and prayer, the people and pledges of Yathrib, and preparations for the Hijrah. It includes 29 story sections, 26 profiles, four new Stories-style paintings and 17 in-story illustrations. Quran text remains unchanged; source cards distinguish authenticated narrations, historical biography, later recollections and disputed dating. See [Part 5 source and artwork review](sources/seerah-part5-review.md). The logo concepts remain separate previews and no branding changes are included.


Part 6 continues with three nights at Thawr, the coastal road, the welcome at Quba and Madinah, and the community’s first foundations. Four new Stories-style paintings accompany 30 narrative sections and 29 chapter-specific people profiles. Quran passages and original hadith summaries sit beside the narrative; disputed Quba stay lengths and the historical transmission of the Madinah charter are distinguished. Source and artwork notes: `sources/seerah-part6-review.md`.

Part 7 continues with worship and the life between prayers, Badr, Uhud, and care, loss and responsibility. Four new Stories-style paintings accompany 33 narrative sections and 33 chapter-specific people profiles. Quran passages and original hadith summaries sit beside the narrative; differing Badr totals, thematic household memories and the Banu al-Nadir chronology are distinguished. Source and artwork notes: `sources/seerah-part7-review.md` and `sources/seerah-part7-artwork.json`.

Part 8 continues with the Trench and the Confederates, Banu Qurayzah and Sad’s judgement, Aishah’s ordeal during the slander, and Hudaybiyyah. Four new Stories-style paintings accompany 35 narrative sections and 37 chapter-specific people profiles, with 34 in-story illustration placements. The source notes distinguish historical chronology, the surviving captive’s account, disputed dating of the slander and the terms and consequences of the treaty. See `sources/seerah-part8-review.md` and `sources/seerah-part8-artwork.json`.

Part 9 adds four chapters: Khaybar and the wider horizon; the promised visit and Mu’tah; the return to Makkah; and Hunayn, Ta’if and the return to Madinah. It includes 36 narrative sections, 38 chapter-specific people profiles, five new Stories-style paintings and 34 in-story illustration placements. Source notes distinguish authenticated reports from biography, conflicting reports about Maymunah’s marriage, the limits of conquest accounts, and the difference between the two Abu Sufyans. See [Part 9 review](sources/seerah-part9-review.md) and [artwork provenance](sources/seerah-part9-artwork.json).

Part 10 completes the reading journey with Tabuk, delegations and household life, the Farewell Pilgrimage, the final illness and death. It adds 41 story sections, 44 chapter-specific people profiles and five original Stories-style paintings. A final journey card replaces the former planned-part ending. Sources distinguish reported events, later recollections, historical chronology and closing reflection; the unwritten statement is not reconstructed and farewell addresses retain their separate settings. See [Part 10 review](sources/seerah-part10-review.md) and [artwork provenance](sources/seerah-part10-artwork.json).
