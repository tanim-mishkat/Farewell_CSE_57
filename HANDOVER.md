# HANDOVER

## Project
Static one-page website for "The Last Commit", the CSE Batch 57 farewell programme at Metropolitan University, Sylhet.
It shows the facts and links to the Google Form. No backend.

## Last updated
2026-12-03, last commit: a6cf0aa (URL fix on top)

## Current status
Live at https://lastcommit.netlify.app. Netlify project `lastcommit` deploys from GitHub on every push to `main`. Waiting on organiser content.

## Done
- [x] Asset inventory and reference study (mucsefest.com)
- [x] Questions answered by the owner, plan approved
- [x] Git repo initialised on `main`, remote `origin` set
- [x] HANDOVER.md and CLAUDE.md
- [x] Original assets committed
- [x] Hand-written scaffold (Vite 8, React 19, TS 6.0, Tailwind 4.3, ESLint 10); lint and build pass
- [x] scripts/optimize-images.mjs: WebP copies, kit crops, SVG photo frame mockup, favicons, og-image.jpg
- [x] Content model: src/data/site.ts (+ types.ts), helpers in src/lib, hooks in src/hooks, tokens in src/index.css
- [x] All sections built: Header, Hero, Countdown, Ticker, About, Included, Register (reference builder, copy buttons, closed state), Schedule, Gallery, Venue, Committee, FAQ, Footer
- [x] SEO: meta and OG tags injected from site.ts by a plugin in vite.config.ts; favicons; robots.txt
- [x] Reviewer pass: 6 bugs fixed (footer cash note, scrollspy, ticker gap, Escape focus, countdown rounding, clipboard fallback) plus nits; re-review clean after a focus-ring fix
- [x] Ticker pause button (WCAG 2.2.2); hero image preload; noscript from site.ts
- [x] README.md (run, edit content, images, extend or close registration, Netlify deploy)
- [x] Lighthouse mobile: performance 94, accessibility 100, best practices 100, SEO 100 (before the preload was added)
- [x] Pushed to origin/main
- [x] Deployed: owner connected the repo to Netlify (project `lastcommit`); `site.meta.url` set to https://lastcommit.netlify.app so canonical and link-preview tags point at the live site
- [x] Premium redesign (owner request): Lenis smooth scroll, GSAP ScrollTrigger and SplitText, WebGL2 wave-line hero shader, intro once per visit, coloured stacked sections, new fonts
- [x] New sections: numbers band, pinned horizontal kit gallery (desktop) / swipe carousel (phone), bento inclusions, scroll-drawn schedule graph, velocity poster wall, bus route line, giant footer
- [x] About rewritten in the third person as a quick introduction; "our" removed from all copy
- [x] Hero shows "Registration open until 15 December 2026, 11:59 PM"
- [x] Performance work: lazy animation setup near the viewport, shader at idle with parallel compile, consolidated scroll triggers, smaller font file
- [x] Reviewer pass on the redesign: kit pin now created at mount (anchor jumps land correctly), poster wall gets a pause button and stops off screen, Lenis uses scroll-margin only (anchors land 80px down), scroll-velocity tweens no longer pile up, hero survives reduced-motion toggles, header state after closing the menu, footer descenders, reduced-motion fallbacks for the ticker and kit row
- [x] Checked in Chrome: all nav and hero anchor jumps land at 80px with the pin present; poster pause and off-screen pause; Lighthouse mobile median: performance about 65, accessibility 100, best practices 100, SEO 100
- [x] Checked: lint and build clean; 1280 / 767 / 532 / 360 px layouts; copy to clipboard; reference builder; FAQ by keyboard; mobile menu; form links open new tab with rel; closed state (date faked, then reverted); no console errors

## Next steps
1. **Resume here:** fill placeholders in src/data/site.ts as organisers send them (see Waiting on organisers), then push. Netlify deploys automatically.
2. Owner: paste https://lastcommit.netlify.app into the Facebook Sharing Debugger and click "Scrape Again" once, so Facebook caches the right preview.
3. Owner: open the live site on a real phone, and once with Windows animation effects off.
4. When the custom domain is ready: add it in Netlify, set `site.meta.url`, push.

