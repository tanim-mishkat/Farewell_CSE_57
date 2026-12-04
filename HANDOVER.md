# HANDOVER

Live status of the project. A new session (or a person) should be able to resume from this file alone.
Update it after every milestone, in the same commit as the work. Overwrite the sections; append to the Session log.

## Start here (new session)
These steps work on any machine.
1. Clone https://github.com/tanim-mishkat/Farewell_CSE_57 and open the folder. Use Node.js 22 (see `.nvmrc`).
2. Run `npm install`, then `npm run lint` and `npm run build`. Both must pass with zero warnings.
3. Read this file, then `CLAUDE.md` (standing rules). Other AI agents read `AGENTS.md`, which points to the same files.
4. Run `git log --oneline -5` and `git status` to confirm you are on `main`, in sync with `origin/main`, and the working tree is clean.
5. Read **Fine-tuning phase** before changing anything: the design and content are approved.
6. Go to **Next steps** below. Item 1 says exactly where to resume.
7. Only if you use VS Code with Console Ninja: read the Console Ninja lesson in **Lessons learned** before you run Lighthouse.

## Project
"The Last Commit" is the farewell programme website for CSE Batch 57 (Sections A to G), Department of CSE, Metropolitan University, Sylhet.
It is a static one-page site. It shows the facts and links to the organisers' Google Form. Registration and payment are handled by hand by the organisers. No backend.

- Live site: https://lastcommit.netlify.app
- Repo: https://github.com/tanim-mishkat/Farewell_CSE_57 (branch `main`)
- Hosting: Netlify project `lastcommit`, connected to the GitHub repo. **Every push to `main` deploys automatically** (build `npm run build`, publish `dist/`).

## Last updated
2026-12-04: a collaborator branch (`feat/cultural-signup-sheet`, opened as a PR to the owner) adds the cultural segment sign-up sheet to the FAQ. Before that: fine-tune round 4 (owner request by voice) and a docs pass for handoff. Last code commit: `9ed6389` (fine-tune round 4). Docs commits after it: `970821b` (collaborator guide), `97e0c78` (live check) and the handoff docs pass. Everything is pushed and live; the working tree is clean.

## Current status
Registration is open until 15 December 2026, 11:59 PM (Dhaka) and closes on its own. The programme is on 9 January 2027.

- **Phase: fine-tuning.** On 2026-12-03 the owner approved all design, content and section design ("major structure is in place"). See **Fine-tuning phase**.
- Live on https://lastcommit.netlify.app: fine-tune round 4 (`9ed6389`, docs `970821b`), pushed 2026-12-04; live check passed (see **Done**, round 4).
- Checks at round 4: lint and build pass; Chrome at 375, 768, 1024 and 1440: nav pill, washes, Committee drawing, spot callout, night footer with the English MU logo, poster wall (32 of 32 load), phone menu, back to top, FAQ panels; counts 10 / 12 / 7 / 0; no horizontal overflow; no console errors. Reviewer pass (14 findings, 13 fixed) and re-review (all actionable items fixed). Lighthouse mobile median 63 against 68 for the round-3 build in the same rounds; accessibility, best practices and SEO 100. Details in **Done**, round 4.
- Content: the Batch 57 collage is in (`assets/photo-batch-57-collage.jpeg`, shown on all seven sections as a sample). Still waiting on one real photo per section, final bus routes and times, the guest rule in the FAQ, and the other items in **Waiting on organisers**.
- Code: nothing known to be broken. One offered improvement is not yet approved (see **Next steps** item 2).
- The owner has been told about: the guest-rule assumption in the FAQ, the sample section photo, and the offered ticker change (no reply yet). After round 4 (no reply yet): the Lighthouse drop (median 63 against 68), the Netlify badge covering back to top on desktop, and the MU logo licence (CC BY-SA on Commons, no credit on the site). See **Next steps** item 2.
- The intro swish has not been heard on a real phone yet (Next steps item 4).

**Key dates that change the site by themselves (no deploy):**
| When (Dhaka) | What happens |
|---|---|
| 15 Dec 2026, 11:59 PM | Closed state: register steps, payments and form links hide; the confirmed-list link stays |
| 9 Jan 2027, 11:00 AM | Countdown changes to "Happening now" |
| 9 Jan 2027, 7:30 PM | Countdown changes to "Thank you, CSE 57" |

## Fine-tuning phase (from 2026-12-03)
The owner approved all design, content and section design after the sword-slash intro went live, and said the major structure is in place. The approved baseline is `1829757` plus the docs commits after it. From here, the work is fine-tuning. The round-3 and round-4 changes (listed in **Done**) were owner requests and are part of the approved baseline.

**Locked.** Change these only when the owner asks for that exact change:
- the section list, order and colours, the palette and the fonts (CLAUDE.md "Design rules")
- the layout of each section, the hero, the header behaviour and the intro sequence
- the approved copy, and every organiser fact in `src/data/site.ts`
- the owner decisions in **Decisions** (for example: no pause buttons, one Facebook link, no committee phones, one home per fact, third-person copy)

**Fine-tuning means** small polish on request: spacing, sizes, alignment, timing and easing, contrast, wording the owner asks for, phone layout details, performance and bug fixes. Organiser content (see **Waiting on organisers**) still goes in as it arrives.

