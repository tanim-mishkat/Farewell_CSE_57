# CLAUDE.md

Standing rules for every session in this repo. Read `HANDOVER.md` first. Update it before you stop, in the same commit as the work.

## What this is
"The Last Commit", the farewell programme website for CSE Batch 57 (Sections A to G), Department of CSE, Metropolitan University, Sylhet.

## Scope
- Frontend only. A static site. No backend, database, API, serverless functions, auth, CMS or env vars.
- Registration and payment are handled by organisers by hand. The site only shows information and links to the Google Form.
- Not commercial. No sales or urgency tactics.

## Stack and commands
Vite + React + TypeScript (pinned ~6.0) + Tailwind CSS v4. Hosted on Netlify (free tier).

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the built site |
| `npm run lint` | ESLint, zero warnings allowed |
| `npm run images` | Regenerate `public/images/` from `assets/` (run by hand, not in the build) |

All scripts must stay cross-platform (the owner uses Windows). Use plain Node, no shell-specific syntax.

## Where things live
- **All editable content**: `src/data/site.ts` (dates, fee, payment details, schedule, kit, FAQ, contacts, links, SEO). Components never hard-code content.
- **Placeholders**: unknown values are written as `{Like this}`. `isPlaceholder()` in `src/lib/placeholder.ts` hides copy buttons and links for them. Replace the string to fill a gap.
- **Images**: originals in `assets/`, optimised WebP copies in `public/images/` (made by `scripts/optimize-images.mjs`).
- **Styles**: Tailwind tokens and keyframes in `src/index.css`.

## Assets rule
Never edit, rename or delete anything in `assets/`. Make optimised copies with the image script.

## Facts
- Never invent facts. Use only what the organisers gave (see HANDOVER.md, Decisions). If something is unknown, use a `{placeholder}` or leave the section out.
- Dates are ISO strings with `+06:00`, always shown in Asia/Dhaka time.

## Design rules (short)
- Palette from our posters: ink `#16164A`, blue `#014EB8`, yellow `#FECD06`, sky `#EAF2FC`, slate `#55566C`, white. Yellow is never text on white.
- Fonts: Saira (display, wide and heavy), Atkinson Hyperlegible Next (body), system mono only for git-style lines.
- Calm and clean. Strong type, whitespace, left-aligned asymmetric grid.
- Avoid: purple/blue gradients, blobs, glassmorphism, glow, emoji icons, icon-in-a-circle grids, identical three-card sections, gradient text, heavy shadows, pill badges, all-caps eyebrow labels.
- Hover changes colour or underline only. No scale, tilt, bounce or glow.
- Animations under 600 ms, purposeful, and off under `prefers-reduced-motion`.

## Writing rules (short)
- Simple, common words. Short sentences. One idea per sentence.
- No slogans, no fluff, no em dashes, no urgency lines.
- Sentence case. Plain text only (no Unicode bold letters).

## Code rules
- Small focused components, clear names, no dead or commented-out code.
- No state libraries, UI kits or animation libraries without a strong reason.
- Accessible: semantic HTML, keyboard support, visible focus, alt text, good contrast.
