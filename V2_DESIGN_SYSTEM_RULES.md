# ENAC V2 — Gold Standard Design System & Engineering Rules

**Status:** Finalised & Mandatory across all `ENAC_V2` projects (`GSEA_semester_1`, `GSEA_semester_2`, `GSEA_semester_3`, `GSEA_teachers`, `GSEA_studio`, `IENAC_1_aviation`, and all future modules).  
**Reference Implementation:** `GSEA_semester_1` (`V2.0.1`) & `GSEA_teachers`.  
**Policy:** Zero deviation. Every project must follow the exact same structure, typography, geometry, and `#009FE3` color scheme.

---

## 1. Unified ENAC Color Scheme

No per-module rainbow themes (no orange/emerald/indigo/amber module switching). Every track and every module uses the exact same ENAC institutional palette:

| Token / Role | Hex / Tailwind Class | Usage |
|---|---|---|
| **Primary Accent (ENAC Sky Blue)** | `#009FE3` (`bg-[#009FE3]`, `text-[#009FE3]`, `border-[#009FE3]`) | Active tab underlines, primary CTA buttons, sidebar active left border & index number, version badges, kickers, indicator squares |
| **Accent Hover / Accessible Text** | `#0284c7` (`hover:bg-[#0284c7]`, `text-[#0284c7]`) | Button hover states, inline sky-blue text links & badges on light surfaces |
| **Accent Active / Pressed** | `#0369a1` (`active:bg-[#0369a1]`) | Active button press state |
| **Soft Sky Tint** | `#f0f9ff` (`bg-sky-50`), `#e0f2fe`, `#bae6fd` (`border-sky-200`) | Active badges (`ACTIVE LESSON`, `Course Roadmap`, `FE Tip`), subtle highlight surfaces |
| **Dark Chassis** | `#1e293b` / `#374151` / `#1f2937` / `#0f172a` | Top header bar, navigation ribbon, bottom status footer |
| **Sidebar Surface** | `#f1f5f9` (`bg-slate-100`) | Left navigation directory |
| **Canvas & Content** | `#f1f5f9` (body) / `#ffffff` (deck & cards) / `#f8fafc` (`bg-slate-50/50` inner workspace) | Solid neutral backgrounds; **no** body dot-matrix pattern |
| **Borders** | `#cbd5e1` (`border-slate-300` outer frame), `#e2e8f0` (`border-slate-200` cards/dividers) | Crisp `1px` structural hairlines |
| **Text Hierarchy** | `#0f172a` (`text-slate-900`), `#334155` (`text-slate-700`), `#475569` (`text-slate-600`), `#64748b` (`text-slate-500`) | High-contrast neutral slate ink |

### Header Dot-Matrix Surface (Header & Footer Chassis Only)
```css
.textured-surface,
#deck-header {
  background-image: radial-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 0) !important;
  background-size: 16px 16px !important;
}
```
- **Prohibited:** Glossy inset bevels, spotlight radial gradients, or linear depth gradients on headers/footers.

### Semantic Colour Discipline (Zero Arbitrary Colours)
Every colour across all portals and sub-pages must carry one clear meaning:
- **Neutral Slate (`bg-white`, `bg-slate-50/100`, `border-slate-200`, `text-slate-900/600`):** 90% of the UI (cards, tables, inactive buttons, dark `#0f172a`/`#1e293b` header & footer chassis).
- **ENAC Sky Blue (`#009FE3`, `#0284c7`, `bg-sky-50`, `border-sky-200`):** All primary buttons, active tabs/toggles, kickers, and course identity. **Prohibited:** `indigo-*`, `purple-*`, `orange-*`, and `bg-blue-600/700`.
- **Emerald (`emerald-700`, `bg-emerald-50`, `border-emerald-200`):** Pass / Complete / Verified / DDRS Sustainability states **only**.
- **Amber (`amber-800`, `bg-amber-50`, `border-amber-200`):** Warnings / Deadlines / Exam Tips **only**.
- **Rose / Red (`rose-700`, `bg-rose-50`, `border-rose-200`):** Errors / Strict Prohibitions / Emergency Alerts **only**.
- **No Heavy Dark Content Blocks or Decorative Green Dots:** Dark slate (`#0f172a` / `#1e293b`) is reserved strictly for the outer top header, navigation ribbon, and bottom status footer — never for heavy dark banners or module bars inside white workspace pages. Never place decorative `bg-emerald-400/500` squares inside static labels or pills.

