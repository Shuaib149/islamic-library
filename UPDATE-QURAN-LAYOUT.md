# Quran spacing and mobile reading dock

- Translation/transliteration mode now gives every ayah card horizontal padding: 20px on desktop and about 14px on narrow screens, plus a 12px gap between cards. Arabic-only flow remains unchanged.
- The Surah/Ayah/page controls use tighter spacing. The translation dropdown no longer inherits the large disclosure panels' outer padding, border and margins. Touch targets stay at least 44px.
- Quran Reading preferences and Search the Quran panels now share the same 16px label font, marker placement, padding and alignment.
- The mobile dock uses native fixed bottom positioning, without subtracting the visual viewport a second time. The full-screen stage uses the same fixed screen edges and ends above the dock.
- The dock's ResizeObserver now watches its border box. This includes padding changes between normal and full-screen reading, which previously could leave a gap between the stage and the dock even when their content heights were identical.
- Reader viewport tracking still updates available content height and landscape fit-width behavior. The page viewport includes `viewport-fit=cover`; safe-area padding stays in the dock.
- Full-screen Quran pages have enough inset to keep text/cards clear of their decorative border.
- Existing verse/page URLs, translation selection, bookmarks, fonts and source wording are preserved. Shared asset versions and the app shell cache are updated.

## Checks

Quran checks cover Arabic-only, transliteration-only, English, Urdu, combined English/Urdu/transliteration, and all eight translations at 320px, 390px, 844px landscape and 1440px desktop widths in both themes. They verify text/card insets, card gaps, matching disclosure labels, compact dropdown spacing, no document overflow, full-screen stage/dock alignment and next-page scroll reset. A simulated discrepancy between layout and visual viewport heights checks that the dock stays at the bottom instead of moving upward.

Additional checks cover all eight book readers in mobile portrait/landscape, normal/full-screen modes, translation dropdown keyboard behavior, and offline Quran/dua reading. Browser emulation does not substitute for a physical iPhone Safari check.

Run `node scripts/build-site.cjs` to rebuild. No changes have been pushed.
