# CLAUDE.md

Standing rules for every session in this repo. Read `HANDOVER.md` first. Update it before you stop, in the same commit as the work. Round history and the session log are in `HISTORY.md`.

## What this is
"The Last Commit", the farewell programme website for CSE Batch 57 (Sections A to G), Department of CSE, Metropolitan University, Sylhet.
- Live: https://mucse57.com (Vercel, since 2026-12-05). `www.mucse57.com` and the old Netlify address https://lastcommit.netlify.app forward to it. Keep the Netlify site connected to the repo: its `netlify.toml` redirect keeps links already shared on Facebook working.
- Readers: batchmates opening the link from Facebook on phones; many are not native English speakers.
- Phase: **fine-tuning**. The owner approved all design, content and section design on 2026-12-03 (baseline `1829757`; fine-tune rounds 3 and 4 were owner requests and are part of it, so the live site is the target). Keep changes small. Do not restructure sections or change the section order, colours, palette, fonts, layouts, intro or approved copy unless the owner asks for that exact change. See HANDOVER.md, "Fine-tuning phase".

## Scope
- Frontend only. A static site. No backend, database, API, serverless functions, auth, CMS or env vars.
- Registration and payment are handled by organisers by hand. The site only shows information and links to the Google Form.
- Not commercial. No sales or urgency tactics.

## Stack and commands
Vite + React + TypeScript (pinned ~6.0) + Tailwind CSS v4. Motion: GSAP (ScrollTrigger, SplitText) with `@gsap/react`, Lenis smooth scroll, and one raw WebGL2 shader (no Three.js). Hosted on Vercel.

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the built site |
| `npm run lint` | ESLint, zero warnings allowed |
| `npm run images` | Regenerate `public/images/` from `assets/` (run by hand, not in the build) |

All scripts must stay cross-platform (the owner uses Windows). Use plain Node, no shell-specific syntax.

**Deploy = push to `main`.** The Vercel project `mu-cse-57` is connected to the GitHub repo `tanim-mishkat/Farewell_CSE_57` and builds every push to `main` (`npm run build`, publishes `dist/`). Branches and pull requests get Vercel preview deployments by default. There is no CLI deploy. So push only after lint, build and the checks in HANDOVER.md "How to verify a change" pass. Only the owner pushes to `main`. A collaborator pushes a branch and opens a pull request; the owner's merge deploys it (see CONTRIBUTING.md).