---

## 2. Typography (Self-Hosted IBM Plex)

All projects must bundle the 7 `.woff2` font files in `./fonts/` for 100% offline/SCORM reliability:
- `ibm-plex-sans-latin-{400,500,600,700}-normal.woff2`
- `ibm-plex-mono-latin-{400,500,600}-normal.woff2`

### `src/input.css` `@theme` Block
```css
@theme {
  --font-sans: "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
}
```
- Set `font-sans antialiased text-slate-900` on `<body>` across `src/template.html` and all standalone HTML pages (`portfolio.html`, `admin.html`, `immersion.html`, etc.).
- **Font Weight Discipline:**
  - Use `font-bold` (`700`) for primary headings (`<h1>`–`<h3>`) and `font-semibold` (`600`) for titles, buttons, active tabs, and labels.
  - **Prohibited:** `font-black` and `font-extrabold` anywhere in HTML or JS templates.
- **Monospace (`font-mono tabular-nums`):** Required for index prefixes (`00`, `01`), course codes (`LV101E`), kickers, timestamps, IPA transcriptions, and version badges (`V2.0.1`).

---

## 3. Sharp Geometry & Visual Restraint

- **Zero Rounded Corners:** Use `rounded-none` on all Tailwind elements and `border-radius: 0;` in custom CSS (including scrollbars and `@media print`).
  - **Prohibited:** `rounded`, `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full` in any `class="..."` or `.className`.
  - *(Exception: SVG attributes `stroke-linecap="round"` and `stroke-linejoin="round"` remain untouched.)*
- **Flat Surfaces:** Rely on crisp `1px` borders (`border-slate-200`, `border-slate-300`), never drop shadows or heavy elevation.
  - **Prohibited:** `shadow-2xs`, `shadow-xs`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`, `shadow-inner`, `hover:shadow*` (only the outer `.moodle-deck-canvas` frame may carry `border border-slate-300 shadow-sm`).
- **Calm Interactions:** Use `transition-colors` (`150ms–200ms`).
  - **Prohibited:** `hover:-translate-y-*`, `active:translate-y-0`, `hover:translate-x-*`, `animate-pulse`, `backdrop-blur-*`, and glowing `boxShadow` halos.
- **Zero Decorative & Flag Emojis:** Prohibited across all templates, JS modules, and standalone sub-pages (`admin.html`, `immersion.html`, `portfolio.html`). Use monospace indices (`01`–`04`), uppercase section labels, and country-code tags (`CORK • IE`, `MANCHESTER • UK`) instead.

---

## 4. Hub Geometry & Navigation Chrome

### Outer Frame Dimensions
- **Outer Wrapper:** `w-full sm:w-[96%] max-w-[1440px] mx-auto px-0 sm:px-4 py-0 sm:py-3 font-sans` (edge-to-edge on mobile `< 640px`, framed on desktop).
- **Content Panel & Inline Workspace Padding:** `.content-panel` and `#modal-body` use `px-3 py-4 sm:p-6` (with no hardcoded inline CSS `padding` override on `.content-panel`); `#deck-resource-modal` uses `-mx-3 -mt-4 sm:-mx-6 sm:-mt-6`, and `#deck-portfolio-modal` uses `-mx-3 -mt-4 -mb-4 sm:-mx-6 sm:-mt-6 sm:-mb-6`.
- **Deck Canvas (`.moodle-deck-canvas`):**
  - Mobile: flex column, auto height.
  - Desktop (`@media (min-width: 768px)`): `height: 690px; min-height: 690px; max-height: 690px;`
  - `.workspace-split`: flex row on desktop, `height: 100%;`

