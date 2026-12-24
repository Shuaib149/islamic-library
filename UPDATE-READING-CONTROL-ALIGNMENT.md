# Reading control and header alignment

- Main navigation now compacts on downward scrolling and reveals upward. It handles document and nested reader scrolling. Header transitions and programmatic page navigation are guarded against scroll-anchor feedback.
- Stories passed both header directions on desktop and phone layouts.
- Search sits above the two-column book reader. Chapters & contents and the reading toolbar share the same sticky offset. Desktop Next/Previous aligns that reader row; mobile navigation continues to target the reading page. Full screen stays in the isolated page stage.
- Mobile visual control order is Previous, Save, Full screen/Exit, Next. In reading-only mode the translucent arrows sit at the two screen edges, with Save and Exit in the middle.

Regression: all seven books passed desktop Next and Previous alignment; portrait 390×844 and landscape 844×390 control positioning, full-screen isolation and exit, page advancement, reserved toolbar space, label clipping checks and landscape Fit width. Stories header passed at 1440px and 390px, and Duas at 390px. Native macOS WebKit verified fallback entry and exit, zero horizontal overflow and the exact boundary between content and controls. These are browser/emulation checks, not a physical iPhone test.

The local preview server used a larger request queue for the final full run to avoid asset-loading failures during rapid navigation. JavaScript syntax and git diff --check passed.
