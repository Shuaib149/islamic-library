# Shared alignment and Quran spacing

Search fields, topic selectors and adjacent action buttons now share a 44px height and align along the bottom of their rows. This corrects the Urdu topic selector's 50px minimum height and the smaller Adkhar reset button. Shared rules cover Duas, Fortress, Adkhar, the library search, individual dua collections, Quran controls and book search. Labels and forms use consistent spacing; small screens stack Duas/Fortress controls with equal gaps. The original book reader keeps its matching compact 36px toolbar controls.

The Quran welcome box now has 24px vertical / 28px horizontal padding on desktop and 20px on mobile. Removed the note and ornaments beneath the verses. The supplied 15-line reference link is now a small 12px note at the end of the Quran content; it still opens the PDF at the matching reference page. Quran source attribution remains in the source notes.

Validation: browser measurements confirmed equal control heights and row alignment. All 13 root pages, including the Urdu, Arabic and Quranic Duas views, were checked at a 390px mobile width without horizontal overflow. Quran page navigation still updates the reference PDF link. No browser console errors were observed; syntax and whitespace checks passed.

Upload all changed root HTML files plus `form-controls.css`, `quran-reader.css`, and `quran-reader.js`. HTML references use refreshed asset versions. Exclude the unrelated `.DS_Store` change. This note is optional for hosting.

Changes are local. Nothing was committed or pushed; no ZIP was created.
