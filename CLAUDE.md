# CLAUDE.md

Standing rules for every session in this repo. Read `HANDOVER.md` first. Update it before you stop, in the same commit as the work.

## What this is
"The Last Commit", the farewell programme website for CSE Batch 57 (Sections A to G), Department of CSE, Metropolitan University, Sylhet.
- Live: https://lastcommit.netlify.app (keep this address until the owner buys a custom domain).
- Readers: batchmates opening the link from Facebook on phones; many are not native English speakers.

## Scope
- Frontend only. A static site. No backend, database, API, serverless functions, auth, CMS or env vars.
- Registration and payment are handled by organisers by hand. The site only shows information and links to the Google Form.
- Not commercial. No sales or urgency tactics.

## Stack and commands
Vite + React + TypeScript (pinned ~6.0) + Tailwind CSS v4. Motion: GSAP (ScrollTrigger, SplitText) with `@gsap/react`, Lenis smooth scroll, and one raw WebGL2 shader (no Three.js). Hosted on Netlify (free tier).

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the built site |
| `npm run lint` | ESLint, zero warnings allowed |
| `npm run images` | Regenerate `public/images/` from `assets/` (run by hand, not in the build) |

All scripts must stay cross-platform (the owner uses Windows). Use plain Node, no shell-specific syntax.

**Deploy = push to `main`.** The Netlify project `lastcommit` is connected to the GitHub repo and builds every push (`npm run build`, publishes `dist/`). There is no CLI deploy. So push only after lint, build and the checks in HANDOVER.md "How to verify a change" pass.

## Where things live
- **All editable content**: `src/data/site.ts` (dates, fee, payment details, schedule, kit, FAQ, contacts, links, SEO). Components never hard-code content.
- **Placeholders**: unknown values are written as `{Like this}`. `isPlaceholder()` in `src/lib/placeholder.ts` hides copy buttons and links for them. Replace the string to fill a gap.
- **Phone numbers**: always render with `src/components/Phone.tsx` (tap-to-call `tel:+88...`, placeholder-aware). Store them as 11-digit strings, e.g. `'01314728637'`.
- **Images**: originals in `assets/`, optimised WebP copies in `public/images/` (made by `scripts/optimize-images.mjs`).
- **Styles**: Tailwind tokens and keyframes in `src/index.css`.
- **Motion**: plugins registered once in `src/lib/gsap.ts`; smooth scroll in `src/hooks/useSmoothScroll.ts`; hero shader in `src/components/fx/WaveField.tsx`.

## Assets rule
Never edit, rename or delete anything in `assets/`. Make optimised copies with the image script.

## Facts
- Never invent facts. Use only what the organisers gave (see HANDOVER.md, "Source of truth"). If something is unknown, use a `{placeholder}` or leave the section out.
- If a source contradicts itself (two numbers for one person), do not pick one: use a `{placeholder}`, add a row to "Waiting on organisers", and tell the owner.
- Dates are ISO strings with `+06:00`, always shown in Asia/Dhaka time.

## Design rules (short)
Approved direction (owner, 2026-12-03): premium, smooth, award-site feel, with more colour. No plain white page background.
- Palette, all sampled from the posters and logo: ink `#16164A`, night `#0F0F38`, blue `#014EB8`, periwinkle `#4B6DCE` (light `#A9B9F2` for small text on night), yellow `#FECD06`, butter `#FFF5D1`, sky `#E2EDFF`, mist `#F4F7FF`, lilac `#ECEEFF`, slate `#55566C`. Yellow is never text on light backgrounds.
- Sections are coloured cards with rounded tops (`card-top`) stacked on the navy page.
- Fonts: Bricolage Grotesque (display, condensed via font-stretch), Instrument Serif italic (a few accent words only), Geist (body), Geist Mono (git-style labels and lines).
- Terminal-style kickers (`cd ./about`) above section titles; the git theme stays light.
- Avoid: glassmorphism, glow, emoji icons, gradient text, heavy shadows.
- One WebGL canvas only (the hero). It starts at idle and pauses off screen.

## Motion rules
- Set up animations with `useGSAP` + `gsap.matchMedia()` using `MOTION` / `DESKTOP_MOTION` from `src/lib/gsap.ts`, so reduced motion turns them off.
- Below-the-fold sections set up only when near the viewport (`useNearView`), to keep the first load light.
- Split text only when it is about to animate, and `revert()` it when done. Use `aria: 'none'` when splitting a paragraph.
- Anything that changes page height (the kit pin) is created at mount, never lazily, or anchor jumps land in the wrong place.
- Scroll-velocity effects use one `gsap.quickTo` and a reusable `delayedCall`. Never create a tween on every scroll frame.
- An image with `mix-blend-mode` must be animated itself; a transformed or faded wrapper breaks the blend (white box).
- Moving content needs a pause control (WCAG 2.2.2). The ticker and poster wall have one.
- After motion changes, run Lighthouse mobile 3 times and take the median. Baseline: performance about 65 to 70, accessibility, best practices and SEO 100. Do not let any of them drop; accessibility must stay 100. Locally, best practices reads 96 because of the owner's Console Ninja extension (see HANDOVER.md, Lessons learned); that is not a regression.

## Writing rules (short)
- Simple, common words. Short sentences. One idea per sentence.
- Descriptive copy is in the third person ("The Last Commit is..."). Never "we" or "our". Instructions may address the reader ("Pay the fee").
- No slogans, no fluff, no em dashes, no urgency lines.
- Sentence case. Plain text only (no Unicode bold letters).

## Session workflow
- Start with HANDOVER.md ("Start here", then "Next steps" item 1). It also has the organiser facts, decisions, architecture and lessons learned.
- Commit in small steps with conventional messages (feat:, fix:, chore:, docs:). Update HANDOVER.md in the same commit as the work.
- The owner often types by voice; read intent over spelling, and confirm only when a fact would change.
- Revert temporary test edits (e.g. `closesAt` in the past for the closed state) before committing, and check `git diff` for them. A wrong `closesAt` pushed to `main` closes registration on the live site.

## Code rules
- Small focused components, clear names, no dead or commented-out code.
- No state libraries or UI kits. GSAP and Lenis are the animation stack; do not add others (no Three.js unless a real 3D need appears).
- Accessible: semantic HTML, keyboard support, visible focus, alt text, good contrast.