**How to do a fine-tune:**
1. Restate the request in one line. Make the smallest change that does it. If it would change a locked item, say so in one line and ask first.
2. Look at the change in the browser before and after, at desktop (1440) and phone (375) width.
3. Follow **How to verify a change**. After motion changes, run Lighthouse (median of 3, clean server) and keep the baseline: performance median 63 after round 4 on a clean server (the round-3 build read 68 in the same rounds); accessibility, best practices and SEO 100.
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
- Round 4 feedback (2026-12-03): rejected the paper (white) footer panel ("this white bg is bad"), wanted the "Built by CSE 57" row clearly visible and only the English MU logo at full width. Prefers the lower sections to stay in harmony with the night page (no light panels at the end). Said to ignore the Netlify badge ("we'll move to paid domain later"). Wants collaborators to continue on their own machines with their own AI agent, so README, CONTRIBUTING.md and AGENTS.md must stay simple and current.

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
- Cultural segment sign-up (organisers' message, 2026-12-04): students who want to perform write their name and section under the segment they want in a Google Sheet (`culturalSheetUrl` in site.ts, shown in the FAQ). No deadline was given.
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

**Fine-tune round 3 (2026-12-03)**
- [x] Owner request (by voice). Intro: the farewell sticker (`farewell-sticker-360/720/1080.webp`, from `art-farewell-party-sticker.jpeg`) on a white rounded card, tilted slightly as in About; "Farewell Programme" and the CSE 57 logo removed; `site.intro` holds only `hint`; the head script in `index.html` preloads the sticker; `imagesizes` matches `STICKER_SIZES`
- [x] Intro timing: waits up to 5 s for a tap (was 1.5 s); with no tap the blade comes 5 s after the hint, silent; a tap cuts at once with the swish. Labels `waitTap` 0.9 s, `slash` = `waitTap` + 5 s, `cut` = `slash` + 0.32 s, `part` = `cut` + 0.65 s
- [x] Hero: sky background (`#E2EDFF`), centred, ink text, "Last" in periwinkle, eyebrow rules and dots in blue; campus drawing in full colour at the bottom (`campus-drawing-1280/2304.webp`, `mix-blend-multiply` on the image; the ghost look removed); wave lines periwinkle and blue at alpha 0.35; the hero canvas starts after the title entry finishes (or at the reveal under reduced motion); "How to register" `.btn-yellow`, "What's included" `.btn-outline`; countdown in ink; `index.html` theme-color `#E2EDFF`
- [x] Title settle fix: SplitText word masks (`overflow: clip` boxes) moved the line 2.4 px at `revert()`. Now no word masks: each letter has its own `clipPath` slot, and the title has `font-kerning: none` (0 px)
- [x] Header: ink logo (`logo-cse57-320/640.webp`, `inkLogo()` from `brand-cse57-logo.jpeg`) and ink links over the hero; `logo-light` and `logo-ink` removed; paper bar after the first scroll; Register button blue, yellow on hover
- [x] CTA system in `index.css`: `.btn-yellow` primary; `.btn-primary` blue; `.btn-ink`; `.btn-outline` replaces `.btn-ghost`; `.btn-light` removed; arrow and external icons nudge on hover; `.link` for text links
- [x] Included: kit pinned sideways scroll on every width (`.kit-pin` from 64rem; below it `.kit-stage` pins at the centre); CSS loop, `.loop-copy` and kit hold removed; `DESKTOP_MOTION` removed; `pinSpacing: true`; progress bar on every width, hidden under reduced motion; phone cards `clamp(15rem,52svh,24rem)` tall
- [x] Bento cards: stroke icons in rings (`UtensilsIcon`, `MusicIcon`, `CameraIcon`, `BusIcon`, matched by title) with `0N` labels; titles use container queries (`cqi`); large-screen spans Food 4 (two rows tall), Celebration 8, Photography 4, Transport 4
- [x] Section by section: faint section letter (ink at 5%) that slides in from the side the reader moves towards; photo keyed per section, clipped until `img.decode()`, then wipes in with a small scale; caption rises; reduced motion swaps at once; buttons with ink edge and fill on hover
- [x] Schedule and Footer: plain night (no campus ghost drawing, no background photo); Schedule heading sticky on large screens (`overflow-hidden` removed)
- [x] Footer sign-off row: official white MU logo (`mu-logo-white-480/960.webp`, decorative) and "Department of CSE, Metropolitan University, Sylhet" (`site.department`)
- [x] Venue: university building photo (`campus-building-800/1600.webp`, alt "Metropolitan University campus building") with the same scroll drift, replaces the bus crop
- [x] Assets renamed with group prefixes (`art-`, `banner-`, `brand-`, `kit-`, `photo-`, `poster-`); `assets/README.md` lists each file; `scripts/optimize-images.mjs` and `poster(name, alt, square?)` use names; two new downloads from the university site (`brand-mu-logo-white.png`, `photo-campus-building.jpeg`); `webp()` throws on upscaling; `muLogo()` drops the grey sparkle in the web copy (pixels darker than 210); `og-image.jpg` and favicon names unchanged
- [x] Owner decision: no photos of people unless the owner supplies them; solid colour backgrounds preferred (the Batch 57 collage is owner-supplied and stays)
- [x] Checks in Chrome at 375, 768, 1024 and 1440: no horizontal overflow; bento titles and text fit; kit pin works at every width with the bento below it
- [x] Anchors land at 80 px; counts 10 / 12 / 7 / 0
- [x] Intro: no tap (blade about 5 s after the hint, silent); tap (cuts at once); one canvas left
- [x] Hero title glyphs move 0 px at `revert()`
- [x] Section photo wipe both ways; rapid clicks settle; no console errors
- [x] Reviewer pass: 12 findings, 11 fixed (among them the logo sparkle, the keyed photo wipe, dead `.btn-light`, the outline letter, icons matched by title). The one kept: tab wrap direction G to A slides from the left, which matches the tab row. Re-review: 3 nits (yellow hover underline on the white payment panel, the stand-in photo size, a stale comment), all fixed
- [x] Lighthouse mobile, fair A/B on clean servers (3 interleaved rounds): this build 73 / 74 / 75 (median 74), the live `1829757` 77 / 82 / 83 in the same rounds; accessibility, best practices and SEO 100 on every run. LCP 3.5 s (was 3.6 s); the LCP element is now the intro sticker. TBT 530 to 640 ms (was 280 to 420 ms). A trace shows where: the first render (style and layout, about 30 ms more unthrottled, partly the bento container queries) and the intro shader's first resize and draw (about 40 ms more; in headless Chrome's software GPU it waits while the tilted sticker is composited). Test builds with a 1.5 s wait, or without the phone kit pin, were not clearly faster. An earlier batch run while other agents used the CPU read lower (63 to 69); measure on a quiet machine
- [x] Committed as `79a2c1f`, pushed to `main`, live in about 20 s; live bundle names match the local build; the new images return 200 with the local byte sizes. On the live site in a fresh tab: the sticker intro played and opened on its own, one canvas left, no console messages, counts 10 / 12 / 7 / 0, no horizontal overflow, theme-color `#E2EDFF`

