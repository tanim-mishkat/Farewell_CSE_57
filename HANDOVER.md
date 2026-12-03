# HANDOVER

Live status of the project. A new session (or a person) should be able to resume from this file alone.
Update it after every milestone, in the same commit as the work. Overwrite the sections; append to the Session log.

## Start here (new session)
1. Read this file, then `CLAUDE.md` (standing rules).
2. Run `git log --oneline -5` and `git status` to confirm you are on `main` and in sync with `origin/main`.
3. Run `npm install`, then `npm run lint` and `npm run build`. Both must pass with zero warnings.
4. Go to **Next steps** below. Item 1 says exactly where to resume.

## Project
"The Last Commit" is the farewell programme website for CSE Batch 57 (Sections A to G), Department of CSE, Metropolitan University, Sylhet.
It is a static one-page site. It shows the facts and links to the organisers' Google Form. Registration and payment are handled by hand by the organisers. No backend.

- Live site: https://lastcommit.netlify.app
- Repo: https://github.com/tanim-mishkat/Farewell_CSE_57 (branch `main`)
- Hosting: Netlify project `lastcommit`, connected to the GitHub repo. **Every push to `main` deploys automatically** (build `npm run build`, publish `dist/`).

## Last updated
2026-12-03. Last code commit: `b643df5` (organiser content: final schedule, proposed buses, committee, section CRs, confirmed list, Facebook page). Docs-only commits follow it. Live site verified after that deploy.

## Current status
Complete and live. Registration is open until 15 December 2026, 11:59 PM (Dhaka) and closes on its own. The programme is on 9 January 2027.
- Content: almost all in. Still waiting on: one committee phone number, the Facebook group link, the final bus routes (see **Waiting on organisers**).
- Code: nothing broken or half-done. Three small improvements were offered to the owner and not yet approved (see **Next steps** item 2).

**Key dates that change the site by themselves (no deploy):**
| When (Dhaka) | What happens |
|---|---|
| 15 Dec 2026, 11:59 PM | Closed state: register steps, payments and form links hide; hero chip and ticker say closed; the confirmed-list link stays |
| 9 Jan 2027, 11:00 AM | Countdown changes to "Happening now" |
| 9 Jan 2027, 7:30 PM | Countdown changes to "Thank you, CSE 57" |

## Owner and working style
- The owner is a graduating CSE 57 student who built this with Claude. Windows + VS Code. Not deploying with the CLI: Netlify is connected to GitHub.
- Wants action, not long question rounds. Expects premium, award-site quality. Gave strong feedback twice:
  1. The first design was too white and too plain. Asked for colour, smoother motion, GSAP/WebGL, premium fonts, more creative sections.
  2. Copy must be third person. "We did this" in the About section was rejected. Never use "we" or "our".
- Often types by voice. Read intent, not spelling: "third breaker" meant third bracket, i.e. curly braces `{ }` for placeholders; "CSCV27" meant "CSE 57"; bus stop names now come from the organisers' transport plan (see Decisions).
- Said "no need to change url": keep the Netlify address `lastcommit.netlify.app`. (`site.meta.url` was set to match it, which is required for link previews.)
- Readers are mostly batchmates opening the link from Facebook on phones. Many are not native English speakers.
- The owner is on the organising committee and is the CR for Sections F and G, so they can confirm committee and CR facts directly.
- Sends organiser material as screenshots, photos of printed pages and PDFs, often with a short voice-typed note. Said "update the site" means: edit, verify, commit and push to `main` (which deploys).
- When a value is unknown, the owner prefers the name or label kept with a `{placeholder}` ("I'll fill in later") over leaving it out.

