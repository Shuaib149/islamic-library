# Approved green and gold Quran frame

Option A from the second border preview is now applied to the Quran reader: fine green/gold side lines, an ivory reading surface in light mode, a dark green reading surface in dark mode, and a gold divider above a geometric green band. The frame, inner rules, bottom band corners and Surah heading labels have rounded edges.

The green patterned portion is slimmer than the sample: 44px rather than 72px on desktop, and 30px rather than 44px on phone portrait and touch landscape screens. The gold portion remains 30px on desktop and 19px on mobile. Text has separate padding above the entire decorative footer; existing verse-card insets and gaps remain intact.

- `quran-border.css` holds the frame styling and responsive height variables.
- `quran-green-band.svg` is the original local pattern from the approved preview, without external assets or requests.
- The stylesheet is loaded only by `quran.html`. Full-screen reading keeps the same footer clearance and safe screen dock positioning.
- Print mode omits the decorative bottom band and uses a light reading surface with dark text.
- Quran text, translations, font files, reader logic, verse/page URLs and bookmark identifiers are unchanged.
- Shared asset versions and the app-shell cache are refreshed. Downloading a Quran favourite includes the new stylesheet and SVG through the existing dependency discovery.

Checks cover six text-layer combinations, both themes, 320px and 390px mobile portrait, 844px touch landscape and 1440px desktop widths, full-screen stage/dock positioning and page navigation. Footer clearance is measured beneath the final verse and its actions. Offline verification clears the browser HTTP cache, disconnects the network, and reopens the downloaded Quran reading with the border asset available.

These are browser-emulation checks. Nothing has been pushed.
