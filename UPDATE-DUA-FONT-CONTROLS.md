# Dua filters and Arabic font controls

- Urdu Duas now uses one collection containing all 55 prayers. Removed the supplied/additional collection selector and simplified its count. Search, topic filtering, continuous reading and collection reference notes remain available.
- Removed the pictured introductory message from 70 Quranic Duas.
- Added matching Arabic font-size bars to Fortress and 70 Quranic Duas: 20–64px, visible size value and Reset. Each page remembers its own size. The default is 36px on desktop and 32px on mobile. Newly rendered/filter-matched entries inherit the current size.
- Existing theme, local reading font and source text are preserved.

Upload these six changed/new application files together:
1. `duas.html`
2. `duas.js`
3. `urdu-duas.js`
4. `fortress.html`
5. `reading-size-controls.js` (new)
6. `reading-size-controls.css` (new)

Browser checks passed for changing, saving and resetting each font size; Fortress chapter filtering; loading more Quranic Duas; Urdu topic filtering and clearing; all 55 Urdu prayers without filters; removal of the pictured message; and 390px mobile layout without horizontal overflow. JavaScript syntax and whitespace checks passed. No browser console errors were observed.

Local changes only; no commit, push or ZIP was created.