## Source of truth: organiser facts
Use exactly these. Never invent others. All of them live in `src/data/site.ts`.
The original source files (committee list PDF, programme plan screenshot, transport plan photo) were chat uploads and are **not in the repo**. A reviewer agent checked the transcription in `site.ts` at commit `b643df5` against them, digit by digit: treat that commit's data as the verified copy.
- Name: The Last Commit (CSE 57 Farewell Programme). The university is giving the batch a farewell after they finished the BSc in CSE.
- Who: graduating students of CSE Batch 57, Sections A to G.
- When and where: Saturday, 9 January 2027, 11:00 AM to 7:30 PM, Metropolitan University campus, Sylhet. Exact place: front area of the Academic Building and Extension Room-1 (source spells it "Extention").
- Organised by: students of the 57th batch.
- Fee: BDT 1,750. Payment window: 21 November to 15 December 2026, 11:59 PM, Asia/Dhaka.
- How to register: pay, then submit the transaction details through the Google Form (https://forms.gle/USXEQChahqJgLHnk7) before the deadline.
- Payment methods:
  - bKash (Personal): 01314728637 (Ahmed, 57E)
  - Nagad (Personal): 01312672210 (Subroto, 57E)
  - Bank: Islami Bank Bangladesh PLC, account title AHMED, account 20507776702282770, branch Agent Banking, routing 125270607
  - Cash: through your section CR
- Reference for bKash and Nagad: `farewell` + last 3 digits of ID + section, e.g. `farewell190E`.
- Included:
  - Kit: custom T-shirt for signing, water bottle, photo frame, keychain, chocolates and other souvenirs
  - Food: lunch, snacks and refreshments, a special 5-pound farewell cake
  - Celebration: cultural programme and special performances, full event decoration
  - Photography: individual, batch-wise and full batch group photos
  - Transport: dedicated university buses
- Programme plan (owner said final, although the document title says "Proposed"): 11:00 AM reporting and arrival; 11:20 AM farewell kit distribution; 12:00 PM sign-out segment; 1:30 PM prayer break; 2:00 PM lunch and food distribution; 3:00 PM formal segment (welcome, speeches and addresses by teachers and the administration); 4:00 PM photo session (individual, batch-wise and full batch group photos); 5:00 PM first university bus leaves; 5:30 PM cultural segment (performances by Batch 57 students and the CSE Society cultural team); 7:30 PM closing.
- Transport plan (proposed, not final; signed by the department head): to campus Bus 01, 02, 03 at 10:20 AM and Bus 04 at 2:00 PM; return Bus 01 at 5:00 PM, Bus 02 and 03 at 7:45 PM. Routes are in `buses` in site.ts.
- Committee: 12 teams with names, sections and phones, from the organisers' committee list (PDF). Owner said these are public details.
- Section CRs (owner): A Ihfaz Ahmed, B Aninda Paul Joy, C Mostafizur Rahman, D Mahinur Rahman Pamel, E Ahmed, F and G Md. Tanimur Rahman Mishkat. Phones come from the committee list.
- Confirmed payments: organisers add each participant to a Google Sheet after confirming their payment (`registration.confirmedListUrl`).
- Facebook page for updates: https://www.facebook.com/mucse57
- Owner confirmed Ahmed and Subroto agreed to their payment details being public.

## Done
**Foundation**
- [x] Asset inventory (27 WhatsApp JPEGs, all graphics, no real photos), reference study (mucsefest.com), Q&A with owner, plan approved
- [x] Git repo on `main`; handover docs; original `assets/` committed (never edited)
- [x] Hand-written Vite + React + TS + Tailwind scaffold (create-vite would have deleted `assets/`)
- [x] `scripts/optimize-images.mjs`: WebP copies at display sizes, kit crops, drawn photo-frame placeholder, favicons from the "57'" mark, 1200x630 JPEG OG image

**Version 1 (calm design)**
- [x] Typed content model in `src/data/site.ts`; Dhaka-time formatting; `{placeholder}` system
- [x] All sections, reference builder, copy buttons, rolling countdown, registration closed state, SEO tags from site.ts, robots.txt
- [x] Two reviewer passes, all real bugs fixed; Lighthouse mobile 94 / 100 / 100 / 100

**Version 2 (premium redesign, current)**
- [x] Lenis smooth scroll driven by the GSAP ticker; GSAP ScrollTrigger and SplitText via `@gsap/react`
- [x] WebGL2 wave-line shader in the hero (after the posters' line pattern); once-per-visit "git commit" intro
- [x] Expanded poster palette; every section a coloured card on a navy page; grain texture; new fonts
- [x] New sections: numbers band, pinned horizontal kit gallery (desktop) and swipe carousel (phone), bento inclusions, scroll-drawn schedule graph, velocity poster wall with pause, giant footer
- [x] About rewritten in the third person as a quick introduction; "our" removed everywhere; hero shows "Registration open until 15 December 2026, 11:59 PM"
- [x] Performance pass (lazy setup, idle shader, fewer triggers, lighter font file); accessibility back to 100
- [x] Reviewer pass on the redesign: 7 bugs fixed (anchor jumps, poster pause, double anchor offset, tween pile-up, hero after reduced-motion toggle, header state, footer descenders) plus reduced-motion fallbacks

**Deploy**
- [x] Owner connected the repo to Netlify (project `lastcommit`); `site.meta.url` set to https://lastcommit.netlify.app
- [x] Live site checked in Chrome: loads, no console errors, shader animates, fonts load, canonical and OG tags correct, OG image, robots.txt and hero image return 200

**Organiser content (2026-12-03)**
- [x] Final schedule (10 items, optional detail line); event now 11:00 AM to 7:30 PM; exact place on campus (`event.spot`)
- [x] Proposed bus routes as cards (4 to campus, 3 return), labelled as proposed, with a link to the Facebook page for updates
- [x] Organising committee: 12 teams with tap-to-call numbers (`Phone.tsx`)
- [x] Section CRs filled (all committee members; F and G share one CR)
- [x] Confirmed-payments sheet linked from Register (open and closed states) and the FAQ
- [x] Facebook page link in the footer; "Hours" stat shows 8.5 (count-up supports one decimal)
- [x] Reviewer pass: every committee entry, schedule item, bus route and URL checked against the sources

## Next steps
1. **Resume here:** no code work is in progress. Wait for the owner's next message. If it has organiser content, put it in `src/data/site.ts` (exact keys in **Waiting on organisers**). Then follow **How to verify a change**, update this file in the same commit, and push to `main`; Netlify deploys.
2. **Offered to the owner, not yet approved.** Do them only after a yes, except item (a): raise it again before 15 December, because that is when it shows.
   - (a) About section ignores the closed state: after 15 December its fact card still says "Register by 15 December 2026, 11:59 PM". Fix: pass `open` to `About` and drop or relabel that card (`about.facts` in site.ts, `About.tsx`).
   - (b) `index.html` has `<meta name="theme-color" content="#FFFFFF">`, so Android Chrome shows a white bar. Sky `#E2EDFF` matches the hero top. One line.
   - (c) The ticker keeps animating off screen (the poster wall pauses). Add the same `onToggle` off-screen pause as `Gallery.tsx`. Small performance win.
3. Questions for the owner, when they next send content (see **Waiting on organisers**): Shifat's correct number; whether a Facebook group exists; whether the bus routes are final; what the to-campus times mean.
4. Owner checks (not doable by Claude):
   - Paste https://lastcommit.netlify.app into the Facebook Sharing Debugger (https://developers.facebook.com/tools/debug/) and click "Scrape Again" once.
   - Open the live site on a real phone; tap a committee number to check it calls.
   - Open it once with Windows Settings > Accessibility > Visual effects > Animation effects off. Nothing should move; the ticker and poster rows should sit still and wrap or scroll by hand.
5. Optional, only if the owner asks: raise Lighthouse mobile performance (median 68 locally, see **Known issues**). Cheapest wins: skip the intro on phones; defer more of the hero setup until after first paint; render fewer poster images per row on phones; item 2(c). Re-measure with the median of 3 runs.
6. When a custom domain is bought: add it in Netlify Domain management, set `site.meta.url` in `src/data/site.ts`, push, then re-scrape in the Facebook debugger.
7. After the event (9 January 2027), any changes (real photos, thank-you copy, removing registration content) need owner content first.

## Waiting on organisers
| Missing | Where it goes in `src/data/site.ts` | Shown now as |
|---|---|---|
| Final bus routes and times | `buses.toCampus`, `buses.fromCampus`; when final, change `buses.note` | proposed routes, labelled "These routes are proposed." |
| What the to-campus times mean (does 10:20 AM mean the bus leaves its first stop?) | `buses.toCampus[].time`, or add a word to the card label | the time as given, no verb |
| Shifat Md. Muhtamim Rahman's phone: the list gives 01794517030 (Transport row) and 01795417030 (Invitation row) | both `'{phone}'` entries in `committee.teams` | `{phone}` |
| Facebook group link (only the page was given; delete the entry if there is no group) | `socials[1].url` | `{Facebook group link}` |
| Real photo frame photo | add to `assets/`, change `frameMockup()` in `scripts/optimize-images.mjs`, run `npm run images`; drop `note: 'Sample image'` | drawn mockup labelled "Sample image" |
| Batch or section photos | new gallery images (see README "Add a gallery poster") | not shown |
| Batch years ("2022-26" appears on posters) | not used in text until confirmed | omitted |
| Custom domain | `meta.url` | lastcommit.netlify.app |

## Decisions
| Topic | Decision | Reason |
|---|---|---|
| Scope | Static frontend only; no backend, database, API, env vars | Owner's brief; organisers verify payments by hand |
| Stack | Vite 8, React 19, TypeScript ~6.0.3, Tailwind 4.3, GSAP 3.15 (ScrollTrigger, SplitText) + `@gsap/react`, Lenis 1.3 | Owner's default stack; owner asked for GSAP-style motion; TS pinned because typescript-eslint needs <6.1 |
| WebGL | One raw WebGL2 fragment shader, no Three.js | Same look for about 150 KB less JS, for phones opening from Facebook |
| Fonts | Bricolage Grotesque (`wdth.css`), Instrument Serif italic, Geist, Geist Mono | Owner asked for premium fonts; `wdth.css` is 53 KB lighter than `standard.css` |
| Palette | ink `#16164A`, night `#0F0F38`, blue `#014EB8`, periwinkle `#4B6DCE` (light `#A9B9F2`), yellow `#FECD06`, butter `#FFF5D1`, sky `#E2EDFF`, mist `#F4F7FF`, lilac `#ECEEFF`, slate `#55566C` | Owner wanted more colour and no white page; all sampled from posters and logo |
| Layout | Coloured section cards with rounded tops on a navy page; terminal-style kickers (`cd ./about`) | Premium layered look; light git theme fits "The Last Commit" |
| Copy voice | Third person for description; imperative for instructions; simple words | Owner rejected first person; readers are non-native English speakers |
| Intro | Short "git commit" intro, once per browser session (`sessionStorage` key `tlc-intro-seen`), skipped under reduced motion | Premium entrance without repeating |
| Kit pin | Created at mount, not lazily | The pin adds about 1,400 px of page height; anchor jumps computed before it existed landed short |
| Moving content | Ticker and poster wall both have pause buttons; poster wall also pauses on hover and off screen | WCAG 2.2.2 |
| Anchors | Lenis `anchors: true`, `scroll-margin-top: 5rem` on every `[id]`; sections land 80 px below the top | Lenis already honours scroll-margin; adding an offset doubled it |
| Payment reference | `farewell` + last 3 ID digits + section, e.g. `farewell190E` | Matches the announcement example; no symbols for wallet apps |
| Payment details public | Show bKash, Nagad, bank | Owner confirmed both holders agreed |
| Search indexing | Allowed (no noindex); robots.txt allows all | Owner's choice |
| Google Form | Button opening a new tab (`rel="noopener noreferrer"`), not embedded | Works best in the Facebook in-app browser |
| T-shirt image | Asset (24), logo with cap | Owner: final print |
| Photo frame image | Drawn SVG mockup composited with the CSE57 lockup, labelled "Sample image" | No real photo yet |
| Gallery | Every poster except (7) chicken (looks like a Disney character) and (9) duplicate of (8) | Owner's choice; copyright caution |
| Placeholders | `{curly}` strings, shown in a dashed "to fill" style; copy buttons and links hidden for them | Owner wants gaps visible |
| Schedule | The organisers' plan, shown as final with no draft label; long items get a short detail line | Owner said the itinerary is final (the document title still says "Proposed") |
| Bus routes | Cards grouped "To campus" and "Return"; the campus stop is marked yellow by position (last or first); labelled as proposed | Routes are not final; readers scan for their own stop on a phone |
| Bus stop names | The organisers' spellings; where the document spells one place two ways, the first spelling is used everywhere (Temukhi, Shahidghah, Chouhatta); "Kazir Bazer" fixed to "Kazir Bazar" | One name per place, nothing invented. Replaces the owner's earlier list (Noyashorok and Subhanigat are not in the plan) |
| Committee | By team, 12 cards: name, section ("57E") and tap-to-call number; team names simplified ("Design", not "Desgin Coordinator") | Readers look for who handles what; owner said the numbers are public |
| Committee gaps | Shifat's two conflicting numbers become `{phone}`; Asad Rahman's blank phone under Stage and decoration reuses his Programme number | Never publish a number that may be wrong; same person in the same list |
| Section CRs | A Ihfaz Ahmed, B Aninda Paul Joy, C Mostafizur Rahman, D Mahinur Rahman Pamel, E Ahmed, F and G Md. Tanimur Rahman Mishkat; one row per section | Owner named them; phones come from the committee list |
| Phone links | `Phone.tsx` normalises to 01XXXXXXXXX and links `tel:+88...`; anything else shows as plain text | Numbers may later be typed as +880 or with spaces |
| Confirmed list | Google Sheet link in Register (also when closed) and the FAQ; one shared sentence (`registration.confirmedNote`) | People check it after paying, even after registration closes |
| Ticker transport item | "University buses to and from campus", no stop count | Routes are not final, so a count could go stale |
| Hours stat | Computed from `startsAt`/`endsAt` (8.5); the count-up keeps one decimal for non-whole numbers | Rounding would have shown 9, which is wrong |
| Credit | "Built by CSE 57" | Owner's choice (read "CSCV27" as CSE 57) |
| Host and domain | Netlify free tier, `lastcommit.netlify.app`, GitHub auto-deploy; custom domain later | Owner set it up; keep this address |
| Raw assets | Committed to git (about 9.6 MB) | Lets anyone re-run the image script |
| Content in site.ts | site.ts imports formatters so FAQ, description and numbers follow the key dates and fee | One date to change for the deadline |
| Hero image sizes | `site.images.campus.sizes`, shared by the img and the preload tag | Prevents a double download |

## Architecture
**Page map** (order in `src/App.tsx`)
| # | Section | id | Component | Background | Motion |
|---|---|---|---|---|---|
| 0 | Intro overlay | | `Intro.tsx` | night | once per session; lifts away |
| 1 | Header | | `Header.tsx` | transparent, then mist | hides on scroll down, returns on up; nav underline via scrollspy; mobile menu (Escape closes, focus returns) |
| 2 | Hero | `top` | `Hero.tsx`, `Countdown.tsx`, `RollingDigits.tsx`, `fx/WaveField.tsx` | sky to butter gradient, shader, halftone | title chars rise, yellow marker sweep, parallax; rolling countdown; status chip |
| 3 | Ticker | | `Ticker.tsx` | night | marquee, faster while scrolling; pause button |
| 4 | About | `about` | `About.tsx` | butter | words darken slate to ink on scroll; sticker parallax; 4 quick facts |
| 5 | Numbers | `numbers` | `Numbers.tsx` | night + ghost campus art | count up |
| 6 | Included | `included` | `Included.tsx` | lilac | desktop: pinned sideways kit scroll; phone: swipe; bento cards reveal |
| 7 | Register | `register` | `Register.tsx`, `ReferenceBuilder.tsx`, `PaymentMethods.tsx`, `CopyButton.tsx` | yellow (sky when closed) | steps and panel reveal; closed state hides steps, payments, form links |
| 8 | Schedule | `schedule` | `Schedule.tsx` | night + ghost art | git graph line draws with scroll; nodes light up; date, time and place beside the title |
| 9 | Gallery | `gallery` | `Gallery.tsx` | sky | two poster rows loop in opposite directions; pause, hover and off-screen pause |
| 10 | Venue | `venue` | `Venue.tsx` | mist | exact place; Google Maps link; bus drawing drifts; bus route cards rise in, one group at a time |
| 11 | Committee | `committee` | `Committee.tsx`, `Phone.tsx` | mist | heading reveal; 12 team cards with tap-to-call numbers |
| 12 | FAQ | `faq` | `Faq.tsx` | lilac | accordion, one open at a time |
| 13 | Footer | `footer`, `contacts` | `Footer.tsx` | night + ghost art | "See you on 9 January" words rise; form CTA; CR table; socials; giant SVG wordmark |

Shared: `SectionHeading.tsx` (kicker + line reveal), `MagneticLink.tsx`, `Picture.tsx` (srcset), `Value.tsx` (placeholder styling), `Phone.tsx` (tap-to-call), `icons.tsx`.

**Motion system**
- `src/lib/gsap.ts` registers ScrollTrigger, SplitText and `useGSAP` once, and exports `MOTION`, `DESKTOP_MOTION`, `prefersReducedMotion`. Every animation lives inside `gsap.matchMedia()` with these, so reduced motion turns it off.
- App phases: `intro` > `reveal` > `done`. `Intro` calls `onReveal` before it lifts (the hero's paused timeline plays) and `onDone` after (Lenis starts, scroll unlocks). `html.is-intro` locks scrolling; `scrollbar-gutter: stable` stops the layout shifting, so no refresh is needed.
- `useNearView` (rootMargin 150%) delays each below-the-fold section's setup until it is near. **Exception:** anything that changes page height (the kit pin) is created at mount.
- SplitText: split when about to animate, `revert()` on complete. Use `aria: 'none'` on paragraphs (an `aria-label` on `<p>` fails accessibility checks).
- Marquees use one `gsap.quickTo` plus a reusable `delayedCall` for scroll-velocity speed. Never create a tween per scroll frame.
- `WaveField`: one canvas; starts at idle (2 s timeout); links the shader in the background with `KHR_parallel_shader_compile`; draws one still frame on software GPUs (SwiftShader, llvmpipe) and under reduced motion; pauses off screen; pixel ratio capped at 1.25 on touch, 1.5 otherwise.
- FAQ calls `ScrollTrigger.refresh()` after a panel opens or closes, because page height changes.

**Data and SEO**
- `src/data/site.ts` holds every fact and string (key constants at the top). `src/data/types.ts` types it.
- `vite.config.ts` imports site.ts (with the `.ts` extension) and injects title, description, canonical, Open Graph, Twitter tags, the hero image preload and the noscript text into `index.html`. site.ts must stay importable by Node: no DOM, no asset imports.

## Lessons learned (avoid repeating)
- `create-vite --overwrite` deletes everything in the folder, including `assets/`. Do not use it here.
- typescript-eslint does not support TypeScript 7; keep `typescript` at `~6.0.3`.
- sharp: call `autoOrient()` before `extract()`, and re-read the buffer between steps so they run in order.
- `mix-blend-mode: multiply` breaks if a parent has a transform or opacity animation (it isolates the blend and shows a white box). Animate the image itself.
- Facebook needs an absolute JPEG `og:image` and caches it; re-scrape after changes.
- Lighthouse in headless Chrome uses a software GPU, and mobile TBT varies about ±15 between runs. Use the median of 3 runs.
- Chrome will not shrink below about 532 px. Test phone widths in a same-origin iframe (`<iframe src="/" style="width:360px">`). Check `innerWidth` first: a minimized Chrome window reports 0x0 and measurements are then wrong.
- In this Windows shell, `python3` is not available; use small Node scripts for multi-line edits. Inside template-literal regexes, use `[(]` instead of `\(`.
- Netlify's free plan injects a "Powered by Netlify" badge script and an HTML comment into the live page. That is Netlify, not the site code.
- In Git Bash, backticks inside a double-quoted `node -e "..."` run as shell commands. For Markdown edits with backticks, use the Edit tool or a script file.
- A `vite preview` from an earlier session may still hold port 4173. Use `--port 4174` rather than trusting the old server: it can serve a stale file list after a rebuild.
- The owner's VS Code has the Console Ninja extension. It injects a 70 KB script into local Vite pages, before `<meta charset>`. Local Lighthouse then shows best practices 96 (charset) and lower performance. It is not in `dist/` and not on Netlify; check with `curl -s localhost:4174 | head -c 200`.
- `site` uses `satisfies Site`, which keeps the inferred type. An optional field that no data sets does not exist on `site.x`, so components cannot read it. Remove the field or set it in the data.
- Stopping a background `npm run preview` task leaves the `vite` child process running, and Vite then refuses a new preview ("Found another Vite preview process for this project"). Find the process on the port (`Get-NetTCPConnection -LocalPort 4174`), check its command line, then stop it.
- A reviewer agent that reads the working tree during a temporary test edit (e.g. `closesAt` in the past) reports it as a bug. Do temporary edits when no agent is reading, and confirm with `git diff` that they are gone before committing.
- Organiser documents can contradict themselves (two numbers for one person, two spellings for one place). Never pick one silently: use a `{placeholder}` for conflicting facts, and record spelling choices in **Decisions**.

## How to verify a change
1. `npm run lint` and `npm run build`: zero errors, zero warnings.
2. `npm run preview -- --port 4174 --strictPort` (port 4173 may be held by an old server, see Lessons learned), then in Chrome:
   - desktop 1440 wide and phone 375 wide (iframe trick); no horizontal scrollbar (`document.documentElement.scrollWidth <= innerWidth`)
   - header links and hero buttons land each section at 80 px from the top
   - copy buttons, reference builder, FAQ by keyboard, both pause buttons, mobile menu
   - content counts match the data, e.g. in the console: `.graph-item` (10), `.bus-card` (7), `#committee h3` (12), `a[href^="tel:"]` (37 = 30 committee + 7 CR), `.todo` (only the open placeholders)
   - closed state: temporarily set `closesAt` in the past and check with `npm run dev -- --port 5180` (leaves `dist/` alone), then revert and confirm with `git diff` (never commit it)
   - no console errors
3. Lighthouse mobile, median of 3: `npx lighthouse@12 http://localhost:4174/ --form-factor=mobile --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new"`. Do not rebuild while it runs. Last run (2026-12-03, `b643df5`): performance 68 (68/68/71), accessibility 100, best practices 96, SEO 100. The 96 is the local-only Console Ninja charset failure; the live site sends `charset=UTF-8`.
4. After pushing: wait about a minute, then open https://lastcommit.netlify.app and repeat the content counts (and `curl` the HTML for the right `og:image`).

## Known issues
- Lighthouse mobile performance median is 68 locally (it was 94 before the redesign). The cost is the motion system: the first render, the hero split, the kit pin, the intro. Local numbers also carry the Console Ninja script. See Next steps item 5.
- After 15 December the About "Register by" card stays (Next steps item 2a).
- On phones the footer CR table rows get tall: names wrap and the Copy button stacks under the number. Readable and tappable; polish only if the owner asks.
- Reduced motion and a real phone have not been tested by the owner yet.
- Netlify free-plan badge on the live site (see Lessons learned).

## Key files
- `src/data/site.ts`: all content; key dates, fee and form link at the top
- `src/data/types.ts`: content types
- `src/App.tsx`: section order and intro phases
- `src/components/`: one component per section (see Architecture)
- `src/components/fx/WaveField.tsx`: hero WebGL shader
- `src/components/Phone.tsx`: tap-to-call numbers (committee, CR table); `formatPhone` lives in `src/lib/format.ts`
- `src/lib/gsap.ts`: GSAP registration and media queries
- `src/lib/format.ts`, `event.ts`, `placeholder.ts`, `clipboard.ts`, `cx.ts`: helpers
- `src/hooks/useSmoothScroll.ts`, `useNearView.ts`, `useMagnetic.ts`, `useNow.ts`, `useActiveSection.ts`
- `src/index.css`: tokens, components, keyframes, reduced-motion rules
- `vite.config.ts`: SEO and preview tags from site.ts
- `scripts/optimize-images.mjs`: image pipeline (`npm run images`)
- `assets/`: originals (never edit); `public/images/`: generated
- `README.md`: how-to for people; `CLAUDE.md`: rules for every session

## Commit history (main)
`093fea6` docs, `0ce9276` assets, `856edb0` scaffold, `a29e78a` images, `ae7b616` content, `c400caa` sections, `54d3037` SEO, `c27d7c7` review fixes, `99fde05` readme, `af3b01b` focus fix, `a099bee` premium redesign, `a6cf0aa` redesign review fixes, `6cf1298` live URL, `0abcc3c` handoff docs, `b643df5` organiser content, then docs-only handoff commits.

## Session log
- 2026-12-03: Inventory, reference study, Q&A, plan approved, git init, handover docs.
- 2026-12-03: Built the full site, image pipeline, SEO; browser checks at 4 widths; Lighthouse; reviewer pass and fixes; README; pushed to main.
- 2026-12-03: Premium redesign on owner request (GSAP, Lenis, WebGL, colours, fonts, new sections); third-person About; performance pass.
- 2026-12-03: Owner deployed via Netlify + GitHub; site URL set to lastcommit.netlify.app; README deploy section rewritten.
- 2026-12-03: Docs consolidated for handoff: HANDOVER rewritten (owner context, source facts, architecture, lessons, verification), CLAUDE.md and README brought in line.
- 2026-12-03: Organiser content: final schedule (times now 11:00 AM to 7:30 PM), proposed bus routes, committee with phones, section CRs, confirmed-payments sheet, Facebook page. Reviewer checked every fact against the sources.
- 2026-12-03: Docs pass for handoff: key dates table, owner context, open offers and questions in Next steps, verification steps and Lighthouse numbers updated, new lessons learned.
