# Heart collection, book readers and update dates

## Changes

Duas for the Heart now contains the eight supplied categories, with 18 distinct prayers shared across 32 category entries: Sad (4), Depressed (11), Lonely (3), Unloved (5), Hurt (3), Suicidal (4), Defeated (1), and Humiliated (1). Categories use matching cards and open prayers on the same page. Search, Arabic sizing, transliteration, Translation, Copy and source notes are included. Each prayer/category pair has a stable search destination, and the collection is included in live search, library search and the Duas hub. Copied UI labels and escape characters were excluded from the content. Cleaned supplied prayer text is archived in `sources/heart-duas-supplied.json`.

Feeling labels organize the collection; no new prescribed timings, recitation counts or promises are assigned. The supplied support message accompanies the Suicidal category, with immediate help guidance. The life/death supplication includes its surrounding context discouraging wishing for death because of hardship. The Humiliated prayer is labelled as a general supplication with disputed attribution. Source notes retain the distinction between Quran excerpts, reported wording and adaptations. References include Bukhari 6369, 5671, 834 and 6347; Abu Dawud 5085, 5090 and 5074; Tirmidhi 3491; Muslim 918a; the local Quran, Adkhar and Fortress source records. Numbering corrections made while checking are reflected in the display data.

Both Al-Lu’lu’ wal-Marjān volumes now use the shared MuslimDuas header, navigation, full-width banner, theme/font and footer. The book's chapter navigation and local search remain available beneath the banner. Original scanned pages, page links, zoom, Fit, book search, reading progress and bookmarks are retained. The mobile chapter drawer remains available through Browse chapters. The Prophetic Medicine breadcrumb has equal line heights and aligned text.

Removed “Navigation title · supplied text below” from every dua collection entry. Added direct component sizing rules for collection search/section fields and consistent 44px reader search fields/buttons. Updated stylesheet versions to refresh cached copies.

All 13 root site pages now show a small “Last updated 20 December 2026” at the bottom. This is a fixed revision date, not the visitor's current date.

## Validation

Browser checks passed for all eight category counts, search/filtering, Copy, opening/closing categories, support-message visibility, deep-linked search highlights, both reader volumes, Previous/Next page, zoom/Fit, saved-page access and mobile chapter navigation. Category cards have equal 108px heights. Dua collection controls and book search controls measure 44px with matching row edges. The Prophetic Medicine breadcrumb text has matching positions and heights. Mobile checks at 390px showed no horizontal overflow in the tested reader and Heart views. No browser console errors were observed. JavaScript syntax, HTML asset/date checks and whitespace checks passed.

## Upload

Upload all changed site files together. New files that must be included:
- `heart-duas-data.js`
- `heart-duas.js`
- `heart-duas.css`
- `reader-site.css`
- `sources/heart-duas-supplied.json`

Also upload the changed root HTML files, `duas.js`, `duas-hub.js`, `duas.css`, `dua-collection.js`, `medicine.css`, `library.js`, `catalog.js`, `site-shell.js`, `site-shell.css`, and `search-index.json`. This update note is optional. Leave `.DS_Store` unchecked.

Changes are local. Nothing was committed or pushed; no ZIP was created.
