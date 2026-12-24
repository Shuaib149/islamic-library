# Reading-only full screen

Replaced the header-hiding layout with an isolated reading surface. The original live reading element is temporarily placed in a viewport-sized stage and restored to its exact position on exit. Existing reader events, text, page images, bookmarks and adhkar counters remain intact.

The full-screen stage includes only the original book page, Quran page or chosen adhkar session. All site navigation, chapters, search, settings and unrelated content are hidden. Compact translucent Previous/Next/Bookmark/Exit icons sit in a separate bottom strip that does not cover the reading content. Left/right horizontal swipes change pages; vertical scrolling and pinch zoom remain available.

Page changes reset the reading surface to the top without scrolling back to the chapter menu. Normal publication navigation also targets the page image, allowing for the sticky site header. Quran’s separate Focus control is hidden and the legacy focus setting cleared during render; Full screen is the single visible reading-mode action.

Verified in mobile browser emulation: all four publications in portrait 390×844 and landscape 844×390; menus fully hidden; Next advances at top; horizontal swipe advances; exit restores the page element. Quran, the original volume reader, medicine and the morning adhkar session passed isolation and Escape checks. Landscape screenshot inspected. Browser chrome outside the website remains controlled by Safari/the visitor’s browser.
