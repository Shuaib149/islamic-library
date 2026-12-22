# Reading and bookmark refinements

- Last-updated footer stays on one line across the public pages.
- Quran action buttons grow with their text and share equal heights on phones.
- Urdu topic filter uses the standard 16px control font, left alignment and chevron spacing.
- Shared name colouring covers English and Arabic names, preserves the source text and diacritics, and handles dynamically loaded content. Light and dark themes use the requested colours.
- The Fatihah notice and resolved Fortress correction notices have been removed. Outstanding source/wording and grading caveats remain.
- Saved Bookmarks opens bookmarks.html, with separate cards for Al-Lu’lu’ wal-Marjān pages, Quran reading pages and ayahs. It reads existing storage without changing it. Backups remain available in the original readers.

Publish the changed HTML/data files along with the four new files: bookmarks.html, saved-bookmarks.js, name-colors.js and site-refinements.css. Existing analytics remains installed once per page.

Validation: real Chrome checks at 320px, 390px and 1440px; populated and empty bookmark lists; exact bookmark destinations; mobile button overflow and matching heights; 16px left-aligned filter; unwrapped footer; Fatihah Arabic preservation; source text preservation and colours in both themes; dynamic name highlighting without nested spans. Existing 62-feeling/filter/search/copy checks passed. Data comparison confirmed only completed notice fields changed. git diff --check passed.
