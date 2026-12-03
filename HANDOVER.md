# HANDOVER

Live status of the project. A new session (or a person) should be able to resume from this file alone.
Update it after every milestone, in the same commit as the work. Overwrite the sections; append to the Session log.

## Start here (new session)
1. Read this file, then `CLAUDE.md` (standing rules).
2. Run `git log --oneline -5` and `git status` to confirm you are on `main`, in sync with `origin/main`, and the working tree is clean.
3. Run `npm install`, then `npm run lint` and `npm run build`. Both must pass with zero warnings.
4. Read **Fine-tuning phase** before changing anything: the design and content are approved.
5. Go to **Next steps** below. Item 1 says exactly where to resume.

## Project
"The Last Commit" is the farewell programme website for CSE Batch 57 (Sections A to G), Department of CSE, Metropolitan University, Sylhet.
It is a static one-page site. It shows the facts and links to the organisers' Google Form. Registration and payment are handled by hand by the organisers. No backend.

- Live site: https://lastcommit.netlify.app
- Repo: https://github.com/tanim-mishkat/Farewell_CSE_57 (branch `main`)
- Hosting: Netlify project `lastcommit`, connected to the GitHub repo. **Every push to `main` deploys automatically** (build `npm run build`, publish `dist/`).

## Last updated
2026-12-03, after the owner approved the design, content and section design. Last code commit: `1829757` (sword-slash intro), live. Docs-only commits follow it (`16bd74c` live check, then the approval).

## Current status
Registration is open until 15 December 2026, 11:59 PM (Dhaka) and closes on its own. The programme is on 9 January 2027.

- **Phase: fine-tuning.** On 2026-12-03 the owner approved all design, content and section design ("major structure is in place"). See **Fine-tuning phase**.
- Live on https://lastcommit.netlify.app: `1829757` (sword-slash intro) and the docs commits after it. Netlify built it in about 15 seconds; the live bundle names (`index-DOpvXa2t.js`, `index-D5pmujNi.css`) matched the local build, and `logo-ink-640/960/1280.webp` return 200.
- Checks at that build: lint and build pass; every intro path and the usual page checks passed in Chrome, locally and on the live site; reviewer pass and re-review, all findings fixed. Lighthouse mobile on clean servers: performance median 73 (the build before it: 68 to 85 over 6 runs); accessibility, best practices and SEO 100.
- Content: the Batch 57 collage is in (`assets/section-photo-sample.jpeg`, shown on all seven sections as a sample). Still waiting on one real photo per section, final bus routes and times, the guest rule in the FAQ, and the other items in **Waiting on organisers**.
- Code: nothing known to be broken. One offered improvement is not yet approved (see **Next steps** item 2).
- The owner has been told about: the guest-rule assumption in the FAQ, the sample section photo, and the offered ticker change. No reply yet.
- The intro swish has not been heard on a real phone yet (Next steps item 4).

**Key dates that change the site by themselves (no deploy):**
| When (Dhaka) | What happens |
|---|---|
| 15 Dec 2026, 11:59 PM | Closed state: register steps, payments and form links hide; the confirmed-list link stays |
| 9 Jan 2027, 11:00 AM | Countdown changes to "Happening now" |
| 9 Jan 2027, 7:30 PM | Countdown changes to "Thank you, CSE 57" |

## Fine-tuning phase (from 2026-12-03)
The owner approved all design, content and section design after the sword-slash intro went live, and said the major structure is in place. The approved baseline is `1829757` plus the docs commits after it. From here, the work is fine-tuning.

**Locked.** Change these only when the owner asks for that exact change:
- the section list, order and colours, the palette and the fonts (CLAUDE.md "Design rules")
- the layout of each section, the hero, the header behaviour and the intro sequence
- the approved copy, and every organiser fact in `src/data/site.ts`
- the owner decisions in **Decisions** (for example: no pause buttons, one Facebook link, no committee phones, one home per fact, third-person copy)

**Fine-tuning means** small polish on request: spacing, sizes, alignment, timing and easing, contrast, wording the owner asks for, phone layout details, performance and bug fixes. Organiser content (see **Waiting on organisers**) still goes in as it arrives.

