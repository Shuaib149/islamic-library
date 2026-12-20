# Newer site update available

For the latest Duas collections and appearance update, follow [UPDATE-DUAS-THEME.md](./UPDATE-DUAS-THEME.md).

# Latest site update · Daily Adhkar and reading controls

Upload these changed files into the existing Synology site folder:

- arabic-preview.js (new)
- arabic-preview.css (new)
- go-top.js
- go-top.css
- sections.css
- dhikr.html
- dhikr.js
- morning-evening.html
- morning-evening.js
- morning-evening.css
- duas.html
- duas.js
- duas.css
- books.html
- fortress.html
- quran.html
- prophetic-medicine.html
- reader.html
- index.html
- catalog.js
- library.js
- morning-evening-review.html

Keep all existing fonts, data, source files and other assets. Refresh after upload. No ZIP created.

Back and Top now use a shared compact navigation dock with labelled icons. Back uses local browser history where available and a section fallback for direct visits. Existing inline back links use the same visual treatment. Top scrolls upward and respects reduced-motion preferences.

Duas and Fortress banners use the same geometric background as the other sections. Arabic Duas has a saved 20–64px Arabic size slider and Reset (36px desktop / 32px phone); Scheherazade New remains unchanged. This control affects Arabic Duas only.

The diagonal arrow was the copy-entry-link action. It is now labelled Copy link. Back and Skip/Next controls are directly beneath the adhkar counter, before transliteration and translation.

All 34 main-page cards and all custom-plan choices include Arabic previews. Hover opens the preview on desktop; Preview Arabic can be expanded or collapsed by tap or keyboard. The displayed Arabic is the existing supplied reading text. The interface now says Daily Adhkar throughout; existing URLs and storage keys are preserved.

---

Earlier update records follow. The upload list above is for the latest changes.

# Daily Adhkar update · unified collection

Upload these changed files into the existing Synology site folder, retaining their names:

- dhikr.html
- dhikr.css
- dhikr.js
- morning-evening.html
- morning-evening.css
- morning-evening.js
- morning-evening-data.js
- morning-evening-review.html
- adhkar-progress.js (new; required for counters)
- index.html
- catalog.js
- library.js

Keep the existing shared styles, scripts, fonts and other assets. No ZIP is needed. Refresh the browser after uploading.

## Collection

The main Daily Adhkar page is now a searchable directory with occasion filters and four session entry points. The existing 30 entries and four distinct entries from the old page make 34 canonical entries. The old 18-entry list is no longer rendered or duplicated in homepage search. Its original data and source files remain available for provenance. Old dhikr-01 through dhikr-18 links redirect to the corresponding canonical entries, including Surah al-Ikhlas within the Three Quls. Morning/evening wording variants remain separate where appropriate.

The four additions are Praise beloved to Allah, Steadfastness of the heart, Forgiveness for believers, and Praise before sunrise and sunset. The last retains the three supplied phrases, each with a separate 100-count stage; it does not add the fourth clause from the longer report.

## Placement

- Entry 27, Refuge in Allah’s Perfect Words: Evening only for the threefold practice (al-Tirmidhi 3604b).
- Entry 28, Glorifying Allah Without Limit: Morning only (Muslim 2726a).
- Entries 11–12: Daily totals; included in both morning/evening Hard selections with a shared count.
- Entries 4 and 29: General remembrance, with no claimed prescribed morning/evening placement.
- New entries 31–33: General remembrance. Entry 34: before sunrise and separately before sunset.

Easy retains the original eight entry IDs, but occasion filters now exclude general entry 4 from timed sessions: seven entries apply in Morning or Evening. Medium retains its original 16 IDs; 13 apply in Morning and 12 in Evening. Hard includes all 34; 22 apply in Morning, 21 in Evening, two in Daily totals, and five in General remembrance. All entries shows 34. Generic “one reading” counters are optional trackers, not a religious prescription.

## Counters and migration

Daily totals (11–12) and optional general-remembrance daily trackers share a single total per calendar date on this browser. Morning and evening counts remain independent where the report explicitly prescribes both (for example 10 and 34). In All entries, entries applicable to both occasions show their morning counter with an explanatory label; choose Evening for its separate counter.

Old progress is migrated locally. For shared daily totals, the highest old Morning, Evening or All count is retained rather than summed because overlap cannot be determined. Original storage records are not deleted. Evening-only and morning-only entries take progress from the appropriate old session. A new date starts a new ledger. The site does not synchronize between devices.

Reset clears the selected plan’s active counts. Resetting a shared daily total affects it in both sessions; unrelated timed counters remain unchanged. Other open tabs refresh their displayed progress when saved counts change. Automatic next-entry progression and the completion message remain active. Transliteration and translation stay collapsed initially and on each new entry.