### Top Header (`#deck-header`)
- Single-row institutional bar (`px-4 sm:px-6 py-3`, `font-sans`):
  - **Left:** White plate (`bg-white px-2 py-1 rounded-none`) holding `images/enac_rf_logo.png` (`h-7 sm:h-8`), thin vertical divider (`border-l border-white/20 pl-3`), portal title in **Title Case** (`IBM Plex Sans`, `text-base sm:text-lg font-semibold tracking-tight text-white`, e.g. `GSEA Semester 1 AG` / `GSEA Semester 1 AT`), and all-caps course code badge in `IBM Plex Mono` (`LV101E` / `LV121E` with `bg-white/10 border border-slate-500/40 px-2 py-0.5 leading-tight rounded-none`).
  - **Right:** Neutral module subtitle (`font-mono text-xs text-slate-300`).
  - **No top-right navigation controls** (`Previous`, `Next`, `1 of N` counter, and header Portfolio button are removed).

### Navigation Ribbon (`#flight-deck-ribbon`)
- **Left-grouped controls:** Track switcher (`AG` / `AT`) and Module switcher (`MOD 1` / `MOD 2` / `MOD 3`) grouped on the left, separated by a thin vertical divider (`border-l border-white/15 pl-2.5 sm:pl-4`).
- **Right:** `Program Hub` navigation button (`rounded-none`, `1px` border, 4-square grid icon); active cohort (`GSEA 26A`) is preserved in the bottom status footer.
- **Box-Free Underline Tabs:** No outer `bg-black/40 border` boxes around switchers. Active tab = white `font-semibold` text + `border-b-2 border-[#009FE3]`; inactive tab = `text-slate-400 hover:text-white border-b-2 border-transparent`.

### Left Sidebar (`.sidebar-menu`)
- Desktop width: `15rem` (`w-full md:w-60`), background `#f1f5f9` (`bg-slate-100`), right border `1px solid #e2e8f0`.
- Header: `px-3 py-2 text-[10px] font-mono uppercase tracking-wider text-slate-500 border-b border-slate-200 bg-slate-100` (`Contents Menu`).
- **Flat Menu Rows (`#deck-menu`):**
  - Flush full-width rows (`px-3 py-1.5 rounded-none flex items-baseline gap-2.5 text-[13px]`).
  - Bare monospace index prefix (`00`, `01`, …) — **no** pill/box border around numbers, **no** right-side chevron SVG.
  - Strip redundant `Session N - ` prefix from menu item labels (`page.title.replace(/^Session\s+\d+\s*[-–:]\s*/i, '')`).
  - Active row: `bg-white text-slate-900 font-semibold border-l-2 border-[#009FE3]` with `#009FE3` index number.
  - Inactive row: `border-l-2 border-transparent text-slate-700 hover:bg-slate-200/70 hover:text-slate-900` with `text-slate-400` index number.
  - Left-aligned mono section headers (`Core Lessons`, `Admin & Guides`, `Portfolio`) with `border-t border-slate-200/80`.
  - Dedicated **Portfolio** section & deck card (`isPortfolio: true`) at the bottom of each module.

### Bottom Status Footer
- **No** green status dot (`bg-emerald-400`) on the left.
- Left: `font-mono text-xs text-slate-200` status text.
- Center: Fullscreen toggle button (`w-7 h-7 rounded-none`).
- Right: Curriculum label + Phil PARRIS `(LH/LAN)` + active cohort badge (`GSEA 26A`, `font-mono text-slate-200 font-semibold bg-black/30 px-1.5 py-0.5 rounded-none border border-white/10 text-[10px]`) + version badge (`font-mono text-[#009FE3] font-semibold bg-black/40 px-1.5 py-0.5 rounded-none border border-white/10 text-[10px]`, format `V2.x.x`) + white ENAC logo.