**Fine-tune round 4 (2026-12-03)**
- [x] Owner request (by voice), all approved by the owner
- [x] Section washes: `Flow.tsx` (CSS only, `.flow*` rules) in Venue (sky), Committee (blue) and FAQ (paper). Three soft radial blobs per section, transform-only keyframes (22, 28 and 34 s, alternate), in container units (`.flow` has `container-type: size`). Paused off screen (IntersectionObserver sets `data-on`); static and spread out under reduced motion. No canvas added. The alpha caps in `index.css` hold text contrast (white on the blue wash, slate on the sky wash, 4.5:1 or more); do not raise them
- [x] Committee: its own blue card (`card-top on-blue`), no longer continuing the Venue card. White heading, lead and kicker; white team cards with ink text. Along the bottom, a negative of the hero's campus drawing (white lines on transparent, `campus-drawing-negative-1280/2304.webp`, from `negativeDrawing()` in the image script, made from `art-campus-bus-drawing.jpeg`) at opacity 0.22, fading upward; extra bottom padding shows it under the cards
- [x] Venue: the exact spot (`event.spot`) is a callout: a white card with a yellow pin chip (`PinIcon`), the label "Exact spot" and the spot text with the yellow marker. Venue bottom padding is the card standard
- [x] Footer: the large faint wordmark and the small white logo row are gone. A first version ended on a paper panel with the coloured MU logo (Bangla and English); the owner rejected it ("this white bg is bad", the credit row was hard to see, "only want the english logo placed full width"). Now the footer stays night to the end: after the CR table comes the sign-off row (white CSE 57 logo, decorative; "Built by CSE 57"; "Department of CSE, Metropolitan University, Sylhet"; `HEAD -> main`), then the English part of the MU logo at full width (`mu-logo-english-960/1920/2880.webp`, decorative alt, gentle scroll drift). `muLogoEnglish()` in the image script recolours the SVG text before rendering (navy `#24204D` to white, grey `#737A7F` to periwinkle-light, red kept), cuts off the Bangla line (top 37%) and trims. The logo keeps bottom room (`5rem` plus the safe area on phones, `5.5rem` from md) so back to top sits below it at every width. `mu-logo-white-*.webp` and the `muLogo()` sparkle removal are deleted. `brand-mu-logo-white.png` stays in `assets/`, unused
- [x] Header: desktop nav links are pills that turn yellow with ink text on hover. The owner first asked for white text; white on yellow is 1.5:1 and fails contrast, so the owner chose ink. The active underline sits inside the pill. Below `lg` (64rem): logo centred, menu button on the right, no Register button (Register is in the menu)
- [x] Full-screen phone menu (`MobileMenu.tsx`): night dialog over the whole screen, with the white CSE 57 logo (`logo-cse57-white-320/640.webp`, from `whiteLogo()`) and a close button; numbered links 01 to 06 that turn into yellow pills on hover and for the current section; a yellow Register button while registration is open. Slides in from the right (500 ms; no slide under reduced motion). Closes on the close button, a link, Escape, or when the window reaches the desktop layout. Focus goes to the close button on open, Tab stays inside, focus returns to the menu button after close or Escape. `html.menu-open` locks page scroll; a link click removes it at once (without cancelling the click), so the section lands 80 px below the top. Closed means `inert` and hidden
- [x] Back to top (`BackToTop.tsx`): round yellow link to `#top` at the bottom right (`1rem` plus the safe area on phones, `1.5rem` from md), shown after the first screen. The owner said to ignore the Netlify badge in the same corner. Still shown at the very bottom of the page (a scroll-position check, because a ScrollTrigger range toggle switches off at the last pixel). Hidden with `visibility` (no `inert`, so the phone menu is the only thing that sets `inert` on it); a click moves focus to the hero (`tabIndex={-1}`)
- [x] Key details: `**text**` in `src/data/site.ts` renders as `<strong class="hl">` through `Rich.tsx` (`Value.tsx` uses `Rich`). Look: yellow marker band on light backgrounds, white band on the yellow About card, white bold text with a thick yellow underline on blue and dark. In Chromium the band sweeps in as the text scrolls into view (`animation-timeline: view()`); elsewhere it shows in full. Marked in the About paragraphs, Register steps, `confirmedNote`, `buses.note` and FAQ answers
- [x] Gallery: lazy images outside the clipped rows never loaded (13 of 32 on the live site), so posters showed as blank gaps. Gallery images now switch to eager once the section is near (`useNearView`), so all 32 load
- [x] Image script: `inkPixel()` split out of `inkLogo()` so `whiteLogo()` can reuse it; `webp()` takes `alphaQuality` (default 100); the negative drawing uses 60 (2304 px: 352 KB to 118 KB, no visible change at 0.22 opacity); older outputs regenerate byte-identical
- [x] Reviewer fixes: the phone menu makes every page sibling `inert` while open (skip link, header, main, footer, back to top; anything already inert is skipped and left as it was), and the header restores focus to the menu button in an effect, after the menu's cleanup has lifted `inert`; the FAQ answer wrapper is `min-h-0 overflow-clip` (not `overflow-hidden`) so the highlight sweep follows the page; About is `overflow-clip` for the same reason; back to top also checks on ScrollTrigger refresh; `will-change` only while a wash runs; the menu logo is lazy; the credit logo is decorative; the Committee drawing reaches full width on wide screens
- [x] Checks in Chrome at 1440 and 375 (in a 375 px frame): nav pill, washes, Committee drawing, spot callout, night footer with the English MU logo, poster wall (32 of 32 load), phone menu (focus to close, Tab trap both ways, Escape returns focus, a link closes it and lands at 80 px, lock released), back to top visible at the bottom; counts 10 / 12 / 7 / 0; no horizontal overflow
- [x] Reviewer pass: 14 findings. 13 fixed (see the line above; the badge-covered label went away with the night footer). Kept: the "Who can join?" FAQ answer has a highlight the plan did not list
- [x] Re-review: no correctness bugs in the menu, FAQ or image script. Fixed: from md up, back to top covered the end of "UNIVERSITY" (the logo now keeps `5.5rem` of bottom room there; a 16 px gap at 375, 768, 1024 and 1440); back to top lost its own `inert` (the menu is the only writer); the FAQ wrapper is `min-h-0 overflow-hidden supports-[overflow:clip]:overflow-clip` (fallback for browsers without `clip`); stale comments and doc lines. Noted for the owner: the MU logo licence (Next steps item 2)
- [x] Lighthouse mobile, fair A/B on clean servers (6 interleaved rounds, same machine): this build 63 / 62 / 73 / 63 / 66 / 62 (median 63), the round-3 build (`79a2c1f`, live) 66 / 68 / 67 / 68 / 70 / 68 (median 68) in the same rounds; accessibility, best practices and SEO 100 on every run. The machine read lower than in round 3 (the round-3 build scored 73 to 75 then). Most of the gap is the LCP element: the hero title paints at about 0.6 s (observed) under the cover, the intro sticker at about 0.9 s; whichever is larger at its first paint wins, and the sticker's size depends on how far its pop-in has run. This build got the sticker in 5 of 6 runs, the round-3 build the title in 5 of 6 (simulated LCP 3.8 to 3.9 s against 3.4 to 3.5 s). Main-thread work is a little higher (throttled medians: script +115 ms, style and layout +57 ms, other +340 ms; one unthrottled trace pair showed equal totals). Entry JS +5.8 KB, CSS +8 KB (about 3 KB gzipped)
- [x] Committed as `9ed6389` (code) and `970821b` (docs), pushed to `main`; live within a minute; live bundle names match the local build; the new images return 200 with the local byte sizes; the old `mu-logo-white-*` returns 404. On the live site in a fresh tab: the intro played and opened on its own, one canvas left, no console messages, counts 10 / 12 / 7 / 0, 17 highlights, poster wall 32 of 32, no horizontal overflow at 1443 and 375. At 375: logo centred, no Register button, the menu opens with focus on close, "Venue" lands at 80 px, the footer logo ends 16 px above back to top. At desktop width the Netlify badge covers back to top (owner: ignore)

## Next steps
1. **Resume here:** fine-tuning phase; nothing is in progress. Wait for the owner's next message. It will be one of:
   - a fine-tune request, often by voice: follow **Fine-tuning phase**
   - organiser content, with the exact keys in **Waiting on organisers**: the guest rule (FAQ "Who can join?" and the fee answer), one real group photo per section (see README "Replace the section photos"), final bus routes and times
   - a yes or no on the offers in item 2
   - Owner checks for round 4 (not doable by Claude): open the phone menu on a real phone; scroll to the very bottom and check the university logo and the back-to-top button
   For any change: follow **How to verify a change**, commit (HANDOVER.md in the same commit), push to `main`, then check the live site (verify step 4).
