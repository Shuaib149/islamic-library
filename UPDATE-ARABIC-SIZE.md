# Consistent Arabic reading size

Arabic Duas, 70 Quranic Duas and Daily Dhikr now use the same Arabic text size and line spacing:

- Desktop: 36px (2.25rem), line height 2.05.
- Screens up to 600px: 32px (2rem), line height 2.1.

Existing King Fahd font files and font choices, theme, colors, page structure and content are unchanged. No ZIP was created.

Upload/replace these four files in your existing Synology `web/muslim_duas` folder:

- `duas.html`
- `duas.css`
- `dhikr.html`
- `dhikr.css`

Refresh after upload. The stylesheet links use cache version 16 to load the updated sizes.