**How to do a fine-tune:**
1. Restate the request in one line. Make the smallest change that does it. If it would change a locked item, say so in one line and ask first.
2. Look at the change in the browser before and after, at desktop (1440) and phone (375) width.
3. Follow **How to verify a change**. After motion changes, run Lighthouse (median of 3, clean server) and keep the baseline: performance median 73; accessibility, best practices and SEO 100.
4. Commit with a conventional message (`fix:` for polish), HANDOVER.md in the same commit. Push to `main` (the owner's "update the site" means push) and do the live check (verify step 4).

## Owner and working style
- The owner is a graduating CSE 57 student who built this with Claude. Windows + VS Code. Not deploying with the CLI: Netlify is connected to GitHub.
- Wants action, not long question rounds. Expects premium, award-site quality. Gave strong feedback twice:
  1. The first design was too white and too plain. Asked for colour, smoother motion, GSAP/WebGL, premium fonts, more creative sections.
  2. Copy must be third person. "We did this" in the About section was rejected. Never use "we" or "our".
- Second pass on 2026-12-03 (by voice): make it premium and award-level, change the font, fix the dull About yellow, stop repeating facts, remove all pause buttons, add a section photo section, clearer bus routes, committee without phone numbers, only one Facebook page (no group, no Instagram). Section CR phone numbers stay.
- Often types by voice. Read intent, not spelling: "third breaker" meant third bracket, i.e. curly braces `{ }` for placeholders; "CSCV27" meant "CSE 57"; bus stop names now come from the organisers' transport plan (see Decisions).
- Said "no need to change url": keep the Netlify address `lastcommit.netlify.app`. (`site.meta.url` was set to match it, which is required for link previews.)
- Readers are mostly batchmates opening the link from Facebook on phones. Many are not native English speakers.
- The owner is on the organising committee and is the CR for Sections F and G, so they can confirm committee and CR facts directly.
- Sends organiser material as screenshots, photos of printed pages and PDFs, often with a short voice-typed note. Said "update the site" means: edit, verify, commit and push to `main` (which deploys).
- When a value is unknown, the owner prefers the name or label kept with a `{placeholder}` ("I'll fill in later") over leaving it out.
- On 2026-12-03 the owner approved all design, content and section design and asked for fine-tuning only from here. The current live site is the target; the earlier feedback rounds above are history.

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
- Transport plan (proposed, not final; signed by the department head): to campus Bus 01, 02, 03 at 10:20 AM and Bus 04 at 2:00 PM; return Bus 01 at 5:00 PM, Bus 02 and 03 at 7:45 PM. Routes are in `buses` in site.ts. The organisers call the two groups "Arrival at Campus" and "Return Bus Service".
- Committee: 12 teams with names and sections, from the organisers' committee list (PDF). The site shows no committee phone numbers (owner, 2026-12-03).
- Section CRs (owner): A Ihfaz Ahmed, B Aninda Paul Joy, C Mostafizur Rahman, D Mahinur Rahman Pamel, E Ahmed, F and G Md. Tanimur Rahman Mishkat. Phones come from the committee list.
- Confirmed payments: organisers add each participant to a Google Sheet after confirming their payment (`registration.confirmedListUrl`).
- Facebook page for updates: https://www.facebook.com/mucse57. It is the only social link (owner, 2026-12-03): no group, no Instagram.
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

**Version 2 (premium redesign)**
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
- [x] Organising committee: 12 teams with tap-to-call numbers (`Phone.tsx`); phones removed in pass 2 (see below)
- [x] Section CRs filled (all committee members; F and G share one CR)
- [x] Confirmed-payments sheet linked from Register (open and closed states) and the FAQ
- [x] Facebook page link in the footer; "Hours" stat shows 8.5 (count-up supports one decimal)
- [x] Reviewer pass: every committee entry, schedule item, bus route and URL checked against the sources

**Redesign pass 2 (2026-12-03, commit `8b00a28`, live)**
- [x] Fonts: Mona Sans Variable for display and body (replaces Bricolage Grotesque and Geist, both npm packages removed); Instrument Serif italic and Geist Mono kept
- [x] Palette: paper added; butter, mist, lilac and green removed; About is a vivid yellow card
- [x] Dark hero: centred title with a yellow "Commit" block, one line with date, time and venue, full-width buttons on phones; status pill, `git commit` line, tagline and halftone removed
- [x] Header: white logo and links over the hero, paper bar with the normal logo after the first scroll
- [x] Intro: yellow overlay with ink text, wipes up (replaced by the sword-slash intro, below). `index.html` theme-color is `#0F0F38`
- [x] One home per fact: date, time and venue in the hero; spot and buses in Venue; fee and deadline in Register; repeats removed from Schedule, Venue and footer
- [x] Ticker lines from `site.ticker`; ticker pause button removed
- [x] About: `about.statement` and `about.paragraphs`; everyone from the university is welcome; fact grid removed
- [x] Numbers: four stats with icons; CSS loop (24 s) below 48rem that pauses while held
- [x] Kit: CSS loop (38 s) below 64rem that pauses while held; desktop keeps the pinned sideways scroll
- [x] Pause buttons removed everywhere; `PauseIcon`, `PlayIcon` and `.motion-toggle` CSS deleted
- [x] Register: royal blue card with white text and a white payment panel
- [x] New section "Section by section" (id `batch`): tabs A to G, swipe, previous and next, "View full size" link; the owner's Batch 57 collage on all seven sections for now, labelled "Sample image"
- [x] Image script: `lightLogo()` (`logo-light-320/640.webp`) and `sectionPhoto()` (`section-photo-sample-800/1600/2400.webp`, from `assets/section-photo-sample.jpeg`, 4160x2773); existing images regenerate byte-identical
- [x] Bus routes: "To campus" (4 buses) and "Return" (3 buses) tabs; stops on a vertical line
- [x] Committee: team names and member names with section chips; no phone numbers; `Member.phone` removed
- [x] Socials: only the Facebook page; the footer "Register / Pay by" block removed
- [x] FAQ: 11 items; heading sits above the list
- [x] Checks: lint and build pass; desktop (1536 px) and phone (390 px) checked in the browser; no horizontal overflow; no console errors; marquee speeds 38 s (kit) and 24 s (numbers); hold sets `data-held` and pauses, release resumes; desktop pin present; `.todo` 0; tel links 7
- [x] Reviewer pass: all 11 owner requests confirmed. Fixed: bus tab count contrast (and " buses" for screen readers), campus stop found by position again, About scrub start raised to 55% ink (contrast), step text and inactive photo tabs a little darker, contextmenu blocked only after a touch or pen press, tab keys ignore Alt/Ctrl/Meta, photo swipe uses pointer capture, bus row focusable with a label, header colour transition, sticker tilt range, About sentences shortened, placeholder guard back on the footer link, logo script forces sRGB, still rows (reduced motion) snap and keep an edge gap, campus preload removed and dark logo not high priority
- [x] Lighthouse mobile after the fixes, 6 runs: performance median about 75 (was 68 on `b643df5`), accessibility 100 on every run, best practices 96 (local Console Ninja only), SEO 100
- [x] Committed as `8b00a28`, pushed to `main`, live in about 30 s; live bundle names match the local build; new images return 200

**Sword-slash intro (2026-12-03)**
- [x] Owner request (by voice, after the reference site): a yellow screen with the hero's wave lines in white, "Farewell Programme" over a big CSE 57 logo, a pop from small to big, a starlight sword slash tilted 6 degrees across the middle with a swish, a short pause on the cut, then the halves slide apart to show the hero
- [x] Owner chose "tap to cut": "Tap to open" shows after the pop; a tap (or Enter or Space) cuts at once with the swish; with no tap the blade comes after 1.5 s, silent. Escape skips
- [x] Text spelled "Programme" to match the hero tagline (voice typing cannot tell the spellings apart); strings in `site.intro.title` and `site.intro.hint`
- [x] `logo-ink-640/960/1280.webp` (25, 43 and 62 KB): the logo cut out in its own navy, red and grey (`inkLogo()`, a 3-ink matte); all older images regenerate byte-identical
- [x] `WaveField` reused for the intro: the shader splits the field along the cut, drawing runs on the GSAP ticker, each run gets a fresh canvas that is released at the end; the hero canvas now sets up at the reveal
- [x] `src/lib/swish.ts`: synthesized swish and blade ring (Web Audio, no audio files)
- [x] LCP kept early: the hero title is painted whole under the cover and split only once the intro is armed; the head script in `index.html` paints the page yellow and preloads the logo only when the intro will play
- [x] Reviewer pass, all findings fixed: a bright band along the cut once the pieces move, Escape after an early tap still swished, a late tap made an audio context, the blade end was measured at mount, a shader nit, docs. Re-review: Escape after an early tap left its audio context open (now `closeAudio()`), and doc wording
- [x] Checks in Chrome: no tap; tap at the hint (slash at once, swish, context closes after 1.5 s); tap during the pop (kept, cuts at the hint); tap after the blade starts (no audio context); Escape after an early tap (no swish, context closed, no unhandled rejection); Escape during a swish (context closed, no unhandled rejection); same-session reload (no intro, no preload); one canvas left afterwards; no console errors; phone width 375; anchors land at 80 px; counts 10 / 12 / 7 / 0
- [x] Lighthouse mobile, fair A/B on clean servers (3 interleaved rounds): this build 72 / 74 / 73, `c08fcf0` 73 / 68 / 82 (and 78 / 85 / 72 in an earlier clean round); accessibility, best practices and SEO 100 on every run. FCP about 2.1 s (was 2.1 to 2.6 s), Speed Index about 2.4 s (was about 3.6 s), TBT median 584 ms (was 472 ms)
- [x] Committed as `1829757`, pushed to `main`, live in about 15 s; live bundle names match the local build; `logo-ink-*` return 200 with the local byte sizes. On the live site in a fresh tab: the intro played and opened on its own, LCP was the hero title at 912 ms, one canvas left, no console messages, counts 10 / 12 / 7 / 0, no horizontal overflow

## Next steps
1. **Resume here:** fine-tuning phase; nothing is in progress. Wait for the owner's next message. It will be one of:
   - a fine-tune request, often by voice: follow **Fine-tuning phase**
   - organiser content, with the exact keys in **Waiting on organisers**: the guest rule (FAQ "Who can join?" and the fee answer), one real group photo per section (see README "Replace the section photos"), final bus routes and times
   - a yes or no on item 2(c)
   For any change: follow **How to verify a change**, commit (HANDOVER.md in the same commit), push to `main`, then check the live site (verify step 4).
2. **Offered to the owner, not yet approved.** Do it only after a yes.
   - (c) The ticker keeps animating off screen. Add the same `onToggle` off-screen pause as `Gallery.tsx`. Small performance win.
   - Resolved in pass 2, so removed from this list: the About "Register by" card is gone (About no longer has a fact grid), and theme-color is now `#0F0F38` to match the dark hero.
3. Questions for the owner, when they next send content (see **Waiting on organisers**): whether the bus routes are final; what the to-campus times mean; whether guests (not Batch 57) need to register or pay.
4. Owner checks (not doable by Claude):
   - Paste https://lastcommit.netlify.app into the Facebook Sharing Debugger (https://developers.facebook.com/tools/debug/) and click "Scrape Again" once.
   - Open the live site on a real phone; tap a section CR number in the footer to check it calls; press and hold the kit and numbers rows to check they stop.
   - Open it once with Windows Settings > Accessibility > Visual effects > Animation effects off. Nothing should move: no intro, the ticker, numbers and kit rows should sit still, and the kit and numbers should scroll by hand.
   - Listen to the intro on a real phone: open the site in a new private tab and tap at "Tap to open". The swish should play. An iPhone with the silent switch on plays no Web Audio sound.
5. Optional, only if the owner asks: raise Lighthouse mobile performance (median 73 after the sword-slash intro, see **Known issues**). Cheapest wins: skip or shorten the intro on phones; defer more of the hero setup until after first paint; render fewer poster images per row on phones; offered item 2(c). Re-measure with the median of 3 runs.
6. When a custom domain is bought: add it in Netlify Domain management, set `site.meta.url` in `src/data/site.ts`, push, then re-scrape in the Facebook debugger.
7. After the event (9 January 2027), any changes (real photos, thank-you copy, removing registration content) need owner content first.

## Waiting on organisers
| Missing | Where it goes in `src/data/site.ts` | Shown now as |
|---|---|---|
| Final bus routes and times | `buses.toCampus`, `buses.fromCampus`; when final, change `buses.note` | proposed routes, labelled "These routes are proposed." |
| What the to-campus times mean (does 10:20 AM mean the bus leaves its first stop?) | `buses.toCampus[].time`, or add a word to the card label | the time as given, no verb |
| One real group photo per section (A to G) | add files to `assets/`, add lines to `scripts/optimize-images.mjs`, run `npm run images`, then set each `sectionPhotos.items[].image` and drop `note: 'Sample image'` (see README "Replace the section photos") | the owner's Batch 57 collage on every section, labelled "Sample image" |
| Do guests (non Batch 57 students) need to register or pay? | `faq` items "Who can join?" and the fee answer | FAQ says registration and the fee are for CSE Batch 57 students, Sections A to G |
| Real photo frame photo | add to `assets/`, change `frameMockup()` in `scripts/optimize-images.mjs`, run `npm run images`; drop `note: 'Sample image'` | drawn mockup labelled "Sample image" |
| Batch years ("2022-26" appears on posters) | not used in text until confirmed | omitted |
| Custom domain | `meta.url` | lastcommit.netlify.app |

## Decisions
| Topic | Decision | Reason |
|---|---|---|
| Approved baseline | Owner approved all design, content and section design on 2026-12-03, at `1829757`. Work from here is fine-tuning; locked items change only on the owner's request (see **Fine-tuning phase**) | Owner: "major structure is in place" |
| Scope | Static frontend only; no backend, database, API, env vars | Owner's brief; organisers verify payments by hand |
| Stack | Vite 8, React 19, TypeScript ~6.0.3, Tailwind 4.3, GSAP 3.15 (ScrollTrigger, SplitText) + `@gsap/react`, Lenis 1.3 | Owner's default stack; owner asked for GSAP-style motion; TS pinned because typescript-eslint needs <6.1 |
| WebGL | One raw WebGL2 fragment shader, no Three.js | Same look for about 150 KB less JS, for phones opening from Facebook |
| Fonts | Mona Sans Variable (`@fontsource-variable/mona-sans/wdth.css`, wdth 75 to 125, weight 200 to 900) for display and body; Instrument Serif italic; Geist Mono. Bricolage Grotesque and Geist removed. Headings use weight 600 to 800 and negative letter-spacing | Owner asked for a more premium font; Mona Sans is GitHub's typeface, which fits the git theme; one 98 KB latin file replaces 78 KB + 29 KB |
| Palette | ink `#16164A`, night `#0F0F38`, blue `#014EB8`, periwinkle `#4B6DCE` (light `#A9B9F2`), yellow `#FECD06`, paper `#F6F3EC`, sky `#E2EDFF`, slate `#55566C`. Butter, mist, lilac and green removed | Owner wanted more colour and no plain white page. Paper is a new warm neutral for light cards; the others were sampled from posters and logo |
| Layout | Night page with coloured section cards (rounded tops, `card-top`); dark hero; terminal-style kickers (`cd ./about`) | Premium layered look; light git theme fits "The Last Commit" |
| Hero | Dark (night), centred. Eyebrow "CSE 57 Farewell Programme", title with a yellow "Commit" block, one line with date, time and venue, countdown, "How to register" (yellow) and "What's included" (outline) buttons, full width on phones | Owner asked for a premium, award-level look |
| One home per fact | Date, time and venue: hero. Exact spot and buses: Venue. Fee and deadline: Register (fee also a Numbers stat). FAQ may answer all | Owner asked to stop repeating facts |
| About copy | Yellow card with one large opening line (`about.statement`) and two short paragraphs (`about.paragraphs`). Everyone from the university is welcome (teachers, officials, seniors, juniors, friends from every department). It is Batch 57's farewell. The who/when/where fact grid is gone | Owner asked to fix the dull yellow and stop repeating facts. Removing the grid also removes the "Register by" card that stayed after closing |
| Ticker lines | `site.ticker`: The Last Commit, CSE Batch 57, Sections A to G, Everyone is welcome, Metropolitan University, Sylhet, Farewell 2027. No date, fee or deadline | Owner asked to stop repeating facts; the ticker no longer changes when registration closes |
| Numbers icons and phone loop | Four stats with icons (CSE batch, Sections, Hours, BDT fee). From 48rem one row. Below it, a CSS loop (24 s) that pauses while held | Compact band on phones; no pause buttons (see Moving content) |
| Kit phone loop with hold | Below 64rem an endless CSS loop (38 s). Press and hold pauses it and the pressed card scales up slightly. From 64rem the GSAP pinned sideways scroll stays | Pinned scroll stays on desktop; phones get the loop instead of the swipe carousel |
| Section photos | New section "Section by section" (id `batch`, after Schedule): tabs A to G (arrow, Home and End keys), swipe, previous and next, "View full size" link to the 2400 px file. Data in `site.sectionPhotos`. The Batch 57 collage on every section for now, labelled "Sample image" | Owner asked for a section photo section and sent the collage to use for every section until real photos arrive |
| Bus direction tabs | Venue has "To campus" (4 buses) and "Return" (3 buses) tabs, named as in the transport plan ("Arrival at Campus", "Return Bus Service") | Owner asked for clearer bus routes |
| Committee without phones | Team cards show the team name, each member's name and a section chip ("57E"). No phone numbers. `Member.phone` removed. Section CR phones stay in the footer | Owner asked to remove committee phone numbers |
| One Facebook link | `socials` has one entry: the Facebook page. No group, no Instagram | Owner said there is one Facebook page |
| Intro | Sword slash (2026-12-03): yellow screen with the hero's wave lines in white, "Farewell Programme" over the CSE 57 logo. The lockup pops in and waits up to 1.5 s for a tap; a blade tilted 6 degrees cuts the screen; the halves part (0.3 s), hold a moment and slide away (`part` = `cut` + 0.65 s). Once per browser session (`sessionStorage` key `tlc-intro-seen`, also read by the head script in `index.html`), skipped under reduced motion; Escape skips | Owner asked for a reveal like the reference site, with a sword slash and a swish |
| Tap to cut | "Tap to open" after the pop. A tap (`pointerup`, or Enter or Space on the page) cuts at once with the swish; a tap during the pop is kept and cuts when the hint shows; with no tap the blade comes after 1.5 s, silent; taps after the blade starts do nothing | Owner's choice. Browsers block sound until a tap, so only a tap can bring the swish, and the page never waits for one |
| Intro sound | Synthesized with Web Audio (`swish.ts`): a band-passed noise sweep plus three inharmonic sine partials. The context is made only inside the tap and closes 1.5 s after the swish, or at once on Escape (`closeAudio()`) | Nothing to download; no autoplay warning when nobody taps |
| Intro and LCP | The hero title is painted whole under the cover and split only when the intro is armed (phase `armed`). The bottom copy of the lockup is painted from the start at opacity 0.001 | LCP counts the first paint even under a cover, but not at opacity 0. Without this the LCP moved to the cut (3.2 s) |
| Intro logo | `logo-ink` (navy, red and grey on transparent) instead of the logo JPEG with `mix-blend-multiply` | A blend inside the clipped, moving halves shows a white box (see Lessons learned) |
| Theme color | `index.html` theme-color `#0F0F38` | Matches the dark hero; Android Chrome bar no longer white |
| Copy voice | Third person for description; imperative for instructions; simple words | Owner rejected first person; readers are non-native English speakers |
| Kit pin | Created at mount, not lazily | The pin adds about 1,400 px of page height; anchor jumps computed before it existed landed short |
| Moving content | No pause buttons (owner decision, 2026-12-03). Mouse hover pauses the ticker and poster wall; press and hold pauses the marquees; the poster wall also pauses off screen; reduced motion stops all motion | Owner asked to remove all pause buttons. This overrides the WCAG 2.2.2 pause rule from pass 1 (see Known issues) |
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
| Bus routes | Two tabs, "To campus" and "Return", one group at a time; the campus stop is a yellow chip (last or first, by position); labelled as proposed | Routes are not final; readers scan for their own stop on a phone |
| Bus stop names | The organisers' spellings; where the document spells one place two ways, the first spelling is used everywhere (Temukhi, Shahidghah, Chouhatta); "Kazir Bazer" fixed to "Kazir Bazar" | One name per place, nothing invented. Replaces the owner's earlier list (Noyashorok and Subhanigat are not in the plan) |
| Committee | By team, 12 cards: team name, each member's name and section ("57E"). No phone numbers; team names simplified ("Design", not "Desgin Coordinator") | Readers look for who handles what; owner asked for no committee phones |
| Committee gaps | Retired in pass 2: committee phones are no longer shown, so Shifat's two numbers and Asad Rahman's blank phone do not appear. Kept as a record | Never publish a number that may be wrong |
| Section CRs | A Ihfaz Ahmed, B Aninda Paul Joy, C Mostafizur Rahman, D Mahinur Rahman Pamel, E Ahmed, F and G Md. Tanimur Rahman Mishkat; one row per section | Owner named them; phones come from the committee list |
| Phone links | `Phone.tsx` normalises to 01XXXXXXXXX and links `tel:+88...`; anything else shows as plain text. Used for the section CR table | Numbers may later be typed as +880 or with spaces |
| Confirmed list | Google Sheet link in Register (also when closed) and the FAQ; one shared sentence (`registration.confirmedNote`) | People check it after paying, even after registration closes |
| Hours stat | Computed from `startsAt`/`endsAt` (8.5); the count-up keeps one decimal for non-whole numbers | Rounding would have shown 9, which is wrong |
| Credit | "Built by CSE 57" | Owner's choice (read "CSCV27" as CSE 57) |
| Host and domain | Netlify free tier, `lastcommit.netlify.app`, GitHub auto-deploy; custom domain later | Owner set it up; keep this address |
| Raw assets | Committed to git (about 9.6 MB) | Lets anyone re-run the image script |
| Content in site.ts | site.ts imports formatters so FAQ, description and numbers follow the key dates and fee | One date to change for the deadline |
| Hero drawing loading | No preload; lazy, normal priority; `site.images.campus.sizes` sets its sizes. The dark logo is eager but not high priority | Since pass 2 the campus drawing is faint decoration and the LCP is the title text, so a high-priority preload only competed with the font and JS |

## Architecture
**Page map** (order in `src/App.tsx`)
| # | Section | id | Component | Background | Motion |
|---|---|---|---|---|---|
| 0 | Intro overlay | | `Intro.tsx`, `fx/WaveField.tsx`, `src/lib/swish.ts` | yellow with white wave lines; ink lockup | once per browser session; lockup pops in, "Tap to open", sword slash (tap or 1.5 s), halves part and slide away |
| 1 | Header | | `Header.tsx` | white logo and links over the hero; paper bar with normal logo after first scroll (`data-scrolled`) | hides on scroll down, returns on up; nav underline via scrollspy; mobile menu (Escape closes, focus returns) |
| 2 | Hero | `top` | `Hero.tsx`, `Countdown.tsx`, `RollingDigits.tsx`, `fx/WaveField.tsx` | night, centred; faint campus lines over the shader | title chars rise (set up once the intro is armed), yellow marker sweep, parallax; rolling countdown |
| 3 | Ticker | | `Ticker.tsx` | night | endless GSAP loop from `site.ticker`, faster while scrolling; waits under a mouse; no pause button |
| 4 | About | `about` | `About.tsx` | yellow; sticker on a white rounded card | opening line darkens from faded ink to ink on scroll; paragraphs rise in; sticker parallax |
| 5 | Numbers | `numbers` | `Numbers.tsx` | night; icon in a ring per stat | count up; one row from 48rem, below it a CSS loop (24 s) that pauses while held |
| 6 | Included | `included` | `Included.tsx` | paper; cards night, blue, yellow, white | desktop (64rem and up): pinned sideways kit scroll; below it a CSS loop (38 s) that pauses while held; bento cards reveal |
| 7 | Register | `register` | `Register.tsx`, `ReferenceBuilder.tsx`, `PaymentMethods.tsx`, `CopyButton.tsx` | royal blue card, white text; white payment panel | steps and panel reveal; closed state hides steps, payments, form links |
| 8 | Schedule | `schedule` | `Schedule.tsx` | night + ghost art | git graph line draws with scroll; nodes light up; no date or place line (both are in the hero and Venue) |
| 9 | Batch | `batch` | `SectionPhotos.tsx` | paper | tabs A to G (arrow, Home and End keys), swipe, previous and next; "View full size" link |
| 10 | Gallery | `gallery` | `Gallery.tsx` | night | two poster rows loop in opposite directions; pauses on hover and off screen; no pause button |
| 11 | Venue | `venue` | `Venue.tsx` | sky | exact place; Google Maps link; "To campus" and "Return" tabs; bus drawing drifts; route cards swipe on phones, grid from 48rem |
| 12 | Committee | `committee` | `Committee.tsx` | sky | heading reveal; 12 team cards with names and sections, no phone numbers |
| 13 | FAQ | `faq` | `Faq.tsx` | paper | heading above the list; accordion, one open at a time |
| 14 | Footer | `footer`, `contacts` | `Footer.tsx`, `Phone.tsx` (CR table) | night + ghost art | "See you on 9 January" words rise; form CTA; CR table with tap-to-call numbers; one Facebook link; giant SVG wordmark |

Shared: `SectionHeading.tsx` (kicker + line reveal), `MagneticLink.tsx`, `Picture.tsx` (srcset), `Value.tsx` (placeholder styling), `Phone.tsx` (tap-to-call), `icons.tsx`, `src/lib/interaction.ts` (`holdToPause`, `onTabKey`).

**Motion system**
- `src/lib/gsap.ts` registers ScrollTrigger, SplitText and `useGSAP` once, and exports `MOTION`, `DESKTOP_MOTION`, `prefersReducedMotion`. Every animation lives inside `gsap.matchMedia()` with these, so reduced motion turns it off.
- App phases: `intro` > `armed` > `reveal` > `done`. `Intro` calls `onArm` when the hint shows (the hero splits its title and builds its paused timeline under the cover), `onReveal` when the halves start to slide (the hero timeline plays and its canvas sets up) and `onDone` at the end (Lenis starts, scroll unlocks). `html.is-intro` locks scrolling; `scrollbar-gutter: stable` stops the layout shifting, so no refresh is needed. `html.intro-boot` (added by the head script in `index.html`, removed at `reveal`) keeps the page yellow behind the cover, including the scrollbar gap.
- Intro timeline (`Intro.tsx`): labels `waitTap` (0.9 s), `slash` (`waitTap` + 1.5 s), `cut` (`slash` + 0.32 s), `part` (`cut` + 0.65 s); about 4.4 s with no tap, 2.9 s with a tap at the hint. A tap calls `tl.play('slash')`, which skips callbacks on that label, so put only tweens on `slash`. The pieces bleed 24 px past the screen and are clipped with px `clip-path` polygons along the cut (re-clipped on resize). One `TILT` constant drives the blade, the clip and the shader.
- `useNearView` (rootMargin 150%) delays each below-the-fold section's setup until it is near. **Exception:** anything that changes page height (the kit pin) is created at mount.
- SplitText: split when about to animate, `revert()` on complete. Use `aria: 'none'` on paragraphs (an `aria-label` on `<p>` fails accessibility checks).
- The ticker uses one `gsap.quickTo` plus a reusable `delayedCall` for scroll-velocity speed. Never create a tween per scroll frame.
- CSS marquees (Numbers and Included on phones): `--animate-marquee` is set in an `@theme inline` block, and each element sets its speed with `[--marquee-duration:Ns]`. Each track holds two identical halves; the second is `.loop-copy` (aria-hidden), with no padding or gap (cards use right margins). `holdToPause` sets `data-held` on press (and on mouse hover), and `group-data-[held=true]` pauses the animation. Under reduced motion the copies hide and the rows scroll by hand.
- `WaveField`: one shader, two uses: the intro (while it runs) and the hero (from the reveal on). Each run makes a fresh canvas and releases its context at the end. Starts at idle (2 s timeout), or on the next frame with `eager` (intro). Links the shader in the background with `KHR_parallel_shader_compile`; without it, waits 300 ms before asking for the link status. Draws on the GSAP ticker, so the intro's `split` (a ref read every frame) moves the lines in the same frame as the DOM halves. Still frames on software GPUs (SwiftShader, llvmpipe) and under reduced motion, redrawn only when the split moves. Pauses off screen; pixel ratio capped at 1.25 on touch, 1.5 otherwise.
- FAQ calls `ScrollTrigger.refresh()` after a panel opens or closes, because page height changes.

**Data and SEO**
- `src/data/site.ts` holds every fact and string (key constants at the top). `src/data/types.ts` types it.
- `vite.config.ts` imports site.ts (with the `.ts` extension) and injects title, description, canonical, Open Graph, Twitter tags and the noscript text into `index.html`. site.ts must stay importable by Node: no DOM, no asset imports.

## Lessons learned (avoid repeating)
- `create-vite --overwrite` deletes everything in the folder, including `assets/`. Do not use it here.
- typescript-eslint does not support TypeScript 7; keep `typescript` at `~6.0.3`.
- sharp: call `autoOrient()` before `extract()`, and re-read the buffer between steps so they run in order.
- `mix-blend-mode: multiply` breaks if a parent has a transform or opacity animation (it isolates the blend and shows a white box). Animate the image itself.
- Facebook needs an absolute JPEG `og:image` and caches it; re-scrape after changes.
- Lighthouse in headless Chrome uses a software GPU, and mobile TBT varies about ±15 between runs. Use the median of 3 runs.
- Chrome will not shrink below about 532 px. Test phone widths in a same-origin iframe (`<iframe src="/" style="width:360px">`). Check `innerWidth` first: a minimized Chrome window reports 0x0 and measurements are then wrong.
- In this Windows shell, `python3` is only the Microsoft Store stub; `python` is Python 3.12. For multi-line edits prefer the Edit tool or small Node scripts. Inside template-literal regexes, use `[(]` instead of `\(`.
- Python text-mode writes on Windows turn LF into CRLF. Open files with `newline=''`, or strip `\r` afterwards (`sed -i 's/\r$//'`).
- Netlify's free plan injects a "Powered by Netlify" badge script and an HTML comment into the live page. That is Netlify, not the site code.
- In Git Bash, backticks inside a double-quoted `node -e "..."` run as shell commands. For Markdown edits with backticks, use the Edit tool or a script file.
- A `vite preview` from an earlier session may still hold port 4173. Use `--port 4174` rather than trusting the old server: it can serve a stale file list after a rebuild.
- The owner's VS Code has the Console Ninja extension. It injects a 70 KB script into local Vite pages, before `<meta charset>`. Local Lighthouse then shows best practices 96 (charset) and lower performance. It is not in `dist/` and not on Netlify; check with `curl -s localhost:4174 | head -c 200`.
- `site` uses `satisfies Site`, which keeps the inferred type. An optional field that no data sets does not exist on `site.x`, so components cannot read it. Remove the field or set it in the data.
- Stopping a background `npm run preview` or `npm run dev` task leaves the `node ... vite.js` child process running (it happened in every session so far), and Vite then refuses a new preview ("Found another Vite preview process for this project"). Find the PID on the port (`netstat -ano | Select-String ':4174 '`), check its command line (`Get-CimInstance Win32_Process -Filter "ProcessId=<pid>"`), and stop it only if it is this project's Vite.
- A reviewer agent that reads the working tree during a temporary test edit (e.g. `closesAt` in the past) reports it as a bug. Do temporary edits when no agent is reading, and confirm with `git diff` that they are gone before committing.
- Organiser documents can contradict themselves (two numbers for one person, two spellings for one place). Never pick one silently: use a `{placeholder}` for conflicting facts, and record spelling choices in **Decisions**.
- Tailwind v4: a theme variable that references another variable resolves at `:root`, so a per-element override does nothing. Use `@theme inline` (as done for `--animate-marquee` and `--marquee-duration`).
- The `react-hooks/refs` lint rule flags curried handlers like `onPointerEnter={setHovered(true)}` when they touch refs. Use inline arrows: `(e) => setHovered(e, true)`.
- Images pasted in chat mid-conversation are not saved to disk. Ask the owner to save files into `assets/`.
- Mona Sans is wider than the condensed Bricolage: one-word display headings in narrow grid columns can overflow. Put the heading above the content.
- Console Ninja hooks only Vite servers started inside the project folder. For a fair Lighthouse A/B, serve both builds from outside it: `git worktree add` the old commit in the scratchpad (with a junction to the project's `node_modules`), and run `npx vite preview --outDir <copy of the new dist> --bypass-lock` from there. Both then score best practices 100. Before `git worktree remove`, delete the junction itself (`cmd /c rmdir <junction>`) so nothing follows it into the project's `node_modules`.
- LCP counts a text or image at its first paint, even under a cover, but not at opacity 0. Something large that is first painted late (e.g. `visibility: hidden` until an animation) becomes the LCP. Paint such copies from the start at opacity 0.001.
- A touch `pointerdown` is not a user activation (for touch it comes at `pointerup`), so audio started there stays blocked. Start audio in a `pointerup` or key handler.
- Without `KHR_parallel_shader_compile` (headless Chrome's SwiftShader, so Lighthouse), asking for `LINK_STATUS` blocks until the link is done: a 128 ms task. Wait 300 ms before asking.
- The browser tool's zoom screenshot fires `resize` on the page. Anything that reacts to resize (the intro re-clips) runs during tests.
- GSAP `tl.pause(t)`, `tl.seek(t)` and `tl.play(label)` suppress callbacks at the jump by default (`.call()` and `onUpdate`). A test probe that needs them uses `tl.pause(); tl.seek(t, false)`.

## How to verify a change
1. `npm run lint` and `npm run build`: zero errors, zero warnings.
2. `npm run preview -- --port 4174 --strictPort` (port 4173 may be held by an old server, see Lessons learned), then in Chrome:
   - desktop 1440 wide and phone 375 wide (iframe trick); no horizontal scrollbar (`document.documentElement.scrollWidth <= innerWidth`)
   - header links and hero buttons land each section at 80 px from the top
   - copy buttons, reference builder, FAQ by keyboard, mobile menu
   - tabs by keyboard: section photos (A to G) and bus direction ("To campus", "Return") with arrow keys, Home and End
   - marquee hold (phone width): press and hold a kit card or a number stat; `data-held="true"` and the animation is paused; release resumes. Speeds read 38 s (kit) and 24 s (numbers)
   - content counts match the data, e.g. in the console: `.graph-item` (10), `#committee h3` (12), `a[href^="tel:"]` (7, all section CRs), `.todo` (0 with the current data). Bus cards: 4 under "To campus", 3 under "Return"
   - closed state: temporarily set `closesAt` in the past and check with `npm run dev -- --port 5180` (leaves `dist/` alone), then revert and confirm with `git diff` (never commit it). The Register section shows the closed state, and About shows no "Register by" text
   - no console errors
   - intro: run `sessionStorage.clear()` in the console and reload. Yellow from the first paint; the lockup pops in; "Tap to open" shows; with no tap the blade comes after about 1.5 s; the cut pauses with offset wave lines and no bright band along it; the halves slide apart and the hero title rises. Clear and reload again, then click at the hint: the slash starts at once (the swish itself needs ears). Escape skips. A reload in the same session shows no intro and has no logo preload (`document.querySelector('link[rel=preload][as=image]')` is null). Afterwards exactly one `canvas` exists
3. Lighthouse mobile, median of 3: `npx lighthouse@12 http://localhost:4174/ --form-factor=mobile --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new"`. Run it against a server Console Ninja does not touch (see Lessons learned); against `npm run preview` in the project folder, performance reads lower and best practices 96 (the live site sends `charset=UTF-8`). Do not rebuild while it runs. Lighthouse starts with an empty `sessionStorage`, so it always measures the intro. Last run (2026-12-03, sword-slash intro, clean servers, 3 interleaved rounds): this build 72/74/73 (median 73), `c08fcf0` 73/68/82 (78/85/72 in an earlier clean round, so 68 to 85 over 6 runs); accessibility, best practices and SEO 100 on every run. The LCP is the hero title text, painted under the intro's cover, not an image.
4. After pushing: Netlify takes about 30 to 60 seconds. Poll `curl -s https://lastcommit.netlify.app/` for something static that changed (e.g. a meta tag; page copy is rendered by React and is not in the HTML), then compare the `assets/index-*.js` and `.css` names with the local `dist/`: the same names mean the same build. Then open the site and repeat the content counts, and `curl` the HTML for the right `og:image` and any new image paths (expect 200).

## Known issues
- Lighthouse mobile performance median is 73 on a clean server after the sword-slash intro; the build before it scored 68 to 85 over 6 clean runs (94 before the first redesign). TBT is a little higher than before (median 584 ms against 472 ms in the same rounds); FCP and Speed Index are better. The cost is the motion system: the first render, the hero split, the kit pin, the intro. See Next steps item 5.
- The intro swish plays only after a tap (browser rule), and an iPhone with the silent switch on plays no Web Audio sound. Not yet heard on a real phone.
- The Batch section shows the same Batch 57 collage, labelled "Sample image", on all seven sections until real per-section photos arrive (see Waiting on organisers).
- No pause buttons: owner decision on 2026-12-03, overriding WCAG 2.2.2. Partial mitigations: mouse hover pauses the ticker and poster wall; press and hold pauses the marquees; the poster wall stops off screen; reduced motion stops all motion.
- CSS marquees (Numbers and Included on phones) keep running off screen, and so does the ticker (Next steps item 2).
- On phones the footer CR table rows get tall: names wrap and the Copy button stacks under the number. Readable and tappable; polish only if the owner asks.
- Reduced motion and a real phone have not been tested by the owner yet.
- Netlify free-plan badge on the live site (see Lessons learned).

## Key files
- `src/data/site.ts`: all content; key dates, fee and form link at the top
- `src/data/types.ts`: content types
- `src/App.tsx`: section order and intro phases
- `src/components/`: one component per section (see Architecture)
- `src/components/SectionPhotos.tsx`: "Section by section" tabs, swipe and photo
- `src/components/Intro.tsx`: the sword-slash intro (once per session)
- `src/components/fx/WaveField.tsx`: the WebGL wave-line shader (intro and hero)
- `src/lib/swish.ts`: the intro swish (Web Audio, made only inside a tap)
- `src/components/Phone.tsx`: tap-to-call numbers (section CR table); `formatPhone` lives in `src/lib/format.ts`
- `src/lib/gsap.ts`: GSAP registration and media queries
- `src/lib/interaction.ts`: press-and-hold pause (`holdToPause`) and tab keys (`onTabKey`)
- `src/lib/format.ts`, `event.ts`, `placeholder.ts`, `clipboard.ts`, `cx.ts`: helpers
- `src/hooks/useSmoothScroll.ts`, `useNearView.ts`, `useMagnetic.ts`, `useNow.ts`, `useActiveSection.ts`
- `src/index.css`: tokens, components, keyframes, reduced-motion rules
- `vite.config.ts`: SEO and preview tags from site.ts
- `scripts/optimize-images.mjs`: image pipeline (`npm run images`)
- `assets/`: originals (never edit); `public/images/`: generated
- `README.md`: how-to for people; `CLAUDE.md`: rules for every session

## Commit history (main)
`093fea6` docs, `0ce9276` assets, `856edb0` scaffold, `a29e78a` images, `ae7b616` content, `c400caa` sections, `54d3037` SEO, `c27d7c7` review fixes, `99fde05` readme, `af3b01b` focus fix, `a099bee` premium redesign, `a6cf0aa` redesign review fixes, `6cf1298` live URL, `0abcc3c` handoff docs, `b643df5` organiser content, `286c181` docs, `8b00a28` redesign pass 2 (premium redesign, dark hero, Mona Sans, section photos), `c08fcf0` docs, `1829757` sword-slash intro, `16bd74c` docs (live check), then a docs commit recording the owner's approval.

## Session log
- 2026-12-03: Inventory, reference study, Q&A, plan approved, git init, handover docs.
- 2026-12-03: Built the full site, image pipeline, SEO; browser checks at 4 widths; Lighthouse; reviewer pass and fixes; README; pushed to main.
- 2026-12-03: Premium redesign on owner request (GSAP, Lenis, WebGL, colours, fonts, new sections); third-person About; performance pass.
- 2026-12-03: Owner deployed via Netlify + GitHub; site URL set to lastcommit.netlify.app; README deploy section rewritten.
- 2026-12-03: Docs consolidated for handoff: HANDOVER rewritten (owner context, source facts, architecture, lessons, verification), CLAUDE.md and README brought in line.
- 2026-12-03: Organiser content: final schedule (times now 11:00 AM to 7:30 PM), proposed bus routes, committee with phones, section CRs, confirmed-payments sheet, Facebook page. Reviewer checked every fact against the sources.
- 2026-12-03: Docs pass for handoff: key dates table, owner context, open offers and questions in Next steps, verification steps and Lighthouse numbers updated, new lessons learned.
- 2026-12-03: Redesign pass 2 (owner, by voice): dark hero, Mona Sans, palette without butter, mist and lilac, yellow About, one home per fact, section photos (owner's collage as the sample for every section), bus direction tabs, committee without phones, pause buttons removed, one Facebook link. Lint and build pass; desktop and phone checked in the browser.
- 2026-12-03: Reviewer pass on pass 2 and all findings fixed; Lighthouse re-run (median about 75, accessibility 100); committed `8b00a28`, pushed, live check passed. Owner told about the FAQ guest-rule assumption, the sample section photo and the offered ticker change.
- 2026-12-03: Docs pass for handoff: status, next steps, commit history and lessons brought up to date after the deploy; stale ticker decision row removed; CLAUDE.md Lighthouse baseline and README layout line corrected.
- 2026-12-03: Sword-slash intro (owner, by voice, after the reference site): plan approved with "tap to cut"; ink logo cut-out, shader split, synthesized swish, hero armed under the cover for LCP. Reviewer pass, fixes and re-review; every intro path checked in Chrome; fair Lighthouse A/B on clean servers (median 73 against 73). Committed `1829757`, pushed, live check passed (bundle names match, intro plays, no console messages).
- 2026-12-03: Owner approved all design, content and section design; the fine-tuning phase starts. Docs updated for a clean handoff: **Fine-tuning phase** (locked items and how to do a fine-tune), approval in Status, Decisions and Owner; CLAUDE.md phase rule; README status line and structure fixed.
