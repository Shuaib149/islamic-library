# Quran translation selector

The Quran reader now offers eight individually credited translations in a searchable, multiple-choice dropdown. Readers can display several translations beneath each ayah, clear all translations for Arabic-only reading, and keep transliteration separately enabled.

## Available translations

| Language | Translation |
| --- | --- |
| English | Pickthall (existing) |
| English | Talal Itani |
| English | Saheeh International |
| Urdu | Jalandhry (existing) |
| Hindi | Muhammad Farooq Khan and Muhammad Ahmed |
| Norwegian | Einar Berg |
| Swedish | Knut Bernström |
| Tamil | ஜான் டிரஸ்ட் — Jan Turst Foundation, as credited in the supplied file |

Both supplied Hindi files were identical, so there is one Hindi option. All six imported texts retain their supplied wording and source footers. Each has 6,236 verses, checked against every original surah/ayah reference; SHA-256 source checksums are recorded in the generated catalogue.

## Reader compatibility

- Translation choices are saved in the existing Quran reading settings. Previous English/Urdu selections migrate to the corresponding choices.
- Arabic, existing translation text, transliteration, 610 reference page groups, verse/page links and bookmark identifiers are unchanged.
- English/Urdu reading preferences still work. Other languages remain independent of those visibility preferences.
- New translation files load when selected; Quran search loads the available translations when searching. Search results identify and reveal the matched translation.
- Library-wide search includes translator/language entries linking to the selected translation. Full translation text remains in the Quran search to avoid enlarging the global search download.
- Downloading a Quran favourite includes the currently selected translation files. To add another translation for offline use, select it while connected and download the favourite again. Unselected translations may require a connection.
- Page metadata and source notes describe the additional languages.

## Adding future translations

1. Place an unchanged UTF-8 `surah|ayah|text` source in `quran/translations/source/`, retaining any source notices.
2. Add its metadata to `quran/translations/manifest.json`, using a unique ID, language code/name, native name, translator, display name, direction and relative source filename. Use the existing entries as examples.
3. Run `node scripts/build-site.cjs`. The translation builder rejects duplicate IDs, missing/empty verses and any reference order mismatch.
4. Review the credited text, search, mobile/desktop layout and offline download before publishing. The selector and search discover registry entries automatically.

## Verification

Browser checks covered 320px and 390px mobile portrait, 844px landscape and 1440px desktop widths in light/dark themes, eight displayed translations, dropdown bounds and touch target sizes, Escape/focus behavior, saved selections, old bookmarks, language visibility preferences, Tamil search, full screen and direct translation links. An offline test cleared the browser HTTP cache, disconnected the network, and reopened a downloaded ayah with English and Tamil translations. These are browser-emulation checks, not physical-device certification.

No changes have been pushed.