## Where things live
- **All editable content**: `src/data/site.ts` (dates, fee, payment details, schedule, kit, FAQ, contacts, links, SEO). Components never hard-code content.
- **Placeholders**: unknown values are written as `{Like this}`. `isPlaceholder()` in `src/lib/placeholder.ts` hides copy buttons and links for them. Replace the string to fill a gap.
- **Committee photos**: each `member()` may take a square portrait (`photo`); without one, `Avatar.tsx` shows initials. Only add photos the person or the owner supplied.
- **Committee layout** (`Committee.tsx`, `src/components/committee/`): below `lg` team tabs (`TeamTabs.tsx`: chip row, one panel per team); from `lg` a people wall (`PeopleWall.tsx`: each person once, team filter fades the others). Chosen with `useMediaQuery`, only one renders. Team chips and the people on the wall are sorted alphabetically; members inside a team panel keep the organisers' order (owner, 2026-12-08).
- **Phone numbers**: the section CRs show phone numbers only on the CR page, and the bus drivers show theirs on the Venue bus cards (owner, 2026-12-29). Nobody else. Always render them with `src/components/Phone.tsx` (tap-to-call `tel:+88...`, placeholder-aware). Store them as 11-digit strings, e.g. `'01314728637'`. The committee shows names and sections only.
- **CR page** (`/cr-information/`): a third Vite entry, `cr-information/index.html` + `src/cr/`. It shows `CrCards` and is the only place CR phone numbers appear. It is `noindex`, left out of the sitemap and `llms.txt`, and its `<noscript>` text has no names or numbers. It must not import GSAP; it calls `useSmoothScroll()`. The home page links to it from Register's Cash step, the FAQ lead and the footer. Its words are `site.crPage`.
- **Photo card page** (`/card/`): a second Vite entry, `card/index.html` + `src/card/`. The home page leads to it from its own section (`CardSection.tsx`), which draws two sample cards off screen into `<img>` tags (no canvas in the page). Each sample shows an Open Peeps avatar (CC0 illustration, owner request 2026-12-05) in place of a photo. The card is drawn on a canvas in the browser; the visitor's photo never leaves their phone. Its words change by date (`src/lib/cardPhase.ts`, text in `site.card`). It must not import GSAP; it has smooth scroll like every page, through `useSmoothScroll()` (owner, 2026-12-05). Tapping the empty photo frame opens the photo picker. Only the photo frame drags the photo: a transparent overlay placed from `photoFrame()` in `draw.ts` takes the touch, so a touch elsewhere scrolls the page. The lively touches (float, pops, step badges, confetti) are CSS in `src/card/card.css` and stop under reduced motion.
- **Images**: originals in `assets/` (names and sources in `assets/README.md`), optimised WebP copies in `public/images/` (made by `scripts/optimize-images.mjs`). The site shows only the copies, and the build does not make them: after adding or replacing an original, update the script and `site.ts`, run `npm run images`, and give replaced images a new file name (`/images/*` is cached). Steps: README "Change images".
- **Styles**: Tailwind tokens and keyframes in `src/index.css`.
- **Search and AI crawlers**: `src/lib/crawl.ts` builds, from `site.ts`, the JSON-LD (WebSite, Event, FAQPage), the `<noscript>` fact sheet (crawlers that do not run JavaScript read it; visitors with JavaScript never see it) and `/llms.txt`; `vite.config.ts` injects them and writes `robots.txt` and `sitemap.xml`. Edit content in `site.ts` only. Personal phone numbers stay out of them.
- **Headers and redirects**: response headers (caching, security) are in `vercel.json` at the repo root. `netlify.toml` only forwards the old Netlify address to mucse57.com.
- **Motion**: plugins registered once in `src/lib/gsap.ts`; smooth scroll in `src/hooks/useSmoothScroll.ts`, which every page calls once (`useSmoothScroll()`); the home page passes `gsapScrollClock` from `src/lib/gsap.ts`, so Lenis runs on the GSAP ticker and updates ScrollTrigger; hero shader in `src/components/fx/WaveField.tsx`.

## Assets rule
Never edit or delete the originals in `assets/`. Names are descriptive, with a group prefix (`art-`, `banner-`, `brand-`, `kit-`, `photo-`, `poster-`); keep the pattern for new files and list them in `assets/README.md`. Make optimised copies with the image script. No photos of people unless the owner supplies them. The two card sample avatars are CC0 illustrations, not photos (owner request, 2026-12-05). Gallery images switch to eager once the gallery is near (`useNearView`), because lazy images in an overflow-clipped row never load until they enter the clip.

## Facts
- Never invent facts. Use only what the organisers gave (see HANDOVER.md, "Source of truth"). If something is unknown, use a `{placeholder}` or leave the section out.
- If a source contradicts itself (two numbers for one person), do not pick one: use a `{placeholder}`, add a row to "Waiting on organisers", and tell the owner.
- Dates are ISO strings with `+06:00`, always shown in Asia/Dhaka time.
- One home per fact. Each fact appears in one section only: date and venue in the hero (the hours are in the Schedule, owner 2026-12-08); exact spot and buses in Venue; fee and deadline in Register (the Numbers band also shows the fee as a stat). The FAQ may answer anything. Deliberate echoes: the footer names the date and the sign-off row names the department, university and city; Venue names the campus. Do not repeat them anywhere else. The hero countdown counts to the registration deadline until it closes, then to the programme (owner, 2026-12-08).
- The Facebook page is the only social channel. No group, no Instagram. The footer credits link to the three builders' personal Facebook profiles; that is attribution, not a channel.

