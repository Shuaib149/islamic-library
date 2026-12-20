# Sticky menu, live search and collection buttons

Upload these new/updated files into your existing Synology website folder:

- search-index.json (new — required for live results)
- site-shell.js
- site-shell.css
- library.js
- All eleven HTML files in the website folder: index.html, books.html, duas.html, dua-collection.html, fortress.html, dhikr.html, morning-evening.html, morning-evening-review.html, quran.html, prophetic-medicine.html, reader.html.

Refresh the browser after uploading.

The menu stays at the top on desktop and mobile. Its search popup shows results as you type without leaving the page, with collection shortcuts, section filters, excerpts and direct passage links. Verse references such as 2:255 work. Escape closes the popup; Ctrl/Cmd+K opens it. Full result pages remain available.

The search index is stored on your NAS and fetched only when you first type a query. There are no external search services. It contains the existing library text and must be regenerated when library content changes.

Homepage section actions now consistently use “Explore Duas,” “Explore Fortress,” “Explore Adkhar” and “Explore Quran.” They sit below the source notes with clear spacing. Book actions retain their reading labels.

Theme, Arabic font, source texts, saved plans and bookmarks are unchanged. No ZIP created.
