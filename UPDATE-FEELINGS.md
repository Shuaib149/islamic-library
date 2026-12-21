# Duas for Every Feeling

The collection formerly called Duas for the Heart is now Duas for Every Feeling throughout the website, collection menus and search. Existing #heart bookmarks and original prayer IDs continue to work.

## Collection

- All 50 supplied feelings and their 82 distinct prayers are included.
- Added 12 feelings drawn from the existing Hisnul Muslim content: Grieving, Disappointed, Unwell, In pain, Startled, Troubled by nightmares, Intrusive thoughts, Afraid of harm, Burdened by debt, Facing difficulty, Afraid of envy, and Thankful for good news.
- Five additional supplications from the existing Fortress collection bring the total to 87 distinct prayers across 62 feelings.
- Eight major filters organize the feelings: Low & heavy; Anxious & afraid; Angry & restless; Desire & attachment; Lost & unsure; Guilt & regret; Low motivation; Grateful & at peace.
- The Everything filter, search, dynamic feeling/prayer counts, clear filters and smaller cards share the existing theme and fonts. Desktop cards are 78px tall, down from 108px; mobile cards are 84px tall.

## Arabic and source handling

Added missing vowel marks to the unvocalized supplied prayers and completed isolated unmarked words. Corrected the supplied Arabic about cleansing the heart to match its intended English meaning (“what does not please You”). Corrected the final transliteration and meaning of the refuge prayer in Sunan Abi Dawud 1551: its final word concerns sexual desires, not “myself”.

Original pasted text is preserved in sources/feelings-supplied.txt. The vowel/spelling and meaning review is in sources/feelings-text-review.json. Quran excerpts, related wording, Hisnul Muslim entries, disputed reports, personal prayers and unverified attribution are distinguished rather than assigning unsupported authenticity claims. Each Fortress-derived prayer links to its original entry and context. Feeling labels do not prescribe a special occasion, count or promised result. The existing support message for the Suicidal category is retained.

Selected checked sources:
- https://sunnah.com/abudawud:1551
- https://sunnah.com/ibnmajah:3846
- https://sunnah.com/muslim:2739
- https://sunnah.com/tirmidhi:3235
- https://sunnah.com/tirmidhi:2140
- https://sunnah.com/muslim:2725a
- https://sunnah.com/tirmidhi:3483
- https://sunnah.com/bukhari:6398
- https://sunnah.com/muslim:2655
- https://sunnah.com/adab/31/78

## Validation and upload

Checked all 62 feeling selections, eight filters, search and aliases, counts, no-result state, old/new deep links, translations/source rendering, copy and close using the actual UI code in an isolated DOM harness. Verified data completeness, Arabic vowel-mark coverage, local Fortress references, unique page IDs and regenerated search records. Browser visual verification was unavailable because the browser helper could not start.

Commit and push all changed website files, including heart-duas-data.js, heart-duas.js, heart-duas.css, duas.html, duas-hub.js, index.html, catalog.js, site-shell.js, search-index.json, the source/review files and changed HTML cache references. Changes are local; no deployment or ZIP was created.
