# Timur — design proposal

This folder is a **proposal**, not the implementation. Nothing in `frontend/` or `backend/` has been changed.

## Viewing the design

Open the files directly (no server needed):

```bash
open ~/Desktop/timur/design/proposal.html
open "file:///Users/desidero/Desktop/timur/design/mockup.html#analysis"
```

The preview is interactive: the rail moves between the pages, and Settings → Appearance changes the accent, board palette and theme live.

While the working app is running (`./start.sh` from the project folder), the design is also served at **http://127.0.0.1:8000/design/** by the same server. That route is optional and does not change what `./start.sh` opens: it still opens the working app at **http://127.0.0.1:8000/**. The preview has an “open the working app” badge.

## Open first

- **`proposal.html`** — a scrollable visual walk-through of the whole design, with every screen and a short rationale. Open it in a browser.
- **`DESIGN.md`** — the full specification: concept, colour tokens, typography, layout, every page, components, motion, accessibility, responsive behaviour, implementation plan and scope.
- **`mockup.html`** — the static, interactive mockup. Append a screen id to the URL:
  - `mockup.html#analysis`
  - `mockup.html#review`
  - `mockup.html#library`
  - `mockup.html#notes`
  - `mockup.html#endgames`
  - `mockup.html#practice`
  - `mockup.html#prep`
  - `mockup.html#settings`
  - `mockup.html#mobile`
  - `mockup.html#system`
  - Light theme: add `?theme=light` before the hash, e.g. `mockup.html?theme=light#notes`.
  - Accent: add `?accent=ember`, `?accent=amethyst` or `?accent=cobalt` (default `brass`).
  - Board: add `?board=slate`, `?board=moss` or `?board=rosewood` (default `walnut`).

## Folder map

```
design/
├── proposal.html          scrollable presentation (open this)
├── DESIGN.md              full design specification
├── mockup.html            pixel mockups, one screen per hash
├── mockup.css             mockup styles and design tokens
├── mockup.js              static chess-board renderer
├── assets/                logo, local fonts, piece images
└── screenshots/           rendered screens at 1440×900 and 390×844
```

## Screens

| File | Screen |
|---|---|
| `screenshots/analysis-dark.png` | Analysis board, dark |
| `screenshots/analysis-light.png` | Analysis board, light |
| `screenshots/library-dark.png` | Library |
| `screenshots/review-dark.png` | Completed game review |
| `screenshots/endgames-dark.png` | Endgame syllabus |
| `screenshots/practice-dark.png` | Practice setup |
| `screenshots/notes-dark.png` | Notes, dark |
| `screenshots/notes-light.png` | Notes, light |
| `screenshots/prep-dark.png` | Tournament prep |
| `screenshots/settings-dark.png` | Settings with Appearance options |
| `screenshots/settings-light.png` | Settings, light |
| `screenshots/settings-ember.png` | Settings with the Ember accent |
| `screenshots/accent-options.png` | Brass / Ember / Amethyst / Cobalt comparison |
| `screenshots/analysis-ember.png` | Analysis board, Ember |
| `screenshots/analysis-amethyst.png` | Analysis board, Amethyst |
| `screenshots/analysis-cobalt.png` | Analysis board, Cobalt |
| `screenshots/analysis-slate.png` | Analysis board, Slate board palette |
| `screenshots/mobile-dark.png` | Mobile analysis |
| `screenshots/system-dark.png` | Visual system sheet |
| `screenshots/before-after-analysis.png` | Current vs proposed |

The sample games, players, tournaments and notes are invented. The endgame positions are the real FENs from `backend/app/data/endgames/lessons.json`; the lesson names, counts, engine model and settings mirror the real product.

## Rebuilding the screenshots

The mockups are static HTML. With Playwright available:

```bash
cd design
python3 - <<'PY'
from playwright.sync_api import sync_playwright
import pathlib
base = "file://" + str(pathlib.Path("mockup.html").resolve())
screens = [("analysis", 1440, 900, ""), ("analysis", 1440, 900, "?theme=light")]
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, w, h, q in screens:
        pg = b.new_context(viewport={"width": w, "height": h}).new_page()
        pg.goto(base + q + "#" + name, wait_until="load")
        pg.wait_for_timeout(800)
        pg.screenshot(path=f"screenshots/{name}.png")
    b.close()
PY
```

## Next step

Approve the direction, or ask for a different palette (keeping the current cool navy), a different scope, or changes to specific screens. Implementation starts only after approval.
