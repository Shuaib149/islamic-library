# Fortress occasion categories

Implemented the approved 16 categories in `fortress-data.js`. All 268 existing readings retain their IDs, numbers, chapter numbers, text, source references and original order. No bookmark storage or direct-link formats changed.

| ID | Category | Primary chapters |
| --- | --- | --- |
| daily | Morning & evening remembrance | 27 |
| sleep | Sleep & waking | 1, 28–31 |
| clothing | Clothing & dressing | 2–5 |
| home | Home & family | 10–11, 47–48, 79–81 |
| purity | Toilet & purification | 6–9 |
| prayer | Mosque & prayer | 12–25, 32–33 |
| guidance | Guidance & difficulties | 26, 34–35, 41, 43, 46, 82–83 |
| protection | Fear & protection | 36–40, 42, 45, 88, 92, 94, 125–126, 128 |
| health | Illness & healing | 49–51, 124 |
| loss | Loss, funerals & graves | 52–60 |
| food | Food, drink & fasting | 68–76, 127 |
| nature | Weather & nature | 61–67, 110–111 |
| travel | Travel & transport | 95–97, 99–105 |
| etiquette | Greetings & everyday manners | 77–78, 84–87, 89–91, 93, 98, 108–109, 112–114, 132 |
| pilgrimage | Hajj & Umrah | 115–121 |
| praise | Praise, gratitude & forgiveness | 44, 106–107, 122–123, 129–131 |

Cross-listing uses the same reading IDs: chapter 26 also appears under prayer, 42 under prayer, 48 under protection, 53 under guidance, 75 under manners, 85 under forgiveness, and 107 under prayer. Category counts therefore overlap; All duas counts each reading once.

The chapter selector still offers all 132 chapters. Category names are included in the local Fortress search. Selecting a category preserves keyboard focus, announces the result count, and updates the pressed state. Opening an existing direct link outside the current filter restores the target entry.

Four additional SVG icons follow the existing gold line-art theme. Existing equal-height cards and responsive layout rules are retained.

Validation: compared every entry against the pre-change data, verified all chapter assignments and icons, exercised all 16 filters and counts, combined chapter/search filtering, reset and conflicting deep links, and checked a saved bookmark with its note. Browser emulation at 320, 390, 844 and 1440 pixels passed in light and dark themes with equal card heights, loaded icons, contained labels and no horizontal overflow. Site rebuild and JavaScript syntax/whitespace checks passed. No changes were pushed.
