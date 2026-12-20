# Quran reader update

The updated site is `/Users/khan/Documents/Codex/Islamic/islamic-library`.

Copy these files into the existing NAS document root `web/muslim_duas`, keeping their relative locations:

- quran.html, quran-reader.css, quran-reader.js, quran-data.js, quran-carving.svg.
- Entire new quran/ folder: four source text files, the later 15-line reference PDF, source notices, manifest and page map (about 55 MB).
- Updated index.html, catalog.js and library.js, which add Quran results to homepage search.
- Optional reviews/quran-responsive.html for the phone-width review.

No new Web Station service or port is required. Refresh the browser cache after copying. No ZIP was created. The earlier Saudi PDF was superseded by your later 15-line PDF, and is not included as a runtime dependency.

## Reader features

- 114-surah and ayah navigation; 610 source-specific reading-page groups.
- Arabic text from the supplied Uthmani file, unchanged.
- Independent transliteration, English (Pickthall) and Urdu (Jalandhry) switches, with saved preferences.
- Quran-wide search in all four layers, plus exact references such as 2:255. Results link to highlighted verses.
- Page and verse bookmarks, bookmark backup/restore with merge and validation.
- Last page remembered automatically on the current browser and NAS address.
- Arabic size control, focus reading, print layout, keyboard previous/next, original-PDF page link, and floating Go to top.

The text reflows for desktop/mobile within an original gold arabesque border. Page grouping follows the supplied 15-line reference. Exact printed 15-line layout remains available through the original PDF link. See quran/SOURCES.md for mapping details and the difference between reading page and PDF page numbers.

Bookmarks remain local to the browser’s site address, scheme and port. Use the Quran bookmark backup before changing devices or addresses. Quran storage is separate from the existing book bookmarks. A backup contains Quran bookmarks, not the last reading position or settings.

## NAS check

Open Quran, go to 2:255, switch each text layer independently, bookmark the page, reopen the page and confirm the reading place. Search Arabic and Urdu as well as an English word. Test the original reference link and check the page number. Try bookmark backup and restore on your phone. The existing Books, Duas, Fortress and Daily Dhikr content is unchanged.

## Rollback of the fixed-line change

The responsive Quran layout has been restored. To apply this rollback on your NAS, replace quran.html, quran-reader.js and quran-reader.css. Copy quran/SOURCES.md to restore the matching reading notes. Refresh the browser cache. quran-lines.js is no longer loaded and can remain unused on the NAS. Text files, PDF page grouping, translations, bookmarks and reading-position storage are unchanged. No ZIP created.

## Per-ayah translation placement

Upload quran.html, quran-reader.js and quran-reader.css together. The HTML now requests version 27 to avoid cached fixed-line assets. Each enabled transliteration/translation is grouped inside its own ayah beneath the Arabic. Refresh the browser after uploading all three files.
