# IENAC_1_aviation — Design & Typography Rules

## 1. Corner Rounding & Surface Rules
- **Main page, `<body>`, and top header bar:** `rounded-none` (sharp 90-degree edges, running full-bleed `w-full` edge-to-edge across the viewport).
- **Layout structure:** Flat surfaces separated by crisp `1px` borders (`border-slate-200`, e.g., `border-r` on the sidebar). No floating `rounded-2xl` outer boxes over a grey canvas.
- **Inner content panels & cards:** `rounded-md` (6px) or `rounded-lg` (8px) maximum, using `1px` borders instead of `shadow-lg` drop shadows.
- **Buttons, tags & active states:** `rounded` (4px) or `rounded-md` (6px). Active sidebar item uses a clean left accent border (`border-l-2 border-[#ea580c]`) and bold text.
- **Unpublished sessions:** No `EMPTY`/`LIVE` pills; use reduced opacity (`opacity-50`) for unpublished items and a single, plain-text container for empty sessions (no circle icons, no duplicate cards).
- **No redundant chrome:** Single top header bar (`#1e293b` dark slate + `#ea580c` coral accent) with no orange square icon box, no duplicate sub-ribbons, and no deck pagination (`Previous`/`Next`) when the sidebar is always visible.

## 2. Typography & Text Layout
- **Font pairing (locally hosted `.woff2` in `./fonts/`):**
  - **Headings & body (`IBM Plex Sans`):** 400, 500, 600, 700.
  - **Metadata, session numbers & codes (`IBM Plex Mono`):** 400, 500, 600.
- **Scale, casing & spacing:**
  - **Main titles & sidebar items:** Sentence case with tight tracking (`tracking-tight`). Reserve uppercase strictly for `12px` (`text-xs`) monospace tags.
  - **Sidebar numbers:** Apply `tabular-nums` so session numbers (`00`–`05`) align vertically.
  - **Body prose width:** Constrain text blocks to `max-w-[65ch]` with `leading-relaxed`.
