# IENAC_1_aviation — ENAC V2 Gold Standard Design & Engineering Rules

All work in this repository must follow the **ENAC V2 Gold Standard** documented in `V2_DESIGN_SYSTEM_RULES.md` at the repository root with zero deviation:

- **Unified ENAC Sky Blue Palette:** Primary accent `#009FE3`, hover `#0284c7`, active `#0369a1`, soft sky tint `#f0f9ff` (`bg-sky-50`, `border-sky-200`). Prohibited: `indigo-*`, `purple-*`, `orange-*`, `bg-blue-600/700`, `#ea580c`, `#c2410c`, decorative green dots (`bg-emerald-400/500`), and heavy dark `bg-slate-900` content blocks inside white workspace pages.
- **Typography:** Self-hosted `IBM Plex Sans` (`400, 500, 600, 700`) and `IBM Plex Mono` (`400, 500, 600`) in `./fonts/*.woff2`. Use `font-bold` / `font-semibold` only (never `font-black` or `font-extrabold`).
- **Sharp Geometry & Restraint:** `rounded-none` / `border-radius: 0` everywhere, crisp `1px` borders (`border-slate-200`, `border-slate-300`), zero drop shadows (only `.moodle-deck-canvas` carries `shadow-sm`), zero hover lifts/scales/`animate-pulse`/`backdrop-blur-*`, and zero decorative or flag emojis.
- **Hub Chrome & Inline Workspaces:** `.textured-surface` dot-matrix on header & footer only, `Program Hub` button on ribbon right, flat `w-60` left sidebar, inline 4-tab workspace (`Lesson Content | Vocabulary | Additional Materials | Assessment Criteria`), and V2 Lightweight A4 PDF worksheets.
