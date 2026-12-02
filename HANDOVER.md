# HANDOVER

## Project
Static one-page website for "The Last Commit", the CSE Batch 57 farewell programme at Metropolitan University, Sylhet.
It shows the facts and links to the Google Form. No backend.

## Last updated
2026-12-03, last commit: 99fde05 (pushed to origin/main)

## Current status
Site complete, reviewed and pushed. Waiting for the owner to log in to Netlify so the preview can be deployed.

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
- [x] Checked: lint and build clean; 1280 / 767 / 532 / 360 px layouts; copy to clipboard; reference builder; FAQ by keyboard; mobile menu; form links open new tab with rel; closed state (date faked, then reverted); no console errors

## Next steps
1. **Resume here:** owner runs `npx netlify-cli login` once. Then `npm run build` and `npx netlify-cli deploy --prod --no-build --dir dist --site-name the-last-commit-cse57`. Read the printed URL; if it differs, set `site.meta.url`, rebuild, redeploy, commit.
2. After deploy: test the link in the Facebook Sharing Debugger and on a phone.
3. Fill placeholders in src/data/site.ts as organisers send them (see Waiting on organisers).
4. When the custom domain is ready: add it in Netlify, set `site.meta.url`, rebuild, redeploy.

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
| Palette | Poster set: yellow `#FECD06` + royal blue `#014EB8`, navy `#16164A` ink, sky `#EAF2FC`, slate `#55566C` | Owner chose the poster palette; navy from the logo keeps text readable |
| Fonts | Saira (display, wide), Atkinson Hyperlegible Next (body), system mono for git lines | Saira matches the CSE57 wordmark; Atkinson is very legible for non-native readers |
| Stack | Vite + React + TS ~6.0.3 + Tailwind v4, no animation library | Owner's default; TS pinned because typescript-eslint needs <6.1 |
| Host | Netlify, platform subdomain for now | Free, auto-detects Vite, drag-and-drop fallback |
| Domain | `the-last-commit-cse57.netlify.app` (or nearest free name), custom domain later | Owner will buy a domain later |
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
| Animations | Word reveal on H1, yellow sweep on "Commit", rolling countdown digits, heading reveal on scroll | Short, purposeful, off under reduced motion |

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
- Chrome cannot shrink below ~532px, so 360px was tested in a same-origin iframe.
- Reduced motion was checked by CSS review only; owner should test with Windows animation effects off.

## Key files
- `src/data/site.ts`: all content (key dates and fee at the top)
- `src/data/types.ts`: content types
- `src/lib/format.ts`: Dhaka-time date, time and fee formatting
- `src/lib/event.ts`: event phase, registration open check, countdown split
- `src/lib/placeholder.ts`: {placeholder} detection
- `vite.config.ts`: SEO and link-preview tags from site.ts
- `src/components/`: one component per section
- `src/index.css`: tokens, keyframes, reduced motion
- `scripts/optimize-images.mjs`: image pipeline
- `assets/`: originals (never edit)
- `public/images/`: generated images

## Session log
- 2026-12-03: Inventory, reference study, Q&A, plan approved, git init, handover docs.
- 2026-12-03: Built the full site, image pipeline, SEO; browser checks at 4 widths; Lighthouse; reviewer pass and fixes; README; pushed to main.