2. **Offered to the owner, not yet approved.** Do it only after a yes.
   - (c) The ticker keeps animating off screen. Add the same `onToggle` off-screen pause as `Gallery.tsx`. Small performance win.
   - (d) Netlify badge: on the live site at desktop width, the free-plan "Powered by Netlify" badge (bottom right, 197x64 px) covers back to top. The owner said to ignore it for now. If it is still there after the paid plan or custom domain, raise the button (`bottom: calc(4.75rem + env(safe-area-inset-bottom))` in `BackToTop.tsx`) and raise the footer logo's bottom room in `Footer.tsx` to match, so the button still sits below the logo. Check at 375, 768, 1024 and 1440.
   - (e) MU logo credit: `assets/brand-mu-logo.svg` is from Wikimedia Commons, listed there as CC BY-SA, which asks for a credit; the site shows none. Options: a small credit line in the footer sign-off, or leave it (it is the university's own logo on a batch site). Owner decides; do nothing without a yes.
   - (f) Performance: see item 5.
3. Questions for the owner, when they next send content (see **Waiting on organisers**): whether the bus routes are final; what the to-campus times mean; whether guests (not Batch 57) need to register or pay.
4. Owner checks (not doable by Claude):
   - Paste https://lastcommit.netlify.app into the Facebook Sharing Debugger (https://developers.facebook.com/tools/debug/) and click "Scrape Again" once.
   - Open the live site on a real phone; tap a section CR number in the footer to check it calls; press and hold the numbers row to check it stops.
   - Open it once with Windows Settings > Accessibility > Visual effects > Animation effects off. Nothing should move: no intro, the ticker, numbers and kit rows should sit still, and the kit row should scroll by hand.
   - Listen to the intro on a real phone: open the site in a new private tab and tap at "Tap to open". The swish should play. An iPhone with the silent switch on plays no Web Audio sound.
5. Optional, only if the owner asks: raise Lighthouse mobile performance (median 63 after round 4, see **Known issues**). Cheapest wins: skip or shorten the intro on phones; drop the sticker's tilt during the pop; give the bento titles breakpoint sizes instead of container queries; defer more of the hero setup until after first paint; render fewer poster images per row on phones; offered item 2(c). Re-measure with the median of 3 runs.
6. When a custom domain is bought: add it in Netlify Domain management, set `site.meta.url` in `src/data/site.ts`, push, then re-scrape in the Facebook debugger. Then check the bottom-right corner for the Netlify badge (item 2(d)).
7. After the event (9 January 2027), any changes (real photos, thank-you copy, removing registration content) need owner content first.

## Waiting on organisers
| Missing | Where it goes in `src/data/site.ts` | Shown now as |
|---|---|---|
| Final bus routes and times | `buses.toCampus`, `buses.fromCampus`; when final, change `buses.note` | proposed routes, labelled "These routes are proposed." |
| What the to-campus times mean (does 10:20 AM mean the bus leaves its first stop?) | `buses.toCampus[].time`, or add a word to the card label | the time as given, no verb |
| One real group photo per section (A to G). Suggested names `photo-section-a.jpeg` to `photo-section-g.jpeg`, at least 2400 px wide (or lower the widths: the script stops on upscaling) | add files to `assets/`, add lines to `scripts/optimize-images.mjs`, run `npm run images`, then set each `sectionPhotos.items[].image` and drop `note: 'Sample image'` (see README "Replace the section photos") | the owner's Batch 57 collage on every section, labelled "Sample image" |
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
| Layout | Night page with coloured section cards (rounded tops, `card-top`); sky hero (light blue, centred); terminal-style kickers (`cd ./about`). Round 4: Venue, Committee and FAQ have soft colour washes; Committee is its own blue card; the footer stays night and ends with the English MU logo at full width | Premium layered look; light git theme fits "The Last Commit". Round 3 (owner request) made the hero sky. Round 4: owner's request |
| Hero | Sky (light blue), centred. Eyebrow "CSE 57 Farewell Programme", title with "Last" in periwinkle and a yellow "Commit" block, ink text, one line with date, time and venue, countdown (ink), campus drawing in full colour at the bottom (`mix-blend-multiply` on the image), "How to register" (`.btn-yellow`) and "What's included" (`.btn-outline`) buttons, full width on phones | Owner's request (round 3); owner asked for a premium, award-level look |
| One home per fact | Date, time and venue: hero. Exact spot and buses: Venue. Fee and deadline: Register (fee also a Numbers stat). FAQ may answer all | Owner asked to stop repeating facts |
| About copy | Yellow card with one large opening line (`about.statement`) and two short paragraphs (`about.paragraphs`). Everyone from the university is welcome (teachers, officials, seniors, juniors, friends from every department). It is Batch 57's farewell. The who/when/where fact grid is gone | Owner asked to fix the dull yellow and stop repeating facts. Removing the grid also removes the "Register by" card that stayed after closing |
| Ticker lines | `site.ticker`: The Last Commit, CSE Batch 57, Sections A to G, Everyone is welcome, Metropolitan University, Sylhet, Farewell 2027. No date, fee or deadline | Owner asked to stop repeating facts; the ticker no longer changes when registration closes |
| Numbers icons and phone loop | Four stats with icons (CSE batch, Sections, Hours, BDT fee). From 48rem one row. Below it, a CSS loop (24 s) that pauses while held | Compact band on phones; no pause buttons (see Moving content) |
| Kit pin on every width | The kit row is a pinned sideways scroll on every width. From 64rem the whole block pins at the top; below it only the row and progress bar pin at the centre. Phone cards are `clamp(15rem,52svh,24rem)` tall. The CSS loop and press-and-hold are gone | Owner's request (round 3): the kit scrolls on every screen size |
| Section photos | New section "Section by section" (id `batch`, after Schedule): tabs A to G (arrow, Home and End keys), swipe, previous and next, "View full size" link to the 2400 px file. Data in `site.sectionPhotos`. The Batch 57 collage on every section for now, labelled "Sample image". A faint section letter slides in from the side the reader moves towards; the photo wipes in after it decodes | Owner asked for a section photo section and sent the collage to use for every section until real photos arrive. Round 3 (owner request) added the letter and the wipe |
| Bus direction tabs | Venue has "To campus" (4 buses) and "Return" (3 buses) tabs, named as in the transport plan ("Arrival at Campus", "Return Bus Service") | Owner asked for clearer bus routes |
| Committee without phones | Team cards show the team name, each member's name and a section chip ("57E"). No phone numbers. `Member.phone` removed. Section CR phones stay in the footer | Owner asked to remove committee phone numbers |
| One Facebook link | `socials` has one entry: the Facebook page. No group, no Instagram | Owner said there is one Facebook page |
| Intro | Sword slash: yellow screen with the hero's wave lines in white. The farewell sticker (`farewell-sticker-360/720/1080.webp`) on a white rounded card, tilted slightly as in About, pops in and waits up to 5 s for a tap; a blade tilted 6 degrees cuts the screen; the halves part (0.3 s), hold a moment and slide away (`part` = `cut` + 0.65 s). Once per browser session (`sessionStorage` key `tlc-intro-seen`, also read by the head script in `index.html`), skipped under reduced motion; Escape skips | Owner asked for a reveal like the reference site, with a sword slash and a swish. Round 3 (owner request): the sticker replaces the title and logo, and the wait is 5 s |
| Tap to cut | The hint (`site.intro.hint`) shows after the pop. A tap (`pointerup`, or Enter or Space on the page) cuts at once with the swish; a tap during the pop is kept and cuts when the hint shows; with no tap the blade comes 5 s after the hint, silent; taps after the blade starts do nothing | Owner's choice. Browsers block sound until a tap, so only a tap can bring the swish, and the page never waits for one. Round 3 (owner request) raised the wait from 1.5 s to 5 s |
| Intro sound | Synthesized with Web Audio (`swish.ts`): a band-passed noise sweep plus three inharmonic sine partials. The context is made only inside the tap and closes 1.5 s after the swish, or at once on Escape (`closeAudio()`) | Nothing to download; no autoplay warning when nobody taps |
| Intro and LCP | The hero title is painted whole under the cover and split only when the intro is armed (phase `armed`). The bottom copy of the lockup (now the sticker) is painted from the start at opacity 0.001. Since round 3 that sticker copy, larger than the title, is the LCP element | LCP counts the first paint even under a cover, but not at opacity 0. Without this the LCP moved to the cut (3.2 s) |
| Intro sticker | The farewell sticker on a white rounded card (`farewell-sticker-*.webp`, from `art-farewell-party-sticker.jpeg`), instead of the logo. `logo-ink` removed | Owner's request (round 3) |
| Theme color | `index.html` theme-color `#E2EDFF` | Matches the sky hero (round 3) |
| Copy voice | Third person for description; imperative for instructions; simple words | Owner rejected first person; readers are non-native English speakers |
| Kit pin | Created at mount, not lazily | The pin adds about 1,400 px of page height; anchor jumps computed before it existed landed short |
| Moving content | No pause buttons (owner decision, 2026-12-03). Mouse hover pauses the ticker and poster wall; press and hold pauses only the numbers marquee; the poster wall also pauses off screen; reduced motion stops all motion | Owner asked to remove all pause buttons. This overrides the WCAG 2.2.2 pause rule from pass 1 (see Known issues). Round 3 (owner request) left only the numbers row on press and hold |
| Anchors | Lenis `anchors: true`, `scroll-margin-top: 5rem` on every `[id]`; sections land 80 px below the top | Lenis already honours scroll-margin; adding an offset doubled it |
| Payment reference | `farewell` + last 3 ID digits + section, e.g. `farewell190E` | Matches the announcement example; no symbols for wallet apps |
| Payment details public | Show bKash, Nagad, bank | Owner confirmed both holders agreed |
| Search indexing | Allowed (no noindex); robots.txt allows all | Owner's choice |
| Google Form | Button opening a new tab (`rel="noopener noreferrer"`), not embedded | Works best in the Facebook in-app browser |
| T-shirt image | Asset `kit-tshirt.jpeg`, logo with cap | Owner: final print |
| Photo frame image | Drawn SVG mockup composited with the CSE57 lockup, labelled "Sample image" | No real photo yet |
| Gallery | Every poster except `poster-rooster.jpeg` (looks like a Disney character) and `poster-coming-soon-copy.jpeg` (duplicate of `poster-coming-soon.jpeg`). Round 4: images load eager once the section is near | Owner's choice; copyright caution. Round 4: lazy images in the clipped rows never loaded (13 of 32 on the live site) |
| Placeholders | `{curly}` strings, shown in a dashed "to fill" style; copy buttons and links hidden for them | Owner wants gaps visible |
| Schedule | The organisers' plan, shown as final with no draft label; long items get a short detail line | Owner said the itinerary is final (the document title still says "Proposed") |
| Bus routes | Two tabs, "To campus" and "Return", one group at a time; the campus stop is a yellow chip (last or first, by position); labelled as proposed | Routes are not final; readers scan for their own stop on a phone |
| Bus stop names | The organisers' spellings; where the document spells one place two ways, the first spelling is used everywhere (Temukhi, Shahidghah, Chouhatta); "Kazir Bazer" fixed to "Kazir Bazar" | One name per place, nothing invented. Replaces the owner's earlier list (Noyashorok and Subhanigat are not in the plan) |
| Committee | By team, 12 cards: team name, each member's name and section ("57E"). Round 4: in its own blue card (`card-top on-blue`), with white team cards and a faint campus drawing at the bottom. No phone numbers; team names simplified ("Design", not "Desgin Coordinator") | Readers look for who handles what; owner asked for no committee phones. Round 4: owner's request for its own card |
| Committee gaps | Retired in pass 2: committee phones are no longer shown, so Shifat's two numbers and Asad Rahman's blank phone do not appear. Kept as a record | Never publish a number that may be wrong |
| Section CRs | A Ihfaz Ahmed, B Aninda Paul Joy, C Mostafizur Rahman, D Mahinur Rahman Pamel, E Ahmed, F and G Md. Tanimur Rahman Mishkat; one row per section | Owner named them; phones come from the committee list |
| Phone links | `Phone.tsx` normalises to 01XXXXXXXXX and links `tel:+88...`; anything else shows as plain text. Used for the section CR table | Numbers may later be typed as +880 or with spaces |
| Cultural sign-up | FAQ item "How can I perform in the cultural segment?" with a link to the organisers' sheet. Not in the Schedule: its items have no links, and the layout is locked | Collaborator request (2026-12-04); the FAQ already supports links, so no layout change |
| Confirmed list | Google Sheet link in Register (also when closed) and the FAQ; one shared sentence (`registration.confirmedNote`) | People check it after paying, even after registration closes |
| Hours stat | Computed from `startsAt`/`endsAt` (8.5); the count-up keeps one decimal for non-whole numbers | Rounding would have shown 9, which is wrong |
| Credit | "Built by CSE 57", in the footer sign-off next to the CSE 57 logo | Owner's choice (read "CSCV27" as CSE 57); round 4: the owner chose the CSE 57 logo next to the credit |
| Host and domain | Netlify free tier, `lastcommit.netlify.app`, GitHub auto-deploy; custom domain later | Owner set it up; keep this address |
| Raw assets | Committed to git (about 9.6 MB) | Lets anyone re-run the image script |
| Content in site.ts | site.ts imports formatters so FAQ, description and numbers follow the key dates and fee | One date to change for the deadline |
| Hero drawing loading | The campus drawing (`campus-drawing-1280/2304.webp`) is in full colour at the bottom of the hero. No preload; lazy, normal priority; `site.images.campus.sizes` sets its sizes. The ink logo is eager but not high priority | The LCP is painted under the intro cover (the sticker copy, or the title when the intro is skipped), so a high-priority preload would only compete with the font and JS |
| Header | Over the hero: ink logo (`logo-cse57-320/640.webp`, `inkLogo()` cut-out from `brand-cse57-logo.jpeg`) and ink links. Paper bar with the same logo after the first scroll. `logo-light` and `logo-ink` removed. Round 4: desktop nav pills (see Nav hover); below 64rem the logo is centred, the menu button is on the right, and there is no Register button; the menu is the full-screen `MobileMenu.tsx` | Owner's request (round 3); round 4 owner's request for the pills and the phone menu |
| CTA system | `.btn-yellow` is the primary (yellow, ink text, ink edge; white on hover). `.btn-primary` is blue (yellow with ink text on hover). `.btn-ink` turns yellow with ink text on hover. `.btn-outline` is the secondary (ink edge and text; ink fill with white text on hover); it replaces `.btn-ghost`. `.btn-light` removed. Text links use `.link` | Owner's request (round 3) |
| Bento cards | Each card has a stroke icon in a ring (`UtensilsIcon`, `MusicIcon`, `CameraIcon`, `BusIcon` in `icons.tsx`, matched by title) and a `0N` label. Titles size with container queries (`cqi`) so they fit at every width | Owner's request (round 3) |
| Asset names | Every original in `assets/` has a descriptive name with a group prefix (`art-`, `banner-`, `brand-`, `kit-`, `photo-`, `poster-`). `assets/README.md` lists each file, what it is and where it is used. The numbered names are gone; this overrides the old "never rename" rule | Owner's request (round 3) |
| University images | Round 4: the English part of the official MU logo, recoloured for night (`mu-logo-english-960/1920/2880.webp`, from `brand-mu-logo.svg`, Wikimedia Commons, CC BY-SA), runs full width at the end of the footer. The white logo (`mu-logo-white-*`) and the `muLogo()` sparkle removal are gone. The MU building photo (`campus-building-800/1600.webp`) is in Venue, downloaded from the university's official site (sources in `assets/README.md`) | Owner's request (round 4): first the coloured logo on paper, then (owner feedback) English only on night; the building photo is from round 3 (owner's request) |
| No people photos | No photos of people unless the owner supplies them. Solid colour backgrounds are preferred. The Batch 57 collage is owner-supplied and stays | Owner decision (round 3) |
| Section washes (Flow) | Venue (sky), Committee (blue) and FAQ (paper) each have three soft colour blobs (`Flow.tsx`, CSS only). Transform-only drift; paused off screen; static under reduced motion; alpha caps in `index.css` | Owner's request (round 4). The site allows one WebGL shader, so no canvas. The caps hold text contrast |
| Committee card | Own blue card (`card-top on-blue`), white text and white team cards, the negative campus drawing at the bottom. No longer continues the Venue card | Owner's request (round 4) |
| Footer end | Night to the end: the sign-off row (white CSE 57 logo, "Built by CSE 57", the department line, `HEAD -> main`), then the English MU logo at full width (white, red, periwinkle-light). No paper panel, no Bangla line | Owner's request (round 4); the owner chose the CSE 57 logo next to the credit, then rejected the paper panel and asked for the English logo only |
| Nav hover | Desktop nav pills turn yellow with ink text on hover. The active underline sits inside the pill | Owner asked for white text; white on yellow is 1.5:1 and fails contrast, so the owner chose ink |
| Phone header and menu | Below 64rem: logo centred, menu button on the right, no Register button. The menu is a full-screen night dialog with numbered links 01 to 06, a yellow Register button while registration is open, and focus and scroll handling (see Architecture) | Owner's request (round 4) |
| Back to top | Round yellow link to `#top` at the bottom right, shown after the first screen | Owner's request (round 4). The Netlify free-plan badge can sit in the same corner; the owner said to ignore it |
| Highlights (`**`) | `**text**` in `site.ts` shows as a marker (`Rich.tsx`). One or two per paragraph. Only in strings rendered through `Rich` or `Value`; never in `meta`, `ticker`, `about.statement`, headings, schedule or kit strings | Owner's request (round 4). SplitText would split `about.statement`, and the asterisks would show in the other strings |
| Gallery eager when near | Gallery images switch to eager once the section is near (`useNearView`) | Lazy images in the clipped poster rows never loaded (13 of 32 on the live site) |

## Architecture
**Page map** (order in `src/App.tsx`)
| # | Section | id | Component | Background | Motion |
|---|---|---|---|---|---|
| 0 | Intro overlay | | `Intro.tsx`, `fx/WaveField.tsx`, `src/lib/swish.ts` | yellow with white wave lines; farewell sticker on a white rounded card | once per browser session; sticker pops in, the hint shows, sword slash (tap or 5 s), halves part and slide away |
| 1 | Header | | `Header.tsx`, `MobileMenu.tsx` | ink logo and links over the hero; paper bar with the same logo after first scroll (`data-scrolled`). Below 64rem: logo centred, menu button right, no Register button | desktop nav pills (yellow with ink text on hover), underline inside the pill via scrollspy; hides on scroll down, returns on up; full-screen phone menu slides in (Escape closes, focus returns, `html.menu-open` locks scroll) |
| 2 | Hero | `top` | `Hero.tsx`, `Countdown.tsx`, `RollingDigits.tsx`, `fx/WaveField.tsx` | sky, centred; campus drawing in full colour at the bottom; wave lines in periwinkle and blue | title chars rise (set up once the intro is armed; shader starts once the title settles), yellow marker sweep, parallax; rolling countdown |
| 3 | Ticker | | `Ticker.tsx` | night | endless GSAP loop from `site.ticker`, faster while scrolling; waits under a mouse; no pause button |
| 4 | About | `about` | `About.tsx` | yellow; sticker on a white rounded card | opening line darkens from faded ink to ink on scroll; paragraphs rise in; sticker parallax |
| 5 | Numbers | `numbers` | `Numbers.tsx` | night; icon in a ring per stat | count up; one row from 48rem, below it a CSS loop (24 s) that pauses while held |
| 6 | Included | `included` | `Included.tsx` | paper; cards night, blue, yellow, white | pinned sideways kit scroll on every width (`pinSpacing: true`); bento cards reveal |
| 7 | Register | `register` | `Register.tsx`, `ReferenceBuilder.tsx`, `PaymentMethods.tsx`, `CopyButton.tsx` | royal blue card, white text; white payment panel | steps and panel reveal; closed state hides steps, payments, form links |
| 8 | Schedule | `schedule` | `Schedule.tsx` | plain night | git graph line draws with scroll; nodes light up; heading sticky on large screens; no date or place line (both are in the hero and Venue) |
| 9 | Batch | `batch` | `SectionPhotos.tsx` | paper | tabs A to G (arrow, Home and End keys), swipe, previous and next; faint section letter slides in; photo wipes in after decode; "View full size" link |
| 10 | Gallery | `gallery` | `Gallery.tsx` | night | two poster rows loop in opposite directions; pauses on hover and off screen; no pause button |
| 11 | Venue | `venue` | `Venue.tsx`, `Flow.tsx` | sky, with a soft wash | exact spot callout (white card, yellow pin chip); Google Maps link; "To campus" and "Return" tabs; campus building photo drifts; route cards swipe on phones, grid from 48rem |
| 12 | Committee | `committee` | `Committee.tsx`, `Flow.tsx` | blue card (`card-top on-blue`), with a soft wash; negative campus drawing at the bottom | heading reveal; 12 white team cards with names and sections, no phone numbers |
| 13 | FAQ | `faq` | `Faq.tsx`, `Flow.tsx` | paper, with a soft wash | heading above the list; accordion, one open at a time; key details in the answers |
| 14 | Footer | `footer`, `contacts` | `Footer.tsx`, `Phone.tsx` (CR table) | night to the end | "See you on 9 January" words rise; the CSE 57 logo, "Built by CSE 57", the department line and `HEAD -> main`, then the full-width English MU logo (gentle scroll drift); form CTA; CR table with tap-to-call numbers; one Facebook link |
| Floating | Back to top | | `BackToTop.tsx` | yellow round button, bottom right | shown after the first screen and at the very bottom (scroll-position check); `visibility: hidden` while hidden; a click moves focus to the hero |

Shared: `SectionHeading.tsx` (kicker + line reveal), `MagneticLink.tsx`, `Picture.tsx` (srcset), `Value.tsx` (placeholder styling), `Phone.tsx` (tap-to-call), `icons.tsx`, `src/lib/interaction.ts` (`holdToPause`, `onTabKey`). `holdToPause` is now used only by Numbers. `Rich.tsx` renders `**text**` as a key detail (used by `Value.tsx`, About, Register and Venue). `Flow.tsx` draws the section washes. `BackToTop.tsx` is rendered by `App.tsx`; `MobileMenu.tsx` by `Header.tsx`.

**Motion system**
- `src/lib/gsap.ts` registers ScrollTrigger, SplitText and `useGSAP` once, and exports `MOTION` and `prefersReducedMotion`. Every animation lives inside `gsap.matchMedia()` with these, so reduced motion turns it off.
- App phases: `intro` > `armed` > `reveal` > `done`. `Intro` calls `onArm` when the hint shows (the hero splits its title and builds its paused timeline under the cover), `onReveal` when the halves start to slide (the hero timeline plays; its canvas starts once the title settles, or at the reveal under reduced motion) and `onDone` at the end (Lenis starts, scroll unlocks). `html.is-intro` locks scrolling; `scrollbar-gutter: stable` stops the layout shifting, so no refresh is needed. `html.intro-boot` (added by the head script in `index.html`, removed at `reveal`) keeps the page yellow behind the cover, including the scrollbar gap.
- Intro timeline (`Intro.tsx`): labels `waitTap` (0.9 s), `slash` (`waitTap` + 5 s), `cut` (`slash` + 0.32 s), `part` (`cut` + 0.65 s); about 7.9 s with no tap, 2.9 s with a tap at the hint. A tap calls `tl.play('slash')`, which skips callbacks on that label, so put only tweens on `slash`. The pieces bleed 24 px past the screen and are clipped with px `clip-path` polygons along the cut (re-clipped on resize). One `TILT` constant drives the blade, the clip and the shader.
- `useNearView` (rootMargin 150%) delays each below-the-fold section's setup until it is near. **Exception:** anything that changes page height (the kit pin) is created at mount.
- SplitText: split when about to animate, `revert()` on complete. Use `aria: 'none'` on paragraphs (an `aria-label` on `<p>` fails accessibility checks).
- The ticker uses one `gsap.quickTo` plus a reusable `delayedCall` for scroll-velocity speed. Never create a tween per scroll frame.
- CSS marquees (Numbers only): `--animate-marquee` is set in an `@theme inline` block, and each element sets its speed with `[--marquee-duration:Ns]`. Each track holds two identical halves; the second is `.loop-copy` (aria-hidden), with no padding or gap (cards use right margins). `holdToPause` sets `data-held` on press (and on mouse hover), and `group-data-[held=true]` pauses the animation. Under reduced motion the copies hide and the rows scroll by hand.
- `WaveField`: one shader, two uses: the intro (while it runs) and the hero (once the title settles). Each run makes a fresh canvas and releases its context at the end. Starts at idle (2 s timeout), or on the next frame with `eager` (intro). Links the shader in the background with `KHR_parallel_shader_compile`; without it, waits 300 ms before asking for the link status. Draws on the GSAP ticker, so the intro's `split` (a ref read every frame) moves the lines in the same frame as the DOM halves. Still frames on software GPUs (SwiftShader, llvmpipe) and under reduced motion, redrawn only when the split moves. Pauses off screen; pixel ratio capped at 1.25 on touch, 1.5 otherwise.
- FAQ calls `ScrollTrigger.refresh()` after a panel opens or closes, because page height changes.
- The kit pin runs on every width. It is created at mount with `pinSpacing: true`, because ScrollTrigger turns pin spacing off under a flex parent (`.kit-pin` is a flex column).
- The hero shader starts after the title settles (the title entry finishes, or the reveal under reduced motion), so it never competes with the rising letters.
- `Flow.tsx` (Venue, Committee, FAQ): CSS only, three transform-only blobs per section. An IntersectionObserver sets `data-on`, which pauses them off screen; static under reduced motion. Never add a canvas here.
- The phone menu locks scroll with `html.menu-open`. A link click removes the class at once, so Lenis lands the section 80 px below the top.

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
- Lazy images inside an overflow-clipped marquee never load until they enter the clip. The poster wall showed 13 of 32 on the live site. Mark them eager once the section is near.
- A ScrollTrigger range toggle switches off at the very end of the page, so a button hides on the last pixel. Compare the scroll position in `onUpdate` instead (`BackToTop.tsx`).
- A `visibility` transition from hidden to visible is still hidden on its first frame, so `focus()` fails. Make the element visible at once on open, and delay only on close (`MobileMenu.tsx`).
- The marker sweep must finish by `entry 100%`. Otherwise text near the bottom of a short screen stays half marked.
- The Netlify free-plan badge (bottom right, 197x64 px) can cover the back-to-top corner. The owner said to ignore it (2026-12-03).
- Hiding the page behind a dialog with `inert`: skip elements that are already inert (they must stay so on close), and restore focus only after `inert` is lifted. `focus()` on an inert element fails without an error. In React, focus in the parent's effect: all cleanups run before the next effects.
- `animation-timeline: view()` follows the nearest scroll container, and `overflow: hidden` makes one. Inside it, the highlight sweep never follows the page. Use `overflow-clip` on wrappers around `**` text on light sections (About, the FAQ answers, with `overflow-hidden` as the fallback where `clip` is missing). Blue and dark sections have no band to sweep, so `overflow-hidden` there (Register) is harmless.
- `overflow: clip` is not a scroll container, so a grid item keeps its content-based minimum height. A `grid-template-rows: 0fr` collapse then needs `min-h-0` as well.
- A vector logo with flat fills can be recoloured by replacing the colour strings in the SVG text before rendering. The edges stay clean, unlike recolouring rendered pixels.
- The wash alpha caps hold text contrast. Raising them breaks white text on the blue wash and slate text on the sky wash.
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
- SplitText `mask: 'words'` wraps each word in an inline-block with `overflow: clip`. That box sits on its bottom edge, not the baseline, so the line jumped 2.4 px when `revert()` ran. Fix: no word masks; each letter gets its own `clipPath` slot, and the title has `font-kerning: none`, so `revert()` moves 0 px.
- ScrollTrigger turns `pinSpacing` off when the pinned element's parent is a flex container. Set `pinSpacing: true` explicitly; without it the bento cards scrolled over the pinned row on phones.
- GSAP interpolates `clip-path` number by number. Use the same units on both ends (`inset(0% 0% 0% 100%)` to `inset(0% 0% 0% 0%)`). A `to()` from a computed `inset(0px 100% 0px 0px)` does not animate and jumps at the end. `gsap.set` adds `duration: 0` to the vars object it gets, so never share one vars object between calls.
- `-webkit-text-stroke` on Mona Sans Variable draws its overlapping contours (lines through E and G). Use a faint fill.
- Changing `src` on a mounted `<img>` keeps the old image until the new one loads, and a remounted (keyed) lazy `<img>` is blank until decoded. For a wipe, key the wrapper, keep it clipped and start after `img.decode()`.
- The official white MU logo (`brand-mu-logo-white.png`, unused since round 4) has a grey four-point sparkle in its bottom-right corner (it looks like an AI-image watermark). Until round 4, `muLogo()` dropped pixels darker than 210 in the web copy.
- `webp()` throws on any width that would enlarge the source. Fix the widths in the script and in `site.ts` together.
- Lighthouse picks the largest element at its first paint. Here two big elements paint early (the hero title under the cover, then the intro sticker as it pops in), and small timing shifts decide which one wins. That alone moves the score by about 5. Read the LCP element of each run before looking for a cause in new code.
- The Chrome browser tool times out at about 45 s per script, and the tab id can change between calls. Keep each script short (load in one call, check in the next), and re-read the tab list when a call says the tab is gone.

## How to verify a change
1. `npm run lint` and `npm run build`: zero errors, zero warnings.
2. `npm run preview -- --port 4174 --strictPort` (port 4173 may be held by an old server, see Lessons learned), then in Chrome:
   - desktop 1440 wide and phone 375 wide (iframe trick); no horizontal scrollbar (`document.documentElement.scrollWidth <= innerWidth`)
   - header links and hero buttons land each section at 80 px from the top
   - copy buttons, reference builder, FAQ by keyboard, mobile menu
   - tabs by keyboard: section photos (A to G) and bus direction ("To campus", "Return") with arrow keys, Home and End
   - marquee hold (phone width): press and hold a number stat; `data-held="true"` and the animation is paused; release resumes. The numbers marquee reads 24 s
   - kit pin check at 375 and 768: the row slides sideways while pinned, and the bento cards start below it
   - content counts match the data, e.g. in the console: `.graph-item` (10), `#committee h3` (12), `a[href^="tel:"]` (7, all section CRs), `.todo` (0 with the current data). Bus cards: 4 under "To campus", 3 under "Return"
   - closed state: temporarily set `closesAt` in the past and check with `npm run dev -- --port 5180` (leaves `dist/` alone), then revert and confirm with `git diff` (never commit it). The Register section shows the closed state, and About shows no "Register by" text
   - no console errors
   - intro: run `sessionStorage.clear()` in the console and reload. Yellow from the first paint; the lockup pops in; "Tap to open" shows; with no tap the blade comes about 5 s after the hint; the cut pauses with offset wave lines and no bright band along it; the halves slide apart and the hero title rises. Clear and reload again, then click at the hint: the slash starts at once (the swish itself needs ears). Escape skips. A reload in the same session shows no intro and has no sticker preload (`document.querySelector('link[rel=preload][as=image]')` is null). Afterwards exactly one `canvas` exists
   - phone menu (375 px): the menu button opens it and focus lands on the close button; Tab stays inside the dialog in both directions; Escape closes it and returns focus to the menu button; choosing a link closes it and lands the section 80 px below the top; `html.menu-open` is gone afterwards
   - back to top: hidden at the top; shown after one screen; still shown at the very bottom of the page; on a phone it does not cover the footer logo
   - poster wall: scroll to Gallery; all 32 posters load (none stay blank) once the section is near
   - flows: Venue, Committee and FAQ show a soft colour wash; the wash moves only while its section is on screen (`data-on`); under reduced motion it stays still
   - key details: each `**` pair shows as a highlight, and no asterisk shows on the page
3. Lighthouse mobile, median of 3: `npx lighthouse@12 http://localhost:4174/ --form-factor=mobile --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new"`. Run it against a server Console Ninja does not touch (see Lessons learned); against `npm run preview` in the project folder, performance reads lower and best practices 96 (the live site sends `charset=UTF-8`). Do not rebuild while it runs. Lighthouse starts with an empty `sessionStorage`, so it always measures the intro. Scores drift with the machine, so always A/B: serve the previous build (a saved `dist/` or a `git worktree` of the last live commit) on port 4175 and the new one on 4174, both from outside the project folder, and run at least 3 interleaved rounds (6 when the gap is small). Last run (2026-12-04, fine-tune round 4, 6 rounds): this build median 63 (62 to 73), the round-3 build median 68 (66 to 70); accessibility, best practices and SEO 100 on every run. The LCP element flips between the hero title (painted under the cover) and the intro sticker; check which one each run reports before blaming new code. Run nothing else heavy meanwhile: other work on the machine lowers the scores.
4. After pushing: Netlify takes about 30 to 60 seconds. Poll `curl -s https://lastcommit.netlify.app/` for something static that changed (e.g. a meta tag; page copy is rendered by React and is not in the HTML), then compare the `assets/index-*.js` and `.css` names with the local `dist/`: the same names mean the same build. Then open the site and repeat the content counts, and `curl` the HTML for the right `og:image` and any new image paths (expect 200).

## Known issues
- Lighthouse mobile performance median is 63 on a clean server after round 4; the round-3 build read 68 in the same rounds (74 when it shipped, on a quieter machine; 94 before the first redesign). The LCP flips between the hero title and the intro sticker (see the round-4 Lighthouse line in **Done**). TBT is the other cost (round 4: 640 to 1,080 ms against 740 to 960 ms for the round-3 build in the same rounds): the first render and the intro shader's first draw (see the round-3 line in **Done**). See Next steps item 5.
- The intro swish plays only after a tap (browser rule), and an iPhone with the silent switch on plays no Web Audio sound. Not yet heard on a real phone.
- The Batch section shows the same Batch 57 collage, labelled "Sample image", on all seven sections until real per-section photos arrive (see Waiting on organisers).
- No pause buttons: owner decision on 2026-12-03, overriding WCAG 2.2.2. Partial mitigations: mouse hover pauses the ticker and poster wall; press and hold pauses the numbers marquee; the poster wall stops off screen; reduced motion stops all motion.
- The numbers marquee keeps running off screen, and so does the ticker (Next steps item 2).
- On phones the footer CR table rows get tall: names wrap and the Copy button stacks under the number. Readable and tappable; polish only if the owner asks.
- Reduced motion and a real phone have not been tested by the owner yet.
- Netlify free-plan badge on the live site: at desktop width it covers back to top (owner: ignore for now; see Next steps item 2(d)).
- The MU logo (Wikimedia Commons, CC BY-SA) has no credit on the site (Next steps item 2(e)).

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
- `src/components/Flow.tsx`: the soft colour washes (Venue, Committee, FAQ), CSS only
- `src/components/Rich.tsx`: `**text**` key details, rendered as `<strong class="hl">`
- `src/components/MobileMenu.tsx`: the full-screen phone menu (opened from `Header.tsx`)
- `src/components/BackToTop.tsx`: the floating back-to-top button
- `src/lib/gsap.ts`: GSAP registration and media queries
- `src/lib/interaction.ts`: press-and-hold pause (`holdToPause`) and tab keys (`onTabKey`)
- `src/lib/format.ts`, `event.ts`, `placeholder.ts`, `clipboard.ts`, `cx.ts`: helpers
- `src/hooks/useSmoothScroll.ts`, `useNearView.ts`, `useMagnetic.ts`, `useNow.ts`, `useActiveSection.ts`
- `src/index.css`: tokens, components, keyframes, reduced-motion rules
- `vite.config.ts`: SEO and preview tags from site.ts
- `scripts/optimize-images.mjs`: image pipeline (`npm run images`)
- `assets/`: originals (never edit or delete; names and sources in `assets/README.md`); `public/images/`: generated
- `README.md`: how-to for people (content, images, logos, publishing); `CONTRIBUTING.md`: setup, branch and PR flow, checks, briefing an AI agent; `AGENTS.md`: pointer for non-Claude agents; `CLAUDE.md`: rules for every session; `assets/README.md`: every original image, its source and where it is used

## Commit history (main)
`093fea6` docs, `0ce9276` assets, `856edb0` scaffold, `a29e78a` images, `ae7b616` content, `c400caa` sections, `54d3037` SEO, `c27d7c7` review fixes, `99fde05` readme, `af3b01b` focus fix, `a099bee` premium redesign, `a6cf0aa` redesign review fixes, `6cf1298` live URL, `0abcc3c` handoff docs, `b643df5` organiser content, `286c181` docs, `8b00a28` redesign pass 2 (premium redesign, dark hero, Mona Sans, section photos), `c08fcf0` docs, `1829757` sword-slash intro, `16bd74c` docs (live check), `1cb85e1` docs (owner approval), `79a2c1f` fine-tune round 3, `6629016` docs (live check), `9ed6389` fine-tune round 4, `970821b` docs (collaborator guide), `97e0c78` docs (live check), then the handoff docs pass (2026-12-04).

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
- 2026-12-03: Fine-tune round 3 (owner request by voice): plan approved; asset renames; sticker intro with a 5 s wait; sky hero with the colour drawing; title settle fix; header and CTA system; kit pin on every width; bento icons; section letter and wipe; MU logo in the footer; Venue campus photo; owner asked for no people photos and solid backgrounds, so Schedule and Footer are plain night; reviewer pass, fixes, re-review; checks at 4 widths. Committed `79a2c1f`, pushed, live check passed (bundle names match, intro plays, no console messages).
- 2026-12-03: Fine-tune round 4 (owner request by voice): section washes in Venue, Committee and FAQ; Committee as its own blue card with a negative campus drawing; exact spot callout; nav pills; full-screen phone menu; back to top; key-detail highlights; gallery images eager once near. The footer first ended on a paper panel with the coloured MU logo; after owner feedback it stays night and ends with the English MU logo (recoloured for night) at full width. Reviewer pass (14 findings, 13 fixed) and re-review; checks at 375, 768, 1024 and 1440; Lighthouse 6-round A/B (median 63 against 68 for the round-3 build; accessibility 100). Committed `9ed6389` and `970821b`, pushed, live check passed (`97e0c78`).
- 2026-12-04: Docs pass for handoff: status, owner feedback from round 4, the re-review fixes, open offers (Netlify badge, MU logo credit, performance) in Next steps, the Lighthouse A/B method and round-4 numbers in the verify steps, Known issues and two lessons (LCP race, browser tool limits). CLAUDE.md phase line and two rules; README, CONTRIBUTING and assets/README brought in line.
- 2026-12-04: Collaborator (Jahid, 57C): cultural segment sign-up sheet added as a new FAQ item with a link (`culturalSheetUrl`); README and HANDOVER updated. On branch `feat/cultural-signup-sheet` for the owner's review.
