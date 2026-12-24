# Unified book readers and navigation

All seven books now use publication.html and its shared chapter sidebar, search, Previous / Page / Go / Next / Bookmark / View / Full screen toolbar. Duplicate Fit page and Search book toolbar buttons are hidden because the view selector and search form already provide those functions.

The original Al-Lu’lu’ volume and medicine page routes redirect to the shared reader while preserving the page number. Existing Al-Lu’lu’ and medicine bookmark storage is reused, and legacy Saved pages/backup and medicine topic browsing routes remain available.

Original page images and extracted search text were reused; no book content was rewritten. New index files describe the 501/509 volume pages and 653 medicine pages and their existing chapter navigation.

The shared site header shrinks on upward scrolling and reveals on downward scrolling, including scrollable reader panes. Mobile landscape defaults to Fit width, both in the standard reader and reading-only full screen; long pages scroll vertically. Desktop keeps Fit page as its default.

Browser checks passed: identical toolbar labels across all seven books, Next page advancement, legacy volume URL compatibility, landscape image width matching the reading viewport, vertical landscape scrolling and both header scroll directions. All original image paths and chapter destinations exist; JavaScript syntax and git diff --check passed.
