# Timur — design proposal

**Direction:** *The Study* — a private chess room after hours: espresso walls, ivory paper, brass fittings. The board is an object on the desk; everything around it is quiet instrumentation.

**Status:** proposal only. Nothing in `frontend/` has been changed.
**Mockups:** `design/mockup.html` · **Screens:** `design/screenshots/`
**View:** open `design/proposal.html` for the full visual walk-through.
**Screens:** [analysis dark](screenshots/analysis-dark.png) · [analysis light](screenshots/analysis-light.png) · [library](screenshots/library-dark.png) · [game review](screenshots/review-dark.png) · [endgames](screenshots/endgames-dark.png) · [practice](screenshots/practice-dark.png) · [notes](screenshots/notes-dark.png) · [notes light](screenshots/notes-light.png) · [tournament prep](screenshots/prep-dark.png) · [settings](screenshots/settings-dark.png) · [settings light](screenshots/settings-light.png) · [mobile](screenshots/mobile-dark.png) · [visual system](screenshots/system-dark.png) · [accent options](screenshots/accent-options.png)

### Contents

[1. The short version](#1-the-short-version) · [2. Critique](#2-critique-of-the-current-build) · [3. Concept](#3-the-concept-the-study) · [4. Foundations](#4-foundations) · [5. Shell](#5-app-shell-and-navigation) · [6. Pages](#6-page-by-page) · [7. Components](#7-component-inventory) · [8. Motion](#8-motion) · [9. Accessibility](#9-accessibility) · [10. Responsive](#10-responsive-behaviour) · [11. Content](#11-content-and-tone) · [12. Implementation](#12-implementation-plan) · [13. Decisions](#13-decisions-i-need-from-you) · [14. Out of scope](#14-what-is-not-included)

---

## 1. The short version

The current interface already has a real idea in it: ink-blue room, bone-coloured text, brass, and a board that is meant to be the hero. The redesign keeps that idea and gives it hierarchy, warmth and resolve.

What changes:

| Today | Proposed |
|---|---|
| Every panel is the same navy surface with a 1px border | A three-level material system: room, recess, paper, with warm shadows and a thin inset highlight |
| 212px rail, seven equal links, no grouping beyond one divider | 236px rail, grouped **Study / Train**, due counts, a real engine card, a command bar at the top of the rail |
| Page title sits inside a scroll area; no app-level context | Every page has a masthead: eyebrow, title, meta line, actions — and the rail holds the context |
| The board floats on the page in a thin frame; no players | The board is a framed object with player strips, an evaluation ribbon, coordinates and a brass hairline |
| Navy shell + slate/cream board fight each other | Espresso shell + ivory/walnut board + brass — one warm family |
| Light theme is white-on-white and loses separation | Parchment ground, paper cards, darker brass, real rules |
| Radius 4/6/8/15 and control heights 26/30/32/34/36/38 | 6/9/14/99 and heights 32/38/40; one rhythm |
| Empty states are a paragraph and a button | An empty state is a designed moment: a reason, a next step, and a way back |
| Small labels and large empty areas | Large numerals for the numbers that matter; dense but breathable rows |
| One fixed brass accent | Four contrast-tested accents (Brass, Ember, Amethyst, Cobalt) and four board palettes, saved with your settings |

These are the things I deliberately keep: **the accent as the attention colour (brass by default)**, **Archivo + Atkinson**, **the scoresheet metaphor**, **the board as the hero**, and a **local-first, calm, non-gamified tone**. This is not a reskin into a generic dashboard.

---

## 2. Critique of the current build

The current app is coherent, but it is flat where it should have depth and loud where it should be quiet.

**Hierarchy.** The page title is 30px and everything under it is 15px on the same `--panel` colour with the same `--rule-soft` border. A card, a toolbar, a modal and the sidebar all sit at the same visual level. The result is that the eye has no route through the page.

**The shell.** A 212px rail holds seven links with one separator. There is no grouping, no due counts, no search, no command, and the engine status reads like debug output ("8 threads, 1 GB hash") rather than a status the player cares about. The page title is repeated inside the content instead of anchoring a top-level surface.

**The board.** It is the hero but it has a 1px hairline frame and no player identity. The evaluation bar is a 20px strip with 11px numbers. The slate/cream board introduces a cool hue inside a cool navy shell, so the board does not feel like an object; it feels like another panel. Coordinates are 10px and nearly disappear.

**Actions.** Save appears in the masthead, the toolbar and the status line. "Review this game" competes with "Save" and "New board". On the review setup page the same "start" action appears as a heading button and a full-width button. The interface asks the player to decide what is primary on every page.

**Type.** The display face is strong, but the scale is compressed: a 30px title over 15px body with no overline system, no reading face, and no typographic treatment for the numbers that carry the product (accuracy, eval, score). Everything is the same colour temperature of grey.

**Light theme.** `#f8f9fb` cards on `#edf0f3` with `#dde3ea` rules is almost no separation. It reads as an unfinished inversion of the dark theme, not as a daylight version of the same room.

**States and details.** Mixed control heights, radii and paddings; tiny radio buttons; no toast system; no skeletons; no designed empty states. The existing empty state is a heading, a sentence and a button on a large field — it works, but it does not sell the product.

**Page-specific opportunities.** The library rows are under-informative (no accuracy rhythm, no visual grouping), endgame cards show a board but not the spaced-repetition story, exercises are functional but lack a sense of session, and notes look like a form rather than a study journal.

---

## 3. The concept: *The Study*

The product is a private room for a tournament player. The visual language should feel like the objects on that desk:

- **The room:** a warm, near-black espresso. Not pure black, never blue-grey.
- **The paper:** ivory for text and reading surfaces; a slightly warmer parchment in light mode.
- **The fittings:** brass by default, used for attention, not decoration: the primary action, the current move, the due count, the progress ring. The fittings can be swapped for Ember, Amethyst or Cobalt; the room and the board stay.
- **The board:** ivory squares and a warm walnut. It is the only object with strong local colour; the interface around it is allowed to recede.
- **The reading layer:** a serif for long-form notes and explanations. It makes the training journal feel written rather than filled in.

### Design principles

1. **The board is the hero.** Chrome never competes with it. The board gets the largest area, the strongest frame and the only warm-wood surface on the page.
2. **Colour earns its place.** The accent — brass by default — is for attention and progress; sage for the engine; amber, clay and blue only for move quality. No colour as decoration.
3. **One material language.** Every surface is room, recess, paper or floating. Every page uses the same rail, masthead, card and control rhythm.
4. **Large numbers, quiet labels.** Accuracy, evaluation, score and due counts are typographic moments. Labels are small, uppercase and muted.
5. **One primary action per surface.** A page has one accent button. Everything else is secondary, ghost or icon.
6. **Calm motion.** Motion explains change; it does not entertain. Everything is removed under reduced motion.
7. **A study, not a game.** No streak flames, no confetti, no mascots. The reward is a clearer picture of your chess.

---

## 4. Foundations

### 4.1 Colour

The palette is a single warm family. Dark is the primary mode; light is the same room in daylight, not an inversion.

#### Dark — "after hours"

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0F0D0B` | The room |
| `--bg2` | `#14110E` | Recessed areas, inputs |
| `--surface` | `#191512` | Panels, cards |
| `--surface2` | `#211C17` | Raised controls, hover |
| `--surface3` | `#2A231C` | Active controls, wells |
| `--line` | `#332B23` | Hairlines, card borders |
| `--line2` | `#45392C` | Strong borders, outlines |
| `--text` | `#F1EADD` | Primary ivory text |
| `--text2` | `#C3B7A5` | Secondary body |
| `--muted` | `#968B7C` | Metadata |
| `--dim` | `#6E6458` | Disabled, extreme quiet |
| `--brass` | `#D2A54E` | Primary, current, progress |
| `--brass-hi` | `#EDCB82` | Hover, highlight |
| `--brass-soft` | `rgba(210,165,78,.13)` | Brass wash |
| `--brass-line` | `rgba(210,165,78,.30)` | Brass hairline |
| `--on-brass` | `#1B1509` | Text on brass |
| `--success` | `#6CB588` | Live, solved, saved |
| `--danger` | `#DB6E5D` | Errors, losses, blunders |
| `--warn` | `#D9A03C` | Due, inaccuracy/mistake |
| `--info` | `#74A9BA` | Neutral information |
| Board light | `#EDE4D1` | Ivory squares |
| Board dark | `#A17A55` | Walnut squares |

#### Light — "daylight"

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#EEE7D8` | Parchment ground |
| `--bg2` | `#F4EEE1` | Recessed areas |
| `--surface` | `#FCF8EF` | Paper cards |
| `--surface2` | `#F6F0E3` | Raised controls |
| `--surface3` | `#ECE3D1` | Wells, active controls |
| `--line` | `#DBCFB9` | Hairlines |
| `--line2` | `#C7B89F` | Strong borders |
| `--text` | `#221C15` | Ink |
| `--text2` | `#4E463A` | Secondary body |
| `--muted` | `#736858` | Metadata |
| `--dim` | `#9B8F7C` | Quiet |
| `--brass` | `#7E5C16` | Accent text, rules and progress on paper |
| `--brass-hi` | `#86631B` | Button gradient top |
| `--on-brass` | `#FBF6EA` | Ivory text on a filled accent |
| `--success` | `#2F7D4F` | Live, solved, saved |
| `--danger` | `#AF4338` | Errors, losses |
| `--warn` | `#96660A` | Due |
| `--info` | `#2F6E83` | Info |

The board stays ivory/walnut in both modes. In light mode the frame becomes a pale sand and the brass hairline darkens, so the board still reads as a single object. In light mode a filled accent always carries ivory text: the brass fill `#7E5C16` reaches 5.7:1, Ember 5.3:1, Amethyst 6.3:1 and Cobalt 7.0:1.

#### Move quality

Move quality uses the Okabe–Ito family, tuned for the warm ground. Colour is never the only signal: a glyph (`??`, `?`, `?!`, `□`), a label and a count always accompany it.

| Class | Dark | Light |
|---|---|---|
| Best | `#62B184` | `#2C7F4C` |
| Excellent | `#85B79B` | `#4B8F66` |
| Good | `#9BA79C` | `#62766A` |
| Inaccuracy | `#6FA8C9` | `#2578A7` |
| Mistake | `#D9A03C` | `#A66B00` |
| Blunder | `#DB6E5D` | `#B03A30` |
| Forced | `#8F928B` | `#7C7F76` |

#### Accent options

The accent is a **fittings** choice, not a repaint. The room, the paper, the board colours, the frame and the last-move wash never change. The accent changes the primary action, the active navigation item, the current move, the evaluation numerals, progress and the focus ring.

| Accent | Dark | Light | Character |
|---|---|---|---|
| **Brass** (default) | `#D2A54E` · ink `#1B1509` | `#7E5C16` · ivory `#FBF6EA` | The house colour. Closest to the logo, the frame and the lamp. |
| **Ember** | `#E2874B` · ink `#1F1105` | `#9E5316` · ivory `#FBF6EA` | A redder orange. Warm, but deliberately away from the mistake amber. |
| **Amethyst** | `#B79ADE` · ink `#1A1026` | `#6A4B9C` · ivory `#FBF6EA` | Violet ink. No semantic overlap. |
| **Cobalt** | `#7C8FE8` · ink `#0A0F24` | `#3B4E9E` · ivory `#FBF6EA` | A periwinkle blue, chosen away from the inaccuracy cyan. |

- **Contrast:** all four pass AA for their text roles. Dark accents carry dark ink; light accents carry ivory. The light filled values range from 5.3:1 to 7.0:1.
- **Semantics are fixed.** A classification badge never takes the accent colour. Due work stays amber, the engine stays sage, danger stays clay, inaccuracy stays its own blue. The accent is chrome, not meaning.
- **Default:** Brass. A new install should feel like the screens in this document; the accent is a preference, not a requirement.
- **The room is not tinted.** A purple room would fight the ivory board and the brass frame; the accent is the right amount of personalisation. If you want a full room tint, that is a separate "Room" control, not another accent — and I would recommend against it for this material concept.
- **Where it lives:** Settings → Appearance, with a live preview. It applies instantly and is saved with the rest of the settings. The theme is still the first choice (System / Dark / Light); the accent is the second.
- **Persistence:** the settings store is already a JSON key/value table. Add `accent` and `board` to its defaults (no schema migration), expose them in the settings API, and mirror them in `localStorage` with the theme so the first paint has no flash.

#### Board palettes

The board is the physical object on the desk. Its pieces, frame and coordinates never change; only the two square colours do.

| Palette | Light square | Dark square | Character |
|---|---|---|---|
| **Walnut** (default) | `#EDE4D1` | `#A17A55` | Warm, classic, the closest to the brass frame. |
| **Slate** | `#E9E3D5` | `#7D8EA0` | The cool board, warmed up to sit in the room. |
| **Moss** | `#EDE6D3` | `#6F7F63` | Quiet green; a club-room table. |
| **Rosewood** | `#F0E3D2` | `#8E5E55` | A darker, redder wood. |

The last-move wash stays gold (`#D2A54E` at 30%) in every accent and every palette. It is part of the board, not the chrome.

#### Rules

- **The accent is attention, not decoration.** One accent primary per surface; the accent for the current move, current nav item, due count and progress. Do not paint whole cards in the accent. Brass is the default.
- **No pure black or white.** The darkest surface is `#0F0D0B`; the lightest paper is `#FCF8EF`.
- **Do not use the accent for small body text on the room colour.** On `--surface`, Brass `#D2A54E` reaches about 8:1; Ember 6.7:1; Amethyst 7.5:1; Cobalt 7.4:1. On the room the accent is for labels ≥10px and controls, never for long prose. Use ivory or muted for body.
- **Avoid semantic colour in decoration.** Green means live/solved; amber means due/mistake; clay means loss/blunder. A decorative green shape is forbidden.
- **Contrast targets:** body text ≥ 7:1 (we exceed AA), secondary ≥ 4.5:1, muted metadata ≥ 4.5:1 where it is meaningful, large numerals ≥ 3:1. Disabled states may drop below but must still be recognisable.
- **The eval ribbon is never the only evaluation.** The numeric value sits above it and is screen-reader accessible.
- **Accent and palette never recolor the board.** Pieces, the frame, the coordinates and the last-move wash are fixed. The accent is chrome; the board is an object.

### 4.2 Typography

Three voices, each with a job:

| Role | Family | Spec | Use |
|---|---|---|---|
| Display | **Archivo Variable** | 33/34, 660, width 92%, tracking −0.016em | Page titles, note titles, card numerals |
| Section | Archivo | 20/24, 640, width 94% | Section headings, hero titles |
| UI | **Atkinson Hyperlegible Next** | 15/22.5, 400–600 | Everything functional; labels, buttons, tables |
| Reading | **Iowan Old Style** (macOS) → Palatino → Georgia | 14.5–16.5/1.6 | Note bodies, review explanations, lesson prose, tournament notes |
| Numerals | Archivo | 40/1, 660, width 84–90%, tabular | Eval, accuracy, score, big counts |
| Eyebrow | Archivo | 9.5/1, 650, tracking .17em, uppercase | Section context, "Study / Analysis" |

Rules:

- **Tabular numerals everywhere** (`font-variant-numeric: tabular-nums`). Evaluations, clocks, accuracy and move numbers align.
- **One overline per page.** The eyebrow is the navigation breadcrumb and the section label at once.
- **Labels are small and muted; values are large and ivory.** A stat does not need a bold label and a bold value.
- **Reading surfaces use the serif at 60–68 characters per line.** Long notes should feel like a journal page, not a textarea.
- **No all-caps body.** Uppercase is reserved for eyebrows, badges and tiny legend labels.
- **Sentence case for buttons and headings.** "Review this game", not "Review This Game".
- **Line length:** max 68ch for prose; 34ch for card descriptions; 44ch for empty states.
- **Numbers:** en-GB dates ("8 Nov 2026"), `+0.26`, `−0.32`, `87.4`, `4½`, `61%`.

Atkinson is retained deliberately: it is a legibility face, and this app is read for long sessions. The serif is a **system** face on macOS, so there is no new font dependency or network request.

### 4.3 Space, shape, elevation

- **Base unit:** 4px. Scale: 4 · 8 · 12 · 16 · 24 · 32 · 48. Page gutters 32. Panel padding 15–18.
- **Layout:** 236px rail, flexible 12-column stage, max content width 1600, 26–30px column gaps.
- **Radii:** 6 (small chips/inputs), 9 (controls, buttons), 14 (cards), 16 (board shell), 99 (pills).
- **Borders:** 1px; accent hairlines at 30% for emphasis only.
- **Elevation:** a warm shadow plus a 1px inset highlight. No coloured glow on content, no gradients on text.
- **Texture:** a very faint 56px grid, masked to the upper part of the page at 7% opacity, and a radial "lamp" glow. It should be felt, not seen.
- **Icons:** 24px grid, 1.7px stroke, round caps/joins. 18px default, 15px small, 21px large. Icons sit on the optical centre, not the geometric one.
- **Focus:** 2px accent ring, 2px offset, always visible, never removed.

### 4.4 The board

The board is a single, framed object:

- 15px espresso frame with a 1px brass hairline at 22%; the board itself has a 4px inner espresso rule.
- 33px player strips above and below: 25px monogram, name, rating, side dot, and a single "to move" accent pulse.
- A 9px evaluation ribbon to the left, with the numeric eval above it and a 1px accent midline at 50%.
- Coordinates inside the square, 9.5px, in a dark ink on light squares and ivory on dark.
- Last move: a 30% brass wash on both squares.
- Best-line arrows: sage at 82% with a 1.75% stroke; threats use clay.
- Pieces keep the existing cburnett SVGs with a 2px drop shadow; the board owns the shadow, not the pieces.
- No gradients, bevels or drop shadows on the board image itself. The frame is the only decoration.

---

## 5. App shell and navigation

### 5.1 The rail

236px wide, always dark in both themes? **No** — it is the room in dark mode and parchment in light mode. It gets a slight vertical gradient and a 1px border.

Order:

1. **Brand lockup:** 36px mark, "Timur", "CHESS TRAINER" in 9px uppercase tracking.
2. **Search / command:** a 36px field-looking button, "Search or jump to…", `⌘K`.
3. **Study:** Analysis, Game review, Library, Notes.
4. **Train:** Endgames (due badge), Practice (due badge), Tournament prep.
5. **Bottom:** Settings, then the engine card: green dot, "Stockfish 19", "8 threads · 1 GB hash", and a small 8-segment load bar.

Active state: an accent 2px line at the rail edge, an accent wash that fades to transparent, ivory text, accent icon. No filled block. Hover is `--surface2`.

The engine card is a real status card, not debug text. Clicking it opens Settings → Engine. A red dot and "Server offline" replace it when the health check fails.

### 5.2 The masthead

Every page (except the mobile compact header) has the same masthead:

```
STUDY / ANALYSIS                         [New board] [Review this game]
Analysis board
A. Volkov — M. Lindqvist · Reykjavík Open 2026 · C88 Ruy Lopez, Closed · ✓ Saved
────────────────────────────────────────────────────────────────────────────
```

- Eyebrow 9.5px: section in the accent, page in dim, separated by a slash.
- Title 33px Archivo.
- Meta line 13px with 3px dot separators: the most useful context for the page, not a repeat of the title.
- Actions right-aligned: one primary (accent), one secondary or ghost. Nothing else.
- A 1px bottom rule closes the masthead.

The masthead is the consistent anchor across the app. It replaces page-internal `<h1>` blocks and gives every screen a sense of place.

### 5.3 Command palette and global actions

`⌘K` (or the rail field) opens a 560px palette:

- **Jump to:** pages, recent games, notes, openings, tournaments.
- **Create:** New review, New note, New tournament, Start a game.
- **Do:** Flip board, Toggle engine, Export PGN, Open settings.

It is a thin overlay with the same paper surface, 12px radius, a search field, grouped results and keyboard hints. Escape closes. The palette is the only global navigation addition; there is no top bar, so the board keeps its vertical space.

### 5.4 Feedback

- **Toasts** bottom-right, 3s, for copy/PGN/FEN, backup made, export finished. Errors persist and have a retry. Undo for delete where possible.
- **Inline save state** in the masthead meta: "Saving…", "Saved in library", "Not saved — server offline".
- **Engine state** in the rail: Live / Off / Problem, with the actual error in the analysis page.
- **Skeletons** for lists and reviews; no spinners on first paint longer than 150ms.
- **Dialogs** 560px, 14px radius, 60% scrim, focus trapped, Escape closes.

---

## 6. Page by page

Every page uses the same shell and masthead. The pages below are shown in the mockups at 1440×900.

### 6.1 Analysis board

**Purpose:** the room's main desk. The strongest first impression and the page used most.

- **Layout:** board column + 380px inspector. Board sized with `clamp(420px, 56vh, 600px)`; at 1440×900 it is 536px.
- **Board column:** framed board, player strips, eval ribbon. Below: a single toolbar bar with three groups — board (Flip, Set up, New), data (Import, PGN, FEN), and a quiet save state. A status line underneath: "17. c4 · all changes saved" left, keyboard hints right.
- **Inspector:** three cards, in this order.
  1. **Engine** — toggle, live badge, engine name; big eval + plain-language assessment + depth/nodes; controls as compact selects and chips; three line rows with eval pills; a quiet footer.
  2. **Moves** — scoresheet with a brass margin rule, 27px rows, current move with an accent wash and a 2px left rule, classification glyphs inline. Navigation in the footer. The sheet scrolls; the current row is kept in view.
  3. **Notes on this position** — collapsed by default with a count; expands to a small preview and "Add note". The full editor is a sheet, not a cramped textarea.
- **State:** "Saved in library" is a single check in the masthead; the toolbar's save tool only appears when there is something to save. Copy actions are tools, not buttons competing with Review.
- **Empty state:** a starting position is not empty; the empty state is the engine off state ("Engine is off — press Space to start") and the no-moves state ("Play a move or import a game").
- **Mobile:** board full width, compact player strips, icon-only toolbar, engine summary card, bottom navigation. The inspector becomes a sheet.

### 6.2 Game review

**Purpose:** turn a game into a lesson. There are three distinct states.

- **Setup / list:** masthead "Game review" with "New review". Left: a new-review card with a dashed drop zone ("Paste a PGN or drop a .pgn file"), colour choice as three radio cards, depth as three radio cards with time estimates, one accent "Start review". Right: a review list with accuracy rings, status, move count and the date; a row opens the review.
- **Running:** the board is replaced by a calm progress card: "Analysing move 14 of 33", a progress bar, a queue position, and "You can keep using the board." The list updates live.
- **Complete:** two columns.
  - Left 550px: board 440, eval graph (82px) with the current point and mistake dots, and a compact **move strip** with previous/next, the last three move pairs, the current move in the accent, "16 / 33" and "All moves".
  - Right: **Accuracy** (two big numerals, decision-quality bar, quality mix, "26 best · 4 mistakes"), the **selected move card** (classification badge, SAN, eval swing, a serif explanation, "Better was …", Retry / Show best), **Turning points** (three rows, each with classification and eval swing), and a shortcut bar (N/P/F).
  - A full scoresheet is one click away ("All moves") as a drawer; the compact strip keeps the board compact while preserving direct move access.
- **Classification** is always glyph + label + colour. Green is never the only signal.
- **Setup copy:** the three depths keep their time estimates; the colour choice uses cards rather than tiny radios.

### 6.3 Library

**Purpose:** find a game, understand a body of play, and see progress.

- **Masthead:** "Library" with "Export PGN" and "Add games".
- **Stats band:** four tiles — Games 171, Score 61% (with a W/D/L bar), Accuracy 84.2 (last 20 reviewed), Openings 57. Each number is large; the supporting line is 10.5px muted.
- **Filter bar:** search, colour, result, type, date, and a filter icon. On narrow screens the selects collapse into one "Filters · 3" button and a popover.
- **Body:** 268px opening tree + list. The tree is grouped by family, with counts; the selected opening gets an accent wash. Rows show result badge, players, opening + ECO, event, date, moves, an accuracy numeral with a vertical accent meter, and a chevron. Eight rows fit at 900px; months are sticky headers with a count.
- **Third column:** at ≥1500px, a 320px preview panel shows the selected game's mini board, result, accuracy, key stats and actions; it keeps the player in the list. Below that width, opening a row navigates to the board as today.
- **Empty state:** a designed panel: "Your library is empty", a short explanation of how games arrive, two primary paths (Add games from PGN, Go to analysis board), and a faint scoresheet illustration. No dead field.
- **Deletion:** icon on hover/focus, confirm with a toast + undo (not a bare `window.confirm` where possible).

### 6.4 Notes

**Purpose:** a study journal that happens to be linked to positions.

- **Layout:** 300px list + note sheet.
- **List:** search, tag chips, rows with title, two-line serif snippet, tag and date; pinned notes carry an accent pin. The selected row gets an accent left rule. Footer "6 of 18 notes · Search all".
- **Note sheet:** a paper surface with a 24px inset, a 9px uppercase kicker ("Pinned · Position note · Updated 12 Nov 2026"), the title in 29px Archivo, Read/Write as two chips, pin/delete/more as icon buttons, and the body in Iowan at 14.6px / 1.62, max 68ch. Blockquotes use an accent rule and a 10% accent wash.
- **Links:** a footer with an 88px mini board (if linked to a position), "Open on board", and links to the tournament or game. This is the "notes are part of the study" moment.
- **Empty state:** "A study is a record of what you learned", with three templates — Opening plan, Endgame lesson, Tournament log — that prefill a structure.
- **Autosave:** "Saving…/Saved" in the head; the sheet never jumps while typing.

### 6.5 Endgames

**Purpose:** show the syllabus, the due work, and mastery at a glance.

- **Hero:** a 35% progress ring (7 of 20), "Endgame syllabus", next review, three metrics (Due today 3, Practised 9, Mastered 7), and one accent "Start session".
- **Groups:** "Basic mates", "King and pawn", etc., with "2 of 5 mastered" and a hairline. The five-card row uses 146px mini boards, a result chip ("WIN"/"DRAW") on the board, a mastered ribbon, title, goal/level line, five spaced-repetition dots and a status ("Due today" in amber, "Next in 3 days" in muted).
- **States:** mastered, due, scheduled, not started. The due card gets an amber dot and a warm edge; no card is fully amber.
- **Drill page:** board + lesson panel. Goal badge, the idea in 3–4 steps, status, hint, and a result card. The same frame and typography; the lesson prose uses the serif.
- **From your games:** a separate group that appears only when a reviewed game produced a drill; the empty copy explains how it gets there.

### 6.6 Practice

**Purpose:** choose a session and start in seconds.

- **Tabs:** Play the engine (default), Puzzles from your games (count), Opening repertoire (count). Underline tabs, accent active rule.
- **Setup:** a two-column card. Left: "You play" as two side cards with king glyphs (selected card gets a brass edge and wash), a five-rung strength ladder with the selected rung marked by an accent rule and lit bars, a "Start from" chip pair, and one accent "Start the game". Right: a framed preview board with a plain-language caption; below it, two small stat tiles (This week, Puzzles due).
- **Recent games:** two rows below the setup card, so starting a new game is one screen away from continuing the last one.
- **Puzzles:** board + a card that says where the position came from, the move you played, the classification, and the result. Correct/incorrect cards use colour + a clear sentence; "Next puzzle" uses the accent. Progress is a short queue, not a gamified streak.
- **Repertoire:** Build/Train segmented control, board + a line tree with move chips, due counts and "Import PGN". The tree uses the scoresheet typography.
- **Empty states:** "No puzzles yet" explains that puzzles come from your mistakes and links to review a game. "Your repertoire is empty" offers Build with the board or Import.

### 6.7 Tournament prep

**Purpose:** a round-by-round briefing.

- **Layout:** 1fr + 356px.
- **Ticket:** a large event card: "IN FOCUS / 12–18 Nov 2026", event name, venue, rounds and time control, 4½ points from 6, "Tomorrow · Round 7 · 15:00", and a nine-segment round bar. No dashed ticket edge (it reads as a boarding pass); the bar and typography carry the event.
- **Rounds:** a list with round number, opponent, colour, rating, expected opening, prep notes, and the result as a single accent/water/quiet numeral. The next round is washed accent; the rest are not.
- **Checklist:** six items with custom boxes, completed items struck and dimmed, dates on the right.
- **Scouting:** opponent identity, "With White"/"With Black" opening shares as thin bars, and "Download their games" (only when internet is on). Bars are a share, not a score.
- **Tournament notes:** a serif excerpt card below the rounds, linking to the full note.
- **Empty state:** "Plan your next tournament" explains the checklist, rounds and notes; "New tournament" is primary.

### 6.8 Settings

**Purpose:** a calm control room, not a form dump.

- **Layout:** 196px sticky index + two-column card grid.
- **Index:** You, Appearance, Game review, Engine, Tablebases (count), Internet, Backups. Active item has an accent edge.
- **You:** names input, "2 names", helper copy.
- **Appearance:** one full-width card with four columns — **Mode** (Dark / Light / System previews), **Accent** (Brass, Ember, Amethyst, Cobalt swatches), **Board** (Walnut, Slate, Moss, Rosewood tiles) and a **Preview** using the real board and primary button. The selected swatch has a ring, not just colour. Changes apply immediately and save with the settings.
- **Accent rules in the UI:** never applied to a classification badge. The blue accent is deliberately periwinkle, not the inaccuracy cyan; the orange accent is redder than the mistake amber.
- **Game review:** default depth as a select, thresholds as three compact inputs, a help line explaining percentage points and lichess parity.
- **Engine:** three thread bars (Analysis 8, Review 4, Trainer 2), hash and threads inputs, and the "keep the review engine below the board" explainer.
- **Tablebases:** status lines with a green dot, file count, path, "Check again".
- **Backups:** last automatic backup, "Back up now" primary, download, restore. Destructive actions sit in a clearly separated zone.
- **Feedback:** "All changes saved" badge in the masthead; individual saves show a toast. No page-level save button except where a batch really exists.

### 6.9 Mobile

390×844 is a first-class layout, not a shrunken desktop:

- Top bar 54px: logo, "Timur", search and menu.
- Compact masthead with eyebrow, title, Review primary.
- Board full width with player strips and an evaluation ribbon; eval number readable at 8px.
- Icon toolbar 34px.
- Engine summary card: eval, assessment, two lines.
- Bottom nav (Analysis, Review, +, Library, More) with a central accent create button.
- Long lists become sheets; the command palette becomes a full-screen search.
- Touch targets ≥44px where possible; the board remains the largest object.

---

## 7. Component inventory

| Component | Spec | States |
|---|---|---|
| Button | 38px, 9px radius, 13.5px, gap 8; primary accent gradient + on-accent text; secondary raised; ghost transparent; small 32px | hover border/text, focus ring, disabled 50%, loading spinner replaces icon |
| Icon button | 32px, 8px radius; 26px in tight toolbars | hover raised, on = accent wash, focus |
| Input / select | 38px, 9px radius, recessed; label 11.5px above; help 9.5px | placeholder dim, focus accent border, error clay + message |
| Chip | 29px, pill, 12px; on = accent wash + accent border | hover text, on, disabled |
| Switch | 36×20, accent track, 16px knob | on/off, focus ring |
| Badge | 23px, 6px radius, 10px uppercase tracking | accent, live/success, warning, neutral |
| Card | 14px radius, room→surface gradient, 1px line, inset highlight, warm shadow | default, interactive hover (border), selected (accent rule), loading skeleton |
| Stat tile | label 9.5 uppercase; value 29px; foot 10.5 | — |
| Progress ring | 62px, 5px track, conic accent | label centre |
| Meter / bar | 5–6px, 99 radius; accent/danger/neutral | — |
| Table row | 56–61px, result badge, main, meta, accuracy, chevron | hover wash, selected, focus |
| Move row | 27px, number column, SAN, glyph, current accent rule + wash | hover, current, classification |
| Mini board | square, 4px radius, no coordinates, optional last move | — |
| Eval ribbon | 9px, ivory fill, accent midline, numeric above | engine off = 50% dim; flipped |
| Eval graph | 82px, accent line, 13–18% area, dashed midline, mistake dots, current line | hover crosshair + tooltip |
| Dialog | 560 / 940px wide, 14px radius, 60% scrim | open, busy, error |
| Toast | bottom-right, paper, 12px, icon + text + undo | success, error, info |
| Empty state | eyebrow + 2-line reason + up to 2 actions + a faint line motif | — |
| Skeleton | neutral wash at 8% with a slow accent shimmer (disabled under reduced motion) | — |

Controls use one of three heights — **32 / 38 / 40** — and touch targets are 44px. Radii are 6 / 9 / 14 / 99 only.

---

## 8. Motion

| What | Duration | Easing | Notes |
|---|---|---|---|
| Hover / focus | 120ms | ease-out | background, border, text |
| Panel / card entrance | 200ms | cubic-bezier(.2,.7,.2,1) | opacity + 4px rise |
| Page change | 240ms | ease-out | 6px fade/slide of `<main>` |
| Eval bar | 450ms | cubic-bezier(.2,.7,.2,1) | only when engine output arrives |
| Board pieces | 160ms | existing chessground | unchanged |
| Progress bar | 400ms | ease-out | review progress |
| Toast | 180ms in / 140ms out | ease-out | from bottom-right |
| Accuracy numerals | none | — | no counting animation; numbers are read, not performed |

No looping or decorative animation. Under `prefers-reduced-motion: reduce`, all durations go to 0 and the board's piece animation is disabled in preference.

---

## 9. Accessibility

- **Contrast:** body text on cards is ~12:1; secondary ~7:1; muted metadata at least 4.5:1. Brass is used for small labels at 6.4:1 on panels and is never used for long prose on the room. Move colours meet 3:1 for large text and are always paired with a glyph and a label.
- **Colour is never the only channel.** Classification = colour + glyph + word. Due = colour + dot + "Due today". Live = colour + dot + "Live". The eval ribbon has a numeric value. The selected accent and board use a ring and a label weight, not only a hue.
- **Accent variants are contrast-tested.** Dark accents use dark ink on the fill (6.3–8:1); light accents use ivory on the fill (5.3–7.0:1). The light theme's accent text on paper is at least 4.75:1. The blue accent is distinguishable from the inaccuracy colour, and the orange accent from the mistake amber; the semantic colours never change with the accent.
- **Focus:** a 2px accent ring with 2px offset on every interactive element. The skip link is first in the DOM. Focus is trapped in dialogs and restored on close.
- **Keyboard:** all controls reachable; visible focus; `⌘K` palette; `←/→/↑/↓`, `Home/End`, `Space`, `F`, `X`, `N`, `P`, `⌘Enter` preserved; Escape closes overlays. Shortcuts are ignored in text fields.
- **Screen readers:** one `<main>` landmark, one `<nav>` per navigation region; `aria-current="page"` on the active nav; live regions for engine output, save state and toasts; board has a label and the current FEN is available as text; move rows are buttons with move number + SAN.
- **Touch:** 44px minimum targets on mobile; the controller's central create button is 42px visual with a 44px hit area; board squares are ≥36px at 390px.
- **Zoom / text:** layout works at 200% zoom without horizontal scroll on the main content; no fixed-height text containers that clip at 125% text size; `rem` for type.
- **Reduced motion:** no transitions, no shimmer, no board animation.
- **Reduced transparency:** backgrounds are solid colours; the faint grid and glow are decorative and can be removed.
- **Language:** `lang="en"`; dates en-GB; ASCII fallbacks for `−`, `½`, `⌘` in aria labels.
- **The light theme is not an inversion.** It was designed for contrast; panels are paper, rules are sand, the accent darkens.

---

## 10. Responsive behaviour

| Width | Shell | Analysis | Library | Endgames | Notes |
|---|---|---|---|---|---|
| ≥1500 | 236 rail | board 600 + 400 inspector | tree + list + 320 preview | 5 cards | list + sheet |
| 1180–1500 | 236 rail | board 536 + 380 | tree + list | 5 cards | list + sheet |
| 900–1180 | 72px icon rail (tooltips) | board + stacked inspector below | tree collapsible above list | 4 cards | sheet only with back |
| 760–900 | top bar | board full width, inspector below | list | 3 cards | list → sheet |
| <760 | top bar + bottom nav | board full width; sheets | cards instead of rows (players, accuracy) | 2 cards | sheets |
| <520 | compact | no eval ribbon number overlap; engine card collapsed | single column | 1 card | — |

Rules:

- Board is never smaller than 300px and never larger than 78vh in a side-by-side layout.
- At 1024 the inspector becomes a tabbed card (Engine / Moves / Notes) rather than stacking three long cards.
- Tables become card rows under 760. No horizontal scrolling except the move strip and the opening tree.
- The rail collapses to icons with accessible names and tooltips; the engine card becomes a single dot with a popover.
- The Appearance card stacks: mode, then accent, then board, then preview; swatches wrap to two rows at <760. The preview remains the real board at 64–96px.
- Mobile bottom nav has five items max; "More" opens a sheet with prep, notes, settings.

---

## 11. Content and tone

- **Voice:** direct, calm, second person. "Your move counts if it keeps the winning chance." Not "the user".
- **Buttons:** verb + object. "Review this game", "Add games", "Back up now", "Check again".
- **Empty states:** what this is, why it is empty, one or two next steps. No exclamation marks.
  - Library: "Your library is empty — Games land here when you review them, save a board, finish a practice game, or add a PGN."
  - Notes: "A study is a record of what you learned — Write a position note, an opening plan, or a tournament log."
  - Puzzles: "No puzzles yet — Every mistake you make in a reviewed game becomes a puzzle. Review a game to make the first one."
- **Errors:** say what happened and what to do. "Stockfish is not installed. Install it with `brew install stockfish`, or set a path in Settings → Engine."
- **Numbers:** `+0.26`, `−0.32`, `61%`, `4½`, `87.4`, `8 Nov 2026`. Tabular.
- **Labels:** "Accuracy", not "Acc."; "Due today", not "Due"; "Not started", "Mastered", "Next in 3 days".
- **Classification words:** Best, Excellent, Good, Inaccuracy, Mistake, Blunder, Forced. Symbols: `□`, `?!`, `?`, `??`.
- **No gamification:** no streaks, no leagues, no "+10 XP". The progress language is mastery and scheduled reviews.

---

## 12. Implementation plan

The visual redesign is a **front-end** change. Adding persistent accent and board choices needs two new keys (`accent`, `board`) in the existing JSON settings store, two fields in the settings API and their values mirrored in `localStorage` like the theme — **no database migration** and no engine, PGN or training behaviour changes.

**UI-level additions included in the mockups** (all composed from data the app already has): the `⌘K` command palette, a toast layer, the library preview column at ≥1500px, the "Recent games" card on Practice, the theme preview cards in Settings, the review "All moves" drawer, and an endgame session queue that simply walks the due lessons in order. If you want an ultra-conservative first pass, these can ship in a second step; the shell and page redesign does not depend on them.

### Work packages

| Phase | Work | Files | Est. |
|---|---|---|---|
| 0 | Design tokens, type, accents, board palettes, base elements, rail and masthead shell | `styles/app.css`, `App.tsx`, `state/theme.ts` (accent/board) | 1.5 days |
| 1 | Shared components: buttons, fields, chips, badges, cards, stat tile, empty state, toast, command palette, icon set | `components/` | 1.5 days |
| 2 | Analysis board and Game review layouts (including the move strip and review states) | `pages/AnalysisPage.tsx`, `ReviewPage.tsx`, `ReviewListPage.tsx`, `EngineLines`, `Scoresheet`, `EvalBar`, `EvalGraph` | 2 days |
| 3 | Library, Notes, Endgames (including the third preview column and the syllabus cards) | `pages/LibraryPage.tsx`, `NotesPage.tsx`, `EndgamesPage.tsx`, `DrillPage.tsx` | 2.5 days |
| 4 | Practice, Tournament prep, Settings (including the Appearance card and live preview) | `pages/PracticePage.tsx`, `PrepPage.tsx`, `SettingsPage.tsx` | 1.5 days |
| 5 | Responsive, motion, accessibility pass, visual regression at 1440 / 1024 / 390 | all of the above | 1.5 days |
| 6 | Tests and polish | `./test.sh`, snapshots | 1 day |

Total: **~10 working days**. A first reviewable slice (shell + analysis + review) is ~4 days.

### Engineering notes

- **Tokens first.** Replace the current `:root` and light-theme blocks with the new token names; keep old variable names as aliases for one migration cycle so pages can be moved one at a time.
- **Keep class names where tests depend on them.** The test suite uses roles and visible text, not most class names, but check `App.test.tsx`, `AnalysisPage.test.tsx`, `ReviewPage.test.tsx`, `Board.test.tsx` before renaming.
- **Do not touch the chessground integration** except the board wrapper, frame, coordinates and arrow colours. The existing `Board.tsx` animation and promotion picker remain.
- **The serif is a system stack** (`Iowan Old Style`, `Palatino`, `Georgia`); no new package. Archivo and Atkinson are already bundled.
- **No new runtime dependency.** The command palette, toasts, rings and meters are small primitives. Accents are CSS custom-property overrides on `<html data-accent>`; board palettes are the same on `data-board`.
- **Early paint.** Mirror `theme`, `accent` and `board` in `localStorage`, then apply them before React mounts. The settings API remains the source of truth; if the two disagree, the saved setting wins when it arrives.
- **CSS is the main risk.** The current `app.css` is 2,716 lines with page-specific remnants. Migrate section by section: tokens, shell, controls, then pages; delete dead selectors; verify dark and light at each step.
- **Tests.** Run `./test.sh` after each phase; the suite currently has 424 tests. Add tests for: active nav, theme switch, command palette open/close, review move strip, empty states, and the library accuracy/filters behaviour. Avoid tests that pin exact colours.
- **Performance.** The grid/glow texture is two CSS gradients; no images or JS. The command palette is lazily mounted. Large lists stay virtualised only if the existing lists already are (they are not; keep the current count and add "load more" for the library).
- **Browser support.** Chromium and Safari on macOS. CSS `color-mix`, `conic-gradient`, `backdrop-filter` (with a solid fallback) and `:focus-visible` are used.

### Acceptance checklist

- [ ] Every page has the rail, masthead, one primary action and the same card/control rhythm.
- [ ] The board is the largest, warmest object on the analysis and review pages, with visible player identity and evaluation.
- [ ] Dark and light both pass AA for body and secondary text, and focus is visible on every control.
- [ ] Empty, loading, running, error and offline states are designed for every data page.
- [ ] The app works at 1440×900, 1024×768 and 390×844 without horizontal scroll.
- [ ] `./test.sh` passes; no backend or data changes.
- [ ] The accent and board choices persist, apply before the first paint, and pass contrast in both modes.
- [ ] The visual result matches the mockups at the level of tokens, spacing and component look, with the mockups' sample content replaced by real data.

---

## 13. Decisions I need from you

1. **Direction.** I recommend *The Study* (this proposal). If you prefer to keep the current cool navy, I can produce an **Ink & Slate** variant of the same layout in about a day; the structure, type and components would not change.
2. **Reading serif.** I recommend using Iowan/Palatino for notes, review explanations, lesson prose and tournament notes. It is a system font at zero cost. If you prefer a pure UI face everywhere, say so.
3. **Accent default and options.** I recommend Brass as the default, with Ember, Amethyst and Cobalt available in Settings. If you meant full room tints (orange/purple/blue walls) rather than accents, say so — that is a separate “Room” control and it changes the material concept. If you want fewer accents, Ember + Amethyst + Cobalt can be reduced to two; a Rose or Verdigris would be the next candidates, but I would not go past five.
4. **Board palettes.** I recommend Walnut (default), Slate, Moss and Rosewood. Say if you want only Walnut and Slate.
5. **Scope.** I propose all eight pages plus the shell, with the analysis board and game review first. A smaller "shell + analysis + review" slice is possible for a faster first look.
6. **Optional Home/Today page.** Not included in this scope. A "today" surface (due endgames, unreviewed games, next tournament, recent notes) would be a ninth page and a small backend aggregate; I would design it after the core is approved, not now.
7. **Library third column.** I recommend adding it at ≥1500px; it is an enhancement inside the existing layout, not a new feature.

---

## 14. What is not included

- No PGN, engine, tablebase or training changes. The only backend touch is adding `accent` and `board` to the existing settings key/value store (no migration).
- No new chess features (new puzzle types, new lessons, new opening sources).
- No change to the board engine, move classification maths or review queue.
- No icon library or new npm packages.
- No dark/light switch in the rail; theme remains in Settings (as today).
- No Home page in this scope.

---

## 15. Does it fit the app?

The mockups use the real lesson FENs from `backend/app/data/endgames/lessons.json`, the real 20-lesson syllabus, the real three-engine model, the real settings, the real review metrics and the real note/position link model. The sample games and names are invented for the mockup. Nothing in the design requires data the app does not already have, except the optional Home page and the ≥1500px library preview (the latter can be composed from the existing game list and mini-board component).

The hardest part of this design is not a feature; it is **discipline**: one accent action per surface, one type scale, one radius system, one icon weight. That discipline is what makes the room feel calm enough to think in.