---

## 5. Content & Inline Workspace Architecture

### Noticeboard (`Card 00`)
- Compact arrival banner: `h-36 sm:h-44 md:h-48`, `p-4 sm:p-5`, `#38bdf8` mono kicker.
- Course Roadmap card: clean white card with `border border-slate-200` (no pastel gradients).

### Session Briefing Card (`#deck-card-view`)
- Asymmetric **`8 / 4` grid** (`grid-cols-1 md:grid-cols-12`):
  - Left briefing card: `md:col-span-8`, with **one single primary CTA button (`Open Resources`)** (`Overview & Speaking Task` lives inside the Lesson Content action stack).
  - Right photo (`#image-container`): `md:col-span-4 aspect-[4/3] min-h-[200px] max-h-[260px] rounded-none border border-slate-200`.

### Inline Workspaces (No Slide-Over Drawers)
- Resource Workspace (`#deck-resource-modal`) and Portfolio Workspace (`#deck-portfolio-modal`) render **inline inside `.content-panel`** — never as fixed right-hand slide-over drawers with dimmed backdrops or duplicate dark headers/footers.
- Sticky white editorial sub-bar (`sticky -top-4 sm:-top-6 z-20 bg-white border-b border-slate-200`, matching `-mt-4 sm:-mt-6` so content never cramps underneath the nav):
  - Top row: `← Back` (`text-xs font-medium text-slate-600 hover:text-[#009FE3]`) `|` mono context tag (`#modal-tag`) + subtle `Esc to return` hint.
  - Bottom row: Flat `#009FE3` underline tabs (`gap-3 sm:gap-5`, `pb-2 border-b-2`).
- Clicking any item in the left sidebar immediately closes any open inline workspace and displays the selected card.
- **Standard 4-Tab Lesson Strip:** Standard lesson workspaces expose **Lesson Content**, **Vocabulary**, **Additional Materials**, and **Assessment Criteria** (the 10 expandable Continuous Assessment Criteria with IPA & pronunciation audio).
  - **No "My Notes" (`notepad`) tab:** Removed from all lesson workspaces.
  - **No TOEIC Tabs in Semester Hubs:** `TOEIC` (`modal-tab-toeic-guide`) and `TOEIC Practice` (`modal-tab-toeic`) tabs are removed from the class content strip (underlying TOEIC data/renderers remain intact for the standalone TOEIC hub).
  - **No `GSEA 2027 Refonte` Tab in Course Admin:** Removed from both the inline Admin workspace (`modal-tab-admin-refonte`) and `admin.html`.
  - **No `CONTINUOUS ASSESSMENT CRITERIA` strip on overview cards:** Session landing cards (`01`–`05`) and `08 Student Guide & Objectives` end cleanly below the `FOCUS` / `FE TIP` row.

### Lesson Content Headers
- **Prohibited:** Full-width overlaid-text photo banners, repeated corner photo thumbnails (`w-full sm:w-48 md:w-52 aspect-[4/3]`) inside lesson headers, `DIGITAL WORKSHEET` summary boxes, and dark `How to Use This Platform` bars.
- **Required:** Single-row white editorial header (`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 bg-white`) with:
  - **Left (`min-w-0`):** `#009FE3` mono kicker, `font-bold tracking-tight text-slate-900` title, and `text-slate-600` subtitle.
  - **Right (3-Button Stacked Blue Action Column — `flex flex-col gap-1.5 w-full sm:w-56 shrink-0`):** Uniform ENAC Sky Blue (`bg-[#009FE3] hover:bg-[#0284c7] text-white rounded-none`) buttons:
    1. **Lesson Worksheet (PDF) →** (or **Print / Save Lesson PDF →** fallback)
    2. **Overview & Speaking Task →** (`openSessionOverviewModal`)
    3. **Vocabulary Activities →** (`openVocabActivitiesModal`, 10 student-led classroom games pop-up)
  - **Metadata Footer Bar:** Directly below on `bg-slate-50 border-t border-slate-200` (`Target Level` + `Role Context: GSEA / TSEEAC` on the left, `Total Duration: 120 Minutes` on the right).
  - **Session Briefing Orientation Note:** Inside `SESSION BRIEFING • OPERATIONAL CONTEXT`, include the sky-blue note (`bg-sky-50 border border-sky-200 border-l-2 border-l-[#009FE3]`): *"How we work each lesson: In each class, we will go through the Lesson Worksheet (PDF), practise the recommended Vocabulary, and explore the Additional Materials."*

