# Continuous Urdu reading and persistent Quran focus

Urdu Duas now displays the prayers consecutively in one reading panel. The collection header, individual prayer headings and individual card decorations have been removed. Search, topic and collection filters still select the displayed prayers, and clearing the filters restores all 55 in their original order. Font sizing, stable prayer links and matching-word navigation are preserved. Attribution, references and identification of the six additional prayers remain available in the collapsible collection notes below the reading panel.

Quran focus reading is now stored with the existing Quran reading preferences. It is reapplied when rendering a page and restored after reloading or reopening the Quran reader. Only the focus button changes this preference; manually exiting focus is also saved. Existing bookmarks, reading position and translation preferences are preserved.

Validation: JavaScript syntax and whitespace checks passed. Browser checks confirmed Urdu filtering and resetting; no visible prayer headings; all 55 prayers available without filters; working destination highlights on a 390px mobile viewport with no horizontal overflow; Quran Next/Previous navigation retains focus; reloading retains focus; manually exiting remains off after reload. No browser console errors were observed.

Upload these five changed application files together:
- `duas.html`
- `urdu-duas.js`
- `urdu-duas.css`
- `quran.html`
- `quran-reader.js`

This note is optional for hosting. Script and stylesheet versions were updated to refresh cached copies. Changes are local; no commit, push or ZIP was created.
