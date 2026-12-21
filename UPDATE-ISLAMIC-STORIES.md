# Islamic Stories

Added `stories.html`, available from Islamic Stories in the header menus and footers on all 14 root pages. The homepage now includes a matching Stories card and six library destinations. Islamic Stories is also a separate group/filter in live search and full library search. Story links preserve destination highlights and match navigation.

The page contains all three supplied stories, each with Story Narration, Moral of the Story, Lessons to Remember, narrator and linked hadith references:

- The Three Men and the Test of Gratitude — Bukhari 3464; Muslim 2964.
- The Man and the Thirsty Dog — Bukhari 2363; Muslim 2244.
- The Prophet ﷺ and the Sick Young Boy — Bukhari 1356.

The stories are clearly identified as retellings; morals and lessons are reflections rather than verbatim hadith text. The supplied content is archived in `sources/islamic-stories-supplied.json`. In the first story, “pregnant sheep” was simplified to “a sheep” because the Arabic report describes a sheep that had given birth. The reference note also acknowledges the narrator's uncertainty about which of the first two men requested camels or cattle. The original supplied wording is retained in the archive.

Reference checks:
- https://sunnah.com/bukhari:3464
- https://sunnah.com/muslim:2964
- https://sunnah.com/bukhari:2363
- https://sunnah.com/muslim:2244
- https://sunnah.com/bukhari:1356

The existing theme, local fonts, sticky header, footer and back/top controls are retained. The story content is static HTML and remains readable without JavaScript. All changed pages show the fixed revision date 21 December 2026.

Validation: three complete stories, 19 supplied lessons and five hadith links confirmed; all 14 header/footer menus include Stories; the local search index now has 8,558 records including all three stories. Browser checks passed for story navigation, equal-height desktop story cards, live search grouping/filtering, matching-word links, full library search and 390px mobile layouts. No horizontal overflow or browser console errors were observed. JavaScript syntax, local asset links and whitespace checks passed.

Upload all changed application files together. New files:
- `stories.html`
- `stories.css`
- `stories-data.js`
- `sources/islamic-stories-supplied.json`

Also upload the changed root HTML files, `landing.css`, `catalog.js`, `library.js`, `site-shell.js` and `search-index.json`. This update note is optional. Leave `.DS_Store` unchecked.

Local changes only; no commit, push or ZIP was created.