## Decisions
| Topic | Decision | Reason |
|---|---|---|
| Payment reference | `farewell` + last 3 ID digits + section, e.g. `farewell190E` | Matches the announcement example; no symbols to type in wallet apps |
| Personal payment details | Show bKash (Ahmed), Nagad (Subroto) and the bank account | Owner confirmed both agreed |
| Search indexing | Allowed, no noindex | Owner's choice |
| Google Form | Button that opens a new tab | Works best in the Facebook in-app browser |
| T-shirt image | Asset (24), logo with cap | Owner confirmed it's the final print |
| Photo frame image | SVG frame mockup drawn by the image script, holding the CSE57 lockup | No real photo yet; swap later |
| Gallery | Every poster except (7) chicken (looks like a Disney character) and (9) duplicate of (8) | Owner's choice |
| Palette | Expanded poster palette: ink, night, blue, periwinkle, yellow, butter, sky, mist, lilac, slate (hex in CLAUDE.md) | Owner wanted more colour and no plain white background; every colour is sampled from the posters or logo |
| Fonts | Bricolage Grotesque (display, `wdth.css` file), Instrument Serif italic (accents), Geist (body), Geist Mono (labels) | Owner asked for more premium fonts; `wdth.css` keeps the display font 53 KB lighter than `standard.css` |
| Stack | Vite + React + TS ~6.0.3 + Tailwind v4 + GSAP 3.15 (ScrollTrigger, SplitText) + Lenis 1.3 | Owner asked for GSAP-style motion and smooth scroll; TS pinned because typescript-eslint needs <6.1 |
| WebGL | One raw WebGL2 fragment shader, no Three.js | Same visual for about 150 KB less JavaScript; matters for phones opening from Facebook |
| Kit pin | Created at mount, not lazily | The pin adds page height; anchor jumps computed before it existed landed about 1,400px short |
| Poster wall | Pause button, pauses on hover and off screen | WCAG 2.2.2: moving content needs a pause control |
| Intro | Short "git commit" intro, once per browser session, skipped under reduced motion | Premium entrance without repeating on every visit |
| Host | Netlify, platform subdomain for now | Free, auto-detects Vite, drag-and-drop fallback |
| Domain | https://lastcommit.netlify.app, custom domain later | Owner created the Netlify project and connected GitHub; any push to `main` deploys |
| Raw assets | Committed to git | Small (~9.6 MB); lets anyone re-run the image script |
| Programme time | 9 Jan 2027, 12:00 PM to 8:00 PM (+06:00) | Owner |
| Venue | Metropolitan University campus | Owner |
| Schedule | 7 dummy segments, shown as a draft | Owner: real itinerary later |
| Buses | Pickup points: Humayun Roshid Chottor, Tilagor, Noyashorok, Rikabi Bazar, Subhanigat, Madina Market. Times `{time}` | Owner; spellings kept as given |
| Unknown content | `{curly}` placeholders, visibly styled | Owner wants to see what's missing |
| Credit | "Built by CSE 57" | Owner said "CSCV27", read as a dictation slip for CSE 57 |
| Hero | "The Last Commit" and "CSE 57 Farewell Programme" both large | Owner |
| Reviewer findings 7 to 12 | Kept as written | All stated in the owner's brief: wallets are "(Personal)", audience is graduating Batch 57 A to G, the reference is for bKash and Nagad, the form is due before the deadline, cash goes through CRs, the university gives the farewell |
| site.ts imports formatters | Kept | The FAQ deadline and description date follow the key dates automatically |
| Hero image sizes | Stored on `site.images.campus.sizes` | Shared by the img tag and the preload tag, so they cannot drift |
| Animations | Hero char reveal and marker sweep, heading line reveals, About words darken on scroll, count-up numbers, pinned kit scroll, schedule and route lines draw with scroll, velocity marquees, magnetic buttons | Award-site feel; all inside gsap.matchMedia so reduced motion turns them off |
| About copy | Third person quick introduction: name, who can join, when, where | Owner: no "we" or "our" |

## Waiting on organisers
- Real schedule (times and items)
- Bus pickup times
- CR name and phone for Sections A to G (and their OK to publish)
- Organising committee names and roles
- Facebook page and group links
- How people learn their registration is confirmed (FAQ answer)
- Photo frame photo; batch or section photos
- Batch years ("2022-26" is on posters, not confirmed for text)
- Custom domain

## Known issues
- Lighthouse mobile performance median is about 65 (94 before the redesign). The cost is the motion system: first render, hero split, pinned kit section, intro. Options if a higher score matters: skip the intro on phones, or drop the pin on tablets. Accessibility, best practices and SEO are 100.
- Headless Chrome uses a software GPU, so the shader shows one still frame there; real phones animate it.
- Chrome cannot shrink below about 532 px, so phone widths are tested in a same-origin iframe.
- Reduced motion was checked by code review; owner should test with Windows animation effects off.

## Key files
- `src/data/site.ts`: all content (key dates and fee at the top)
- `src/data/types.ts`: content types
- `src/lib/format.ts`: Dhaka-time date, time and fee formatting
- `src/lib/event.ts`: event phase, registration open check, countdown split
- `src/lib/placeholder.ts`: {placeholder} detection
- `vite.config.ts`: SEO and link-preview tags from site.ts
- `src/lib/gsap.ts`: GSAP plugin registration and media queries
- `src/hooks/useSmoothScroll.ts`, `useNearView.ts`, `useMagnetic.ts`: Lenis, lazy animation setup, magnetic buttons
- `src/components/fx/WaveField.tsx`: hero WebGL shader
- `src/components/Intro.tsx`: once-per-visit intro
- `src/components/`: one component per section
- `src/index.css`: tokens, keyframes, reduced motion
- `scripts/optimize-images.mjs`: image pipeline
- `assets/`: originals (never edit)
- `public/images/`: generated images

## Session log
- 2026-12-03: Inventory, reference study, Q&A, plan approved, git init, handover docs.
- 2026-12-03: Built the full site, image pipeline, SEO; browser checks at 4 widths; Lighthouse; reviewer pass and fixes; README; pushed to main.
- 2026-12-03: Premium redesign on owner request (GSAP, Lenis, WebGL, colours, fonts, new sections); third-person About; performance pass.
- 2026-12-03: Owner deployed via Netlify + GitHub; site URL set to lastcommit.netlify.app; README deploy section rewritten.