### Mobile Flattening (< 640px)
- **Major Activity Cards:** Use `px-3 py-4 sm:p-5` on major white activity cards so mobile viewports have wider text lines while keeping desktop (`sm:`+) at `p-5`.
- **`renderActivityInstructions()`:** Flatten nested boxes on mobile (`< 640px`) while preserving desktop boxes (`sm:`+):
  - Outer wrapper: `border-0 sm:border sm:border-slate-200/90 bg-transparent sm:bg-slate-50/70 px-0 py-2 sm:p-3.5 space-y-2.5 sm:space-y-3`
  - Activity Mode badges: `px-2 sm:px-2.5 py-0.5 text-[10.5px] sm:text-[11px] bg-slate-100/80 sm:bg-white border border-slate-200`
  - `Student Instructions & Action Steps`: `border-t border-slate-200 sm:border sm:border-blue-200/80 bg-transparent sm:bg-white px-0 pt-2.5 pb-2 sm:p-3` (single `1px` top hairline on mobile, full 4-sided blue-bordered white box on desktop).

### Weekly Media Thumbnails (Teachers Hub)
- Fixed-slot `64×64px` (`w-16 h-16 shrink-0 rounded-none border border-slate-200 overflow-hidden relative bg-slate-100`) thumbnail containers for BBC articles (`media-bbc-1..3.webp`) and IMDb films (`media-film-1..3.webp`).
- Source assets center-cropped and resized to exact `128×128px` WebP (quality `82`) with `w-full h-full object-cover object-center block`, registered in `imsmanifest.xml`, and paired with an `onerror` fallback to monochrome typographic monogram tiles (`AT/AG / BBC` or `2026 / FILM`).

### V2 Lightweight A4 PDF Worksheet Standard
- **Natural Continuous A4 Flow:** `@page { size: A4; margin: 14mm 16mm 18mm 16mm; }` — never use fixed-height manual `.page` wrappers that leave half-page blanks. Use `break-inside: avoid` on tables, diagrams, and grids, `thead { display: table-header-group; }`, and `break-after: avoid` on headings.
- **Visual & Colour Discipline:** Pure white A4 pages, bundled `IBM Plex Sans` & `IBM Plex Mono`, Page 1 top-right ENAC RF logo (`images/enac_rf_logo.png`) + `2px solid #009FE3` header underline, `3px solid #009FE3` scenario left bar, `#f0f9ff` `How we work each lesson` orientation note, `#0284c7` subheadings, `#f0f9ff` table headers only — zero heavy dark/colour blocks, zero photos, zero emojis.
- **Continuous Running Footer:** `@bottom-left`, `@bottom-center`, and `@bottom-right` share `border-top: 1px solid #cbd5e1; padding-top: 5px; vertical-align: top;` so the fine hairline spans margin-to-margin with `Page X of Y` aligned cleanly underneath.
- **Register & Diagrams:** Informal, natural B1/B2 plain English with everyday phrasal verbs, zero academic/technical jargon, and simple clean vector SVG diagrams only where a specific classroom activity uses them.

---

## 6. Print, Build & SCORM Packaging Checklist