## Design rules (short)
Approved and final (owner, 2026-12-03): premium, smooth, award-level feel, with more colour. No plain white page background. The rules below describe the approved site; keep them.
- Palette, from the posters and logo (paper is a warm neutral for light cards): ink `#16164A`, night `#0F0F38`, blue `#014EB8`, periwinkle `#4B6DCE` (light `#A9B9F2` for small text on night), yellow `#FECD06`, paper `#F6F3EC`, sky `#E2EDFF`, slate `#55566C`. Yellow is never text on light backgrounds. Butter, mist, lilac and green were removed.
- The page is night. Night sections (ticker, numbers, schedule, posters, footer) are the page itself; the coloured sections are cards with rounded tops (`card-top`). Section order and colours: Hero sky, Ticker night, About yellow, Numbers night, Included paper, Register blue, Card yellow (photo card, collaborator request 2026-12-04), Schedule night, Gallery paper (section photos, `#gallery`), Posters night (`#posters`), Venue sky (wash), Committee blue (own card, wash, negative campus drawing), FAQ paper (wash), Footer night, all the way down: the "Designed and developed by" credits (three people, each name linked to their Facebook profile), then the sign-off row (white CSE 57 logo, "© 2026 CSE Batch 57", department line), with the English university logo as a faint full-width backdrop behind them (collaborator request 2026-12-04; it replaced the round-4 full-strength logo and "Built by CSE 57"). No paper panel and no Bangla line (owner, round 4).
- The hero is sky (light blue) and centred, with ink text and the campus drawing in full colour. The header is ink over the hero and turns to a solid sky bar after the first scroll (owner, 2026-12-05). Desktop nav links are pills that turn yellow with ink text on hover (never white text on yellow). Below `lg` (64rem) the logo is centred, the menu button is on the right and there is no Register button. The menu is the full-screen `MobileMenu.tsx` dialog.
- Buttons: `.btn-yellow` is the primary; `.btn-outline` the secondary; `.btn-primary` and `.btn-ink` turn yellow with ink text on hover (`.btn-ink` on a yellow section turns white); text links use `.link`.
- Fonts: Mona Sans Variable for display and body (headings weight 600 to 800, tight letter-spacing), Instrument Serif italic (a few accent words only), Geist Mono (git-style labels and lines).
- Terminal-style kickers (`cd ./about`) above section titles; the git theme stays light.
- Avoid: glassmorphism, glow, emoji icons, gradient text, heavy shadows. Soft colour washes are allowed only through `Flow.tsx` (owner request, round 4). One exception: the intro's sword-slash sparkle (a soft white halo and band), because the owner asked for a "starlight sparkle" and plain white does not show on yellow.
- One WebGL shader (`fx/WaveField.tsx`). The hero's canvas starts once the title has settled, and pauses off screen. The intro has its own canvas while it runs and releases it at the end. Never add a third.

