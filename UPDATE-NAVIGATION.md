# Page navigation fix

Upload/replace the following files from this folder into your existing Synology `web/muslim_duas` folder:

- `index.html`, `books.html`, `duas.html`, `fortress.html`, `dhikr.html`, `quran.html`, `reader.html`.
- `catalog.js`, `library.js`, `books.js`, `app.js`.

Upload the HTML and JavaScript files together. Navigation-related scripts now use cache version 14, preventing older cached scripts from restoring the old links. After upload, refresh the page; on desktop use a hard refresh if an old page remains visible. No ZIP was created.

All top-level section links now explicitly point to their own relative HTML files, including `./dhikr.html`. Home links return to `./index.html`; book collection links open `./books.html`. Generated book, saved-page and search-result links include their destination HTML file and preserve their entry/page fragments. Duas category links include `./duas.html` while preserving the chosen category. Skip-to-content links and internal reader controls keep their intended within-page behavior.

Older homepage section URLs such as `index.html#dhikr` automatically redirect to the corresponding HTML page. Books-only search now uses `index.html?section=books#collection`, keeping search scope separate from page navigation.

Validation: 78 local anchor destinations were checked across all root pages and the correction review, with existing file destinations and no fragment-only page-navigation links remaining. Script syntax checks passed. Browser checks confirmed homepage → Daily Dhikr → Duas → Books, generated reader destinations, the books-only search URL, and automatic redirection of the legacy Daily Dhikr URL.

Theme, structure, fonts, religious content and stored bookmarks are unchanged.