Every project release must satisfy all of the following before committing or exporting:

1. **Manifest & Assets:**
   - All 7 `.woff2` files in `fonts/` and `images/enac_rf_logo.png` are listed in `imsmanifest.xml`.
   - `'fonts'` is included in `package-scorm.js`, `package-moodle.js`, `package-iso.js`, `package-esoleau.js`, and `generate-checksums.js`.
2. **Version Parity:**
   - `package.json`, `src/template.html` footer, `src/js/02-config.js` `footerDesc`, `portfolio.html`, `admin.html`, and `11-admin-hub.js` all match the same `V2.x.x` version string.
3. **Build & Automated Checks:**
   - `npm run build` exits `0` (`validate-sessions.js` passes all sessions with 0 `undefined`, `build-html.js` passes `node -c` and `validateHtmlAttributes()`, Tailwind v4 compiles `output.css`).
   - `npm run bug1` (Semester hubs) / `npm test` (Teachers Hub) exits `0` with 0 errors.
   - Zero `rounded-(3xl|2xl|xl|lg|md|sm|full)` tokens remain in `class="..."` or `.className`.
   - Zero decorative/flag emojis remain, and standalone sub-pages (`admin.html`, `immersion.html`) match the `.textured-surface` dot-matrix rule.
   - Zero `indigo-*`, `purple-*`, `orange-*`, `bg-blue-600/700`, heavy dark content blocks, or decorative `bg-emerald-400/500` status dots remain inside workspace pages.
   - Zero `DIGITAL WORKSHEET`, `How to Use This Platform`, lesson-header corner thumbnails, `My Notes` (`modal-tab-notepad`), `GSEA 2027 Refonte` (`modal-tab-admin-refonte`), or `TOEIC` / `TOEIC Practice` (`modal-tab-toeic-guide`, `modal-tab-toeic`) tab buttons remain in semester hubs.
   - `package:scorm` and `package:moodle` verify 100% of `imsmanifest.xml` files on disk and sign `CHECKSUMS.sha256`.

---

## 7. Classroom Dynamism, Session Variation & Natural Register

*(Applies to Semester 1 Modules 2–3, and all modules in Semesters 2 & 3.)*

- **Movement & Physical Dynamism:** Every 2-hour session must include at least **one active movement or board-based task** — e.g., whiteboard sketching & labeling relays, stand-up mingle/speed-briefings, rotating group stations (gallery walks), corner opinion debates, or live team simulations — so students are not seated for the full block.
- **Discussion-First Energy:** Prioritise genuine spoken discussion, negotiation, and peer challenge over silent written drills. Written tasks (short gap-fills, checklists, notes) stay compact and feed directly into speaking.
- **Session-to-Session Variation:** No two consecutive sessions in the same module may reuse the exact same activity sequence or game mechanic. Rotate formats across a module (e.g., *Board Drawing & Taboo* → *Rotating Stations / Gallery Walk* → *Live Crisis Role-Play* → *Team Debate or Pitch*).
- **Natural, Non-Academic English:** Write all lesson plans, instructions, prompts, and PDF worksheets in natural, everyday B1/B2 English — never stiff, overly technical, or academic prose.
  - **Contractions encouraged** (*it's, don't, you'll, won't, can't*).
  - **Everyday phrasal verbs encouraged** (*run through, set up, break down, figure out, cut down, back up, check out*).
  - Keep essential aviation terms where students need them, explained simply in context.
  - **Prohibited Buzzword / Training Labels:** Never use `"Language Clinic"`, `"Speaking Clinic"`, `"Grammar Clinic"`, `"Pronunciation Clinic"`, `"Clinic"`, `"Drill(s)"`, `"Bootcamp"`, or `"Lab"` across any worksheets, lesson plans, or UI. Always use plain, natural terms instead (`"Language Practice"`, `"Speaking Practice"`, `"Practice"`, `"Useful Phrases"`).