## Motion rules
- Set up animations with `useGSAP` + `gsap.matchMedia()` using `MOTION` from `src/lib/gsap.ts`, so reduced motion turns them off.
- Below-the-fold sections set up only when near the viewport (`useNearView`), to keep the first load light.
- Split text only when it is about to animate, and `revert()` it when done. Use `aria: 'none'` when splitting a paragraph.
- Intro (`Intro.tsx`, once per browser session): yellow screen, the farewell sticker pops in, then it waits up to 5 s for a tap before the sword slash splits the screen. App phases are `intro` > `armed` > `reveal` > `done`. The hero splits its title only when `armed`: until then the title paints whole under the cover, so it counts for LCP. Do not split it at mount again. No word masks: each letter is clipped with its own `clipPath`, and the title has `font-kerning: none`, so `revert()` moves nothing.
- Sound: only the intro swish, synthesized in `src/lib/swish.ts` (no audio files). Browsers block sound until a tap, so create the `AudioContext` only inside a tap or key handler (`unlockAudio()`), never on load: a context made without a gesture logs an autoplay warning.
- Anything that changes page height (the kit pin) is created at mount, never lazily, or anchor jumps land in the wrong place. The kit pins on every width; keep `pinSpacing: true` (its parent is a flex box).
- Scroll-velocity effects use one `gsap.quickTo` and a reusable `delayedCall`. Never create a tween on every scroll frame.
- State set from the scroll position in a ScrollTrigger `onUpdate` must be set again in `onRefresh`: `refresh()` scrolls to 0 while it measures (the header bar went clear).
- An image with `mix-blend-mode` must be animated itself; a transformed or faded wrapper breaks the blend (white box).
- No pause buttons. This is an owner decision (2026-12-03) that overrides the earlier WCAG 2.2.2 rule. Do not add them back unless the owner asks. The mitigations: mouse hover pauses the ticker and poster wall, press and hold pauses the numbers marquee, the poster wall, ticker and numbers row stop off screen, and reduced motion stops all motion.
- CSS marquees: set `--animate-marquee` in an `@theme inline` block (a theme variable that points at another variable does not work per element). Set speed per element with `[--marquee-duration:Ns]`. Each track holds two identical halves; the second is `.loop-copy` (aria-hidden). No padding or gap; use right margins on cards. Under reduced motion the copies hide and the rows scroll by hand.
- After motion changes, run Lighthouse mobile 3 times and take the median. Baseline (after fine-tune round 4, clean servers, 6 interleaved rounds): performance median 63 (the round-3 build read 68 in the same rounds; 74 when it shipped on a quieter machine), accessibility, best practices and SEO 100. Always compare against the previous build in the same rounds, not against an old number. Do not let any of them drop; accessibility must stay 100. The owner's Console Ninja extension hooks Vite servers started in the project folder: there, performance reads lower and best practices 96. For a fair A/B, serve both builds from outside it (see HANDOVER.md, Lessons learned).
- The `**` highlight sweeps with `animation-timeline: view()`. Wrap such text on light sections in `overflow-clip`, never `overflow-hidden`: a scroll container captures the timeline and the sweep stops following the page.
- `Flow.tsx` (the Venue, Committee and FAQ washes, and the sky wash on the photo card page, owner request 2026-12-05): CSS only, never a canvas. Animate transform only. Runs only while on screen (`data-on`). Static and spread out under reduced motion. Keep the alpha caps in `index.css`: they hold text contrast.
- Back to top (`BackToTop.tsx`): bottom right, below the menu. It is shown after the first screen and hidden while Register or the footer is on screen, so it never covers the Register Copy buttons or the footer form button (owner, 2026-12-08). It compares the scroll position against the start and end of those two sections, set again in `onRefresh`. The footer sign-off row keeps its bottom room. On the old Netlify site, its free-plan badge could sit in the same corner; the owner said to ignore it (2026-12-03). The Vercel site shows no badge (2026-12-04).
- The Venue bus direction tabs ("To campus", "Return") are a segmented control: one ink thumb (`.seg-thumb`) slides with `transform` only, with no per-tab backgrounds. Off under reduced motion (owner, 2026-12-05).

## Writing rules (short)
- Simple, common words. Short sentences. One idea per sentence.
- Descriptive copy is in the third person ("The Last Commit is..."). Never "we" or "our". Instructions may address the reader ("Pay the fee").
- No slogans, no fluff, no em dashes, no urgency lines.
- Sentence case. Plain text only (no Unicode bold letters).
- Key details: wrap one or two per paragraph in `**text**`. `Rich.tsx` (or `Value.tsx`) shows them as a highlight. Use it only in strings those components render. Never mark `meta`, `ticker`, `about.statement`, headings, schedule or kit strings.

## Session workflow
- Start with HANDOVER.md ("Start here", then "Next steps" item 2, "Resume here"). It also has the organiser facts, decisions, architecture and lessons learned.
- Commit in small steps with conventional messages (feat:, fix:, chore:, docs:). Update HANDOVER.md in the same commit as the work.
- Ask before every push to `main`: commit locally, say what changed, and push only after the owner says yes. One yes covers one push.
- The owner often types by voice; read intent over spelling, and confirm only when a fact would change.
- Revert temporary test edits (e.g. a changed `closesAt`) before committing, and check `git diff` for them. Registration closed on 2026-12-15: a future `closesAt` pushed to `main` reopens it on the live site, with the payment numbers and form links.

## Code rules
- Small focused components, clear names, no dead or commented-out code.
- On phones Tailwind's `hover:` never applies, but plain `:hover` rules in `index.css` still stick after a tap. A utility that must beat such a rule uses `[&:hover]:`.
- No state libraries or UI kits. GSAP and Lenis are the animation stack; do not add others (no Three.js unless a real 3D need appears).
- Accessible: semantic HTML, keyboard support, visible focus, alt text, good contrast.
- Dialogs (the phone menu): while open, make the page siblings `inert` (skip ones already inert) and trap Tab. Restore focus only after `inert` is lifted: `focus()` on an inert element fails silently.