Theme, Scheherazade New font, supplied Arabic and English meanings are preserved. References and disputed-grade labels are retained. The linked review page documents the earlier corrections and the new placement decisions.

## Progress summaries, topics and Arabic size

The main page shows three progress cards: Morning and Evening use the last saved plan for that occasion (Easy by default); Shared daily totals covers the two prescribed daily-count entries. Continue opens the saved entry, or the first unfinished entry when no position exists. Progress bars include partial repetitions. Shared totals are displayed once in their own card and also contribute to session progress. Summaries refresh on return, browser visibility changes and storage updates. General-remembrance optional trackers are outside the two-entry shared daily summary.

Major editorial topic buttons—Protection, Praise & gratitude, Repentance & forgiveness, Faith & reliance, Well-being & guidance, and Blessings on the Prophet—combine with search and occasion filters. Reset clears all three filters. Religious wording is unchanged.

The guided reader now has an Arabic font-size slider (20–64 px) above the Arabic, with a saved browser preference and a Reset button. Reset restores 36 px on desktop or 32 px on phones. The repetition counter sits immediately after Arabic and before the collapsed transliteration/translation panels. The font family is unchanged.

For this update upload dhikr.html, dhikr.css, dhikr.js, morning-evening.html, morning-evening.css, morning-evening.js, morning-evening-data.js and index.html. Keep the existing adhkar-progress.js from the preceding update; it remains required. No ZIP created.

## Latest update: Custom plans, matching banners and Fortress label

Custom plans can be saved separately for Morning and Evening. Open the guided reader, choose Custom or expand “Customize morning & evening plans,” choose the occasion, tick entries and select “Save & use this plan.” Search titles/topics, select all, or clear the draft selection. Only entries eligible for that occasion are offered; daily-count entries remain shared. At least one entry is required to save. “Remove saved plan” removes only that occasion’s selection and never its repetition counts. Selections persist across dates on this browser. Custom progress and Continue links appear on the Daily Adhkar main page when Custom was the last used plan.

Daily Adhkar and Quran now use the same section-banner structure, geometry, emerald and gold as Books, Duas and Fortress. “Fortress” is the shorter navigation/homepage label; the full book title remains on its page. The Arabic font is unchanged.

For this update upload these files (this list supersedes earlier lists for the latest changes):

- adhkar-plans.js (new and required)
- morning-evening.html
- morning-evening.js
- morning-evening.css
- dhikr.html
- dhikr.js
- dhikr.css
- quran.html
- sections.css
- index.html
- catalog.js
- books.html
- duas.html
- fortress.html
- prophetic-medicine.html
- morning-evening-review.html

Keep all other existing assets, including adhkar-progress.js. Refresh after upload. No ZIP created.

## Latest update: separate Custom Adhkar and automatic reset

The three main progress cards are now Morning Adhkar, Evening Adhkar and Custom Adhkar. The third replaces Shared daily totals. The separate Custom Adhkar saved selection can include any of the 34 entries and uses its own counters, including independent personal counters for entries that have a shared daily count in Morning/Evening. This does not change the religious reference or its stated time/count. Morning and Evening retain their own Custom option, with 22 and 21 eligible entries respectively. The selection label explains that these are occasion-specific subsets of the full library. Existing saved Morning/Evening selections are retained.

At 100% completion, the selected session counters reset automatically. The completion message remains visible, and Start again opens the first selected entry at zero. Saved selections are preserved. A completed-round count remains visible on the main page for today. Skipped/partially completed sessions do not reset. Completion/reset is checked against saved counts to avoid counting the same completion twice.

A Morning/Evening session resets only its selected counters. If those include a shared daily count, that count resets in both sessions. Standalone Custom Adhkar resets only its independent counters and leaves Morning/Evening counts unchanged.

Upload the following files for this update:

- dhikr.html
- dhikr.js
- morning-evening.html
- morning-evening.js
- adhkar-plans.js
- adhkar-progress.js

All other existing files remain required. Refresh the browser after uploading. Theme, Arabic font and source text are preserved. No ZIP created.

## Latest update: all 34 entries in every Custom plan

Morning, Evening and separate Custom Adhkar now each offer the full 34-entry library. This supersedes the earlier 22/21 Custom-plan limitation. Existing selections are retained. Easy, Medium and Hard still use referenced occasion filters; Custom uses exactly the saved selection without filtering it down again. Progress summaries, resume links and completion/reset use that full selection.

The editor and reader label each entry’s reference occasion. Choosing an entry for a personal plan does not change its religious attribution or stated timing. Non-daily counters belong to the Morning or Evening session in which the user reads them, even if the reference describes the other occasion. Shared daily counters remain shared; the separate Custom Adhkar counters remain independent.

Upload adhkar-plans.js, adhkar-progress.js, morning-evening.js, morning-evening.html, dhikr.js and dhikr.html. Refresh after upload. Theme, font and source text are unchanged. No ZIP created.
