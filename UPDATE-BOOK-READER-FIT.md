# Book reader fit and Safari-oriented reading mode

All seven books now expose a menu immediately above the reading page, with Fit page, Full screen and bookmarking alongside their existing controls. The Prophetic Medicine now supports saved-page bookmarks and lists them in Saved Bookmarks.

Desktop readers default to fitting the original page within the available window height. Resizing and scrolling recalculate available space. Selecting zoom restores scrollable enlarged reading.

Mobile controls track visualViewport height/offset changes, with dynamic viewport fallback. This addresses browser controls and keyboard changes while keeping an explicit exit in the bottom bar. Safari without native element fullscreen uses the distraction-free layout.

Checks: all seven books at 1440×900 and 1100×650, original-page fit, shared menu, mobile fallback and medicine bookmarks. Native macOS WebKit at 390×844 verified fallback entry, exit, no horizontal overflow and the exact boundary between content and the bottom bar. Physical iPhone Safari remains unverified.
