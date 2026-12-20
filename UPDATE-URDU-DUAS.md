# Urdu Duas update

The local site now contains 55 Urdu prayers under Duas → Urdu Duas: all 49 supplied prayers, corrected and expanded where needed, plus six clearly labelled editorial additions. Original order and individual entries are preserved. Eight topics, Urdu search, collection filters and a saved font-size slider are included.

The existing emerald/gold theme, light/dark/system appearance and Scheherazade New reading font are retained. The collection is integrated with the Duas hub search, full library search and grouped live search. Search results open the exact prayer and support destination highlights and Previous/Next match navigation.

## Religious attribution and wording

Most entries are general supplications in personal words, not transmitted Quranic or hadith wording. No special recitation counts or rewards are assigned. Entry 4 adapts the meaning of Jami at-Tirmidhi 3513 into the plural and explicitly says it is not a literal translation. Entry 15 gives the Urdu meaning of the four requests for refuge in Sahih Muslim 588a. Both include source links and explanatory notes.

Meaning-sensitive edits are documented in `reviews/urdu-duas-review.md`, with all 49 before-and-after versions. This includes the unclear wording about Allah's power, faith versus safety, children's religious education, mutual love, parents' age, forgiveness pronouns, and prayer for protection from oppression and for just leadership. The original prayers remain in `sources/urdu-duas-supplied.txt` (list whitespace normalized).

Six additional personal prayers address lawful provision, healing and caregiving, marriage, sincerity in worship, travel, and fulfilling or restoring others' rights. They are explicitly labelled as additional composed supplications.

References:
- https://sunnah.com/tirmidhi:3513
- https://sunnah.com/muslim:588a

## Files to upload

Upload all changed/new website files shown in GitHub Desktop, excluding the unrelated `.DS_Store` change. Include:

- All root HTML pages (shared search/font script cache versions updated).
- `urdu-duas-data.js`, `urdu-duas.js`, `urdu-duas.css`.
- `duas.js`, `duas-hub.js`, `catalog.js`, `library.js`.
- `site-shell.js`, `search-index.json`, `arabic-font.js`.
- `sources/urdu-duas-supplied.txt`, `reviews/urdu-duas-review.md`, and this update note.

The font helper now safely ignores detached text nodes during dynamic search/highlight updates, fixing the error observed while testing.

## Validation

- JavaScript syntax checks passed for all changed scripts.
- Verified 49 supplied + 6 additional entries, 55 unique IDs, eight topics and two reference-linked entries.
- Confirmed all 55 destinations are in the regenerated 8,523-passage global search index.
- Browser checks passed for Urdu text search, topic/collection filters, font sizing, live search, library search, collection search, direct entry navigation and matching-word controls.
- Mobile viewport 390 × 844: no horizontal overflow; RTL text uses the existing local Scheherazade New font.
- No new console errors after the font-helper fix.

Changes are local. Nothing was committed, pushed or published. No ZIP was created.
