# Mobile reading controls and compact bookshelf

- Four publication readers have a persistent Previous / Next / Save toolbar. Their content scrolls within a viewport ending above the dock, so the controls do not overlay page text. Duplicate top buttons and the floating Back/Top dock are hidden on these mobile readers; page jump, search and zoom remain available.
- Full-screen reading is available on publication books, the original volume reader, Prophetic Medicine, Quran, Adkhar and morning/evening reading sessions. The browser Fullscreen API is requested when available; a distraction-free layout remains usable when it is unsupported or rejected. Exit is always available, including Escape. This preference is not persisted and does not alter bookmarks or reading data.
- The bookshelf uses shared narrow card and cover sizing across every current and future book card, including the original volumes and medicine book.

Browser checks: all four publication toolbar actions and saved state; content viewport ending exactly above the toolbar; full-screen fallback, header hiding and Escape on all six supported routes; seven equal-width/equal-cover-height cards at 320px, 390px and 1440px. Syntax and git diff --check passed. Native full-screen availability depends on the visitor’s browser.

Shared files: mobile-reading.js and mobile-reading.css. Both must be included in the published site.
