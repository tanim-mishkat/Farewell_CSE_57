# HANDOVER

Live status of the project. A new session (or a person) should be able to resume from this file alone.
Update it after every milestone, in the same commit as the work. Overwrite the sections here. Round-by-round history, the commit list and the session log are in `HISTORY.md` (append the session log there).

## Start here (new session)
These steps work on any machine.
1. Clone https://github.com/tanim-mishkat/Farewell_CSE_57 and open the folder. Use Node.js 22 (see `.nvmrc`).
2. Run `npm install`, then `npm run lint` and `npm run build`. Both must pass with zero warnings.
3. Read this file, then `CLAUDE.md` (standing rules). Other AI agents read `AGENTS.md`, which points to the same files.
4. Run `git log --oneline -5`, `git status` and `git branch -a`. Work in progress may sit on a branch that is waiting for the owner to merge (see **Next steps**, the roadmap).
5. Read **Fine-tuning phase** before changing anything: the design and content are approved.
6. Go to **Next steps** below. Item 1 says exactly where to resume.
7. Who pushes: only the owner pushes to `main` (a push deploys). Collaborators push a branch and open a pull request (`CONTRIBUTING.md`).
8. Only if you use VS Code with Console Ninja: read the Console Ninja lesson in **Lessons learned** before you run Lighthouse.

## Project
"The Last Commit" is the farewell programme website for CSE Batch 57 (Sections A to G), Department of CSE, Metropolitan University, Sylhet.
It is a static one-page site. It shows the facts and links to the organisers' Google Form. Registration and payment are handled by hand by the organisers. No backend.

- Live site: https://mucse57.com (Vercel). `www.mucse57.com` and the old https://lastcommit.netlify.app forward to it; https://mu-cse-57.vercel.app serves the same build.
- Repo: https://github.com/tanim-mishkat/Farewell_CSE_57 (branch `main`)
- Hosting: Vercel project `mu-cse-57`, connected to the GitHub repo (moved from Netlify on 2026-12-04). **Every push to `main` deploys production** (Vite defaults: build `npm run build`, output `dist/`). `vercel.json` sets caching and security headers. The old Netlify site stays connected only to forward links (`netlify.toml`).

## Last updated
2026-12-07, owner session: the updated The Last Commit poster in the intro and About (`farewell-poster-*.webp`; the card page keeps the old sticker), real group photos for Sections A and B (one shared photo), C, E, and F and G (one shared collage), the schedule's `HEAD -> main` pill centred vertically, batch years confirmed (2022 to 2026), the owner's footer credit link changed to the Facebook share link they sent, and the owner said no MU logo credit. Later the same day: Section E and the shared F and G photos; only Section D still shows the sample. Pushed and live-checked (`f494689`, bundle `main-BF4UoWlv.js`). Then (owner: section photo changes were slow): the section tabs now pre-fetch their photos, and F and G use the final collage (`photo-section-fg-final.jpeg`).

Before that: 2026-12-05, owner session, second push of the day. Owner requests in this batch: the photo card page made livelier (CSS in `src/card/card.css`: float, pops, step badges, confetti; drag only on the photo frame; round back button), smooth scroll on every page (Lenis through a GSAP-free shared hook), the Venue bus tabs as a segmented control, the stop finder spacing and focus ring, and Open Peeps avatars on the home card samples. A confetti sideways scroll on phones was fixed while testing. The site moved to the domain mucse57.com (Next steps item 1). PR #1 (`c7f8dd8`) and PR #2 (`7976b38`) are merged; the owner's merge is their approval. See **Next steps** items 1 and 2 (roadmap in item 3).

## Current status
Registration is open until 15 December 2026, 11:59 PM (Dhaka) and closes on its own. The organisers may extend it: change `closesAt` (README "Extend or close registration"). The programme is on 9 January 2027.

- **Hosting: Vercel at https://mucse57.com (2026-12-05).** Moved from Netlify on 2026-12-04; the old Netlify address forwards to the new one. See **Next steps** item 1.
- **PR #2 is live** (merged by the owner, 2026-12-04). The owner's session checked the live site: lint and build pass; the live bundle names match a local build of `main`; headless Chrome at 1440 and 375: no console messages, no horizontal overflow at 375, one canvas, counts 10 / 12 / 6 call links / 0 placeholders, 17 highlights; `/card/` loads no GSAP (Lenis was added to it on 2026-12-05), and a photo, name and section draw into the card. The findings after the merge were fixed on 2026-12-05 (roadmap P1).
- **Phase: fine-tuning, plus an approved roadmap.** On 2026-12-03 the owner approved all design, content and section design ("major structure is in place"). See **Fine-tuning phase**. On 2026-12-04 a collaborator approved a roadmap of safe fixes and features (**Next steps** item 2); the owner approves each one by merging its PR.
- Last full check (2026-12-04, collaborator, `jahid-dev` up to F4): lint and build pass; headless Chrome at 375 and 1440; Lighthouse mobile, 3 interleaved rounds on clean servers: this stack median 80, the live round-4 build median 81 in the same rounds (noise); accessibility, best practices and SEO 100 on every run. Scores on this machine read higher than the owner's 63, so only compare builds measured in the same rounds. Details in `HISTORY.md`.
- Content: Sections A and B (one shared photo), C, E, and F and G (one shared collage) have real group photos (2026-12-07); the Batch 57 collage stands in for D. Still waiting on the Section D photo, final bus routes and times, and the other items in **Waiting on organisers**.
- Code: the 2026-12-04 post-merge findings are fixed (2026-12-05, roadmap P1).
- The owner has been told about (no reply yet): the Lighthouse drop after round 4. The MU logo credit is decided: no credit (owner, 2026-12-07).
- The intro swish has not been heard on a real phone yet (Next steps item 6).

**Key dates that change the site by themselves (no deploy):**
| When (Dhaka) | What happens |
|---|---|
| 15 Dec 2026, 11:59 PM | Closed state: register steps, payments and form links hide; the confirmed-list link stays |
| 9 Jan 2027, 11:00 AM | Countdown changes to "Happening now" |
| 9 Jan 2027, 7:30 PM | Countdown changes to "Thank you, CSE 57" |

## Fine-tuning phase (from 2026-12-03)
The owner approved all design, content and section design after the sword-slash intro went live, and said the major structure is in place. The approved baseline is `1829757` plus the docs commits after it. From here, the work is fine-tuning. The round-3 and round-4 changes (listed in `HISTORY.md`) were owner requests and are part of the approved baseline.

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
4. Commit with a conventional message (`fix:` for polish), HANDOVER.md in the same commit. The owner pushes to `main` (their "update the site" means push); a collaborator pushes a branch and opens a PR. After the merge, do the live check (verify step 4).

## Owner and working style
- The owner is a graduating CSE 57 student who built this with Claude. Windows + VS Code. Not deploying with the CLI: Vercel is connected to GitHub.
- Wants action, not long question rounds. Expects premium, award-site quality. Gave strong feedback twice:
  1. The first design was too white and too plain. Asked for colour, smoother motion, GSAP/WebGL, premium fonts, more creative sections.
  2. Copy must be third person. "We did this" in the About section was rejected. Never use "we" or "our".
- Second pass on 2026-12-03 (by voice): make it premium and award-level, change the font, fix the dull About yellow, stop repeating facts, remove all pause buttons, add a section photo section, clearer bus routes, committee without phone numbers, only one Facebook page (no group, no Instagram). Section CR phone numbers stay.
- Often types by voice. Read intent, not spelling: "third breaker" meant third bracket, i.e. curly braces `{ }` for placeholders; "CSCV27" meant "CSE 57"; bus stop names now come from the organisers' transport plan (see Decisions).
- Said "no need to change url" (2026-12-03): keep the Netlify address `lastcommit.netlify.app`. Superseded on 2026-12-04 by the domain mucse57.com (**Next steps** item 1). `site.meta.url` must match the live address, which is required for link previews.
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
- Batch years: 2022 to 2026 (owner, 2026-12-07; the posters write "2022-26"). Recorded only; the site copy does not show them, and adding them is a copy change for the owner to ask for.
- Section photos (owner, 2026-12-07): Sections A and B share one group photo, and F and G share one collage.
- Facebook page for updates: https://www.facebook.com/mucse57. It is the only social link (owner, 2026-12-03): no group, no Instagram.
- Owner confirmed Ahmed and Subroto agreed to their payment details being public.

## Next steps
1. **Domain switch (mucse57.com): done on 2026-12-05.** Left for the owner: re-scrape https://mucse57.com in the Facebook Sharing Debugger (item 6). How it is set up, for reference:
   - Vercel project `mu-cse-57`, Settings, Domains: `mucse57.com` is connected to Production (the main address); `www.mucse57.com` redirects to it (308). Vercel issued the HTTPS certificates; `http://` redirects to `https://`.
   - DNS at Hostinger (hPanel, Domains, mucse57.com, DNS / Nameservers; nameservers lunar.dns-parking.com and solar.dns-parking.com): A `@` to `216.198.79.1` and CNAME `www` to `ba3c2687dec3aaac.vercel-dns-017.com`, both TTL 300 (Hostinger allows 60 to 86400). Keep the `_dmarc` TXT, the SPF TXT (`v=spf1 -all`) and the empty MX: together they stop fake email from the domain. Before the switch, `@` pointed to Hostinger's parking IP 2.57.91.91.
   - `site.meta.url` is `https://mucse57.com`, so the canonical, Open Graph, robots.txt, sitemap.xml, event data, share link, calendar entry and the address on the photo cards all use it.
   - The root `netlify.toml` forwards every `https://lastcommit.netlify.app/*` link to the same path on mucse57.com (forced 301). It works only while the Netlify site stays connected to the repo: do not delete that Netlify site. `public/_headers` was deleted (the headers are in `vercel.json`).
   - The switch was done in two pushes (owner's choice), so link previews never pointed to an address that did not open yet.
2. **Resume here:** the roadmap in item 3. Take the first row that is not done, one branch and one PR at a time (they all touch this file, so parallel PRs conflict). Base a new branch on the newest unmerged one, and say in the PR which one to merge first. Also expect fine-tune requests (follow **Fine-tuning phase**) and organiser content (**Waiting on organisers**). For any change: follow **How to verify a change**, update this file in the same commit, then the live check after the merge (verify step 4).
3. **Roadmap.** Approved by the collaborator Jahid Hasan (57C) on 2026-12-04; the owner approves each item by merging its PR. Features may go live as soon as each is ready.

   | # | Item | Branch | Status |
   |---|---|---|---|
   | | Cultural segment sign-up sheet in the FAQ | `jahid-dev` | live (PR #1) |
   | S1 | `public/_headers`: `/assets/*` cached a year (immutable), `/images/*` a day with a week of stale-while-revalidate, plus nosniff, SAMEORIGIN, referrer and permissions policies (moved to `vercel.json` on 2026-12-04) | `jahid-dev` | live (PR #1) |
   | S2 | Event JSON-LD in `index.html`, built from site.ts in `vite.config.ts` | `jahid-dev` | live (PR #1) |
   | S3 | Registration flips exactly at `closesAt` (`useBefore`), no more page re-render every minute. Handles a far-off deadline if registration is extended | `jahid-dev` | live (PR #1) |
   | S4 | Ticker and numbers row pause off screen (`useOnScreen`, shared with `Flow`) | `jahid-dev` | live (PR #1) |
   | S5 | `robots.txt` and `sitemap.xml` generated by `vite.config.ts` from `meta.url` | `jahid-dev` | live (PR #1) |
   | S6 | `engines.node >= 22` in package.json | `jahid-dev` | live (PR #1) |
   | S7 | README: payment, kit, gallery, section photo and `meta.url` rows | `jahid-dev` | live (PR #1) |
   | S8 | This file slimmed; history moved to `HISTORY.md`; who pushes made clear | `jahid-dev` | live (PR #1) |
   | F1 | Add to calendar: an `.ics` file built from site.ts plus a Google Calendar link, in Schedule | `jahid-dev` | live (PR #1) |
   | F2 | Share button: the phone's share sheet, else copies the link, in the footer (no WhatsApp button: the share sheet already offers it) | `jahid-dev` | live (PR #1) |
   | F3 | Find my bus stop: a stop picker in Venue that lists the buses for that stop, both ways (`BusStopFinder.tsx`, built from `buses`; times are each bus's start time) | `jahid-dev` | live (PR #1) |
   | F4 | Event-day schedule: on 9 January the Schedule marks "Now" and "Next" by itself (times parsed from `schedule.items`, so keep the "h:mm AM" format; refreshes once a minute, only on the day) | `jahid-dev` | live (PR #1) |
   | F5 | Archive mode: after the event the site stays up as the batch's archive (collaborator, 2026-12-04). **On hold: the owner decides what hides after the event.** Proposal: hide Register and its buttons, the bus routes and stop finder, the calendar links, and the fee, payment, registration and bus FAQ items. Collaborator's choice for the footer line after the event: "Thank you, CSE 57." (the words the hero countdown already uses) | | on hold |
   | F6 | Performance **without changing any animation** (collaborator: "no compromise with animation"). Investigated 2026-12-04, no change made: the LCP is the hero title and 87% of it is render delay (the app must run first). The 100 ms first layout is the browser's own start-up cost: it stays the same with `#root` hidden, and turning off the container queries or the gallery does not change it. The real cost is script evaluation of the one bundle; lazy-loading sections would change page height after mount (breaks the anchor rule). Next idea, only with the owner: prerender the HTML at build so the title paints before the script runs | `jahid-dev` (docs only) | investigated |
   | F7 | Bangla option | | dropped (collaborator: not needed) |
   | F9 | Collaborator fine-tune round (2026-12-04): hero drawing rises behind the buttons as a backdrop, and the first hero button says "Register" on phones; kit photo frame mockup holds the Batch 57 collage; drawings with light CSS motion (`IncludedArt.tsx`, `.art-*` in index.css, only on screen, off under reduced motion) for the kit extras card and the Food and Celebration cards, the collage in Photography, the campus drawing in Transport; add-to-calendar as buttons; committee members get round photo slots with initials (`Avatar.tsx`, `Member.photo`); section CRs as cards (`CrCards.tsx`, F and G share one card); Jahid Hasan (57C) added to Media and documentation; filler removed (`HEAD -> main`, the `01` to `04` corner numbers, the prefilled `190E` in the reference builder); section photos lead says each real photo replaces the sample; footer credits band ("Designed and developed by", three Facebook-linked cards), "© 2026 CSE Batch 57" instead of "Built by CSE 57", the MU logo as a faint backdrop (reverses two round-4 owner choices: flag at merge). Lighthouse A/B (3 rounds): median 61 vs live 57, CLS unchanged, others 100. Waiting on: committee portraits (one square photo per person) | `jahid-dev` | live (PR #2) |
   | F8 | Photo card page `/card/` (collaborator request, 2026-12-04): a visitor adds a photo, name and section A to G, picks Post (1080x1350) or Story (1080x1920), zooms and drags the photo, then shares (phone share sheet) or downloads a JPEG. Drawn on a canvas in the browser (`src/card/draw.ts`); the photo is never uploaded. The words change by date (`src/lib/cardPhase.ts`, text in `site.card.phases`): until `closesAt` "I'm going" + "Registration closes 15 December"; then "N days to go" + "See you on 9 January"; on 9 January "Today" + "See you on campus"; after `endsAt` "I was there" + "Thank you, CSE 57.". `?phase=` previews a phase. Linked from its own home section between Register and Schedule (`CardSection.tsx`, yellow card, two sample cards drawn for today's phase with the campus photo standing in for a person) and from the header menu ("Your card"). Its own Vite entry (`card/index.html`), so the card page loads no GSAP (Lenis is shared with the home page since 2026-12-05); the home page now preloads one shared React chunk next to its own. Lighthouse A/B (3 interleaved rounds): home median 63 vs live 60, others 100; `/card/` 82/100/100/100 | `jahid-dev` | live (PR #2) |
   | P1 | Post-merge fixes (found 2026-12-04, fixed 2026-12-05 on the owner's request): hero "What's included" hover (`[&:hover]:bg-ink`, so it also wins after a tap on phones, where Tailwind's `hover:` does not apply); "Make your card" on the yellow section turns white on hover (`.on-yellow .btn-ink:hover`); `roundRect` fallback for iOS 15 in `draw.ts`; card buttons reset in `finally`; card canvases and object URLs released; `ScrollTrigger.refresh()` after a stop is picked; `.ics` link without `download`; the "Now" pill on whole minutes; placeholder contrast (`slate/85`); calendar buttons on one line at 360. Also found and fixed: the header bar went clear after any `ScrollTrigger.refresh()` (picking a stop, opening an FAQ item); `onRefresh` sets it again | | live (owner's push) |
4. **Offered to the owner, not yet approved.** Do it only after a yes.
   - (a) Netlify badge: resolved by the move to Vercel (2026-12-04). Vercel adds no badge. The old Netlify address now forwards to mucse57.com. No action needed.
   - (b) MU logo credit: resolved. The owner said no credit is needed (2026-12-07). Do not add one.
5. Questions for the owner, when they next send content (see **Waiting on organisers**): whether the bus routes are final; what the to-campus times mean.
6. Owner checks (not doable by Claude):
   - After the domain switch (item 1), paste https://mucse57.com into the Facebook Sharing Debugger (https://developers.facebook.com/tools/debug/) and click "Scrape Again" once.
   - Open the live site on a real phone; tap a section CR number in the footer to check it calls; press and hold the numbers row to check it stops; open the phone menu; scroll to the very bottom and check the university logo and the back-to-top button.
   - Open it once with Windows Settings > Accessibility > Visual effects > Animation effects off. Nothing should move: no intro, the ticker, numbers and kit rows should sit still, and the kit row should scroll by hand.
   - On a real phone (also inside the Facebook app): tap "Share the site" in the footer (share sheet opens), tap "Other calendars (Apple, Outlook)" in Schedule (the calendar offers to add the event; the link no longer forces a download, so also try it inside the Facebook app on an iPhone: a blank page or raw text there means it needs a fallback), pick a stop under University buses. Open `/card/`, choose a photo from the gallery, make a card, tap "Share the card" and "Download the card". Inside the Facebook app a download may not start; the finished card then shows below with "press and hold to save".
   - Listen to the intro on a real phone: open the site in a new private tab and tap at "Tap to open". The swish should play. An iPhone with the silent switch on plays no Web Audio sound.

## Waiting on organisers
| Missing | Where it goes in `src/data/site.ts` | Shown now as |
|---|---|---|
| Final bus routes and times | `buses.toCampus`, `buses.fromCampus`; when final, change `buses.note` | proposed routes, labelled "These routes are proposed." |
| What the to-campus times mean (does 10:20 AM mean the bus leaves its first stop?) | `buses.toCampus[].time`, or add a word to the card label | the time as given, no verb |
| Group photo for Section D (all others are in). Suggested name `photo-section-d.jpeg`. Larger is better; list only widths up to the photo's own width (the script stops on upscaling) | add files to `assets/`, add lines next to `section-c` in `scripts/optimize-images.mjs`, run `npm run images`, then add the letters to `sectionPhotoFiles` (see README "Replace the section photos") | the Batch 57 collage, labelled "Sample image" |
| Real photo frame photo | add to `assets/`, change `frameMockup()` in `scripts/optimize-images.mjs`, run `npm run images`; drop `note: 'Sample image'` | drawn mockup labelled "Sample image" |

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
| About copy | Yellow card with one large opening line (`about.statement`) and two short paragraphs (`about.paragraphs`). Everyone is invited (teachers, officials, seniors, juniors, friends from every department); only Batch 57 students register and pay, guests just come (owner, 2026-12-05). It is Batch 57's farewell. The who/when/where fact grid is gone | Owner asked to fix the dull yellow and stop repeating facts. Removing the grid also removes the "Register by" card that stayed after closing |
| Ticker lines | `site.ticker`: The Last Commit, CSE Batch 57, Sections A to G, Everyone is welcome, Metropolitan University, Sylhet, Farewell 2027. No date, fee or deadline | Owner asked to stop repeating facts; the ticker no longer changes when registration closes |
| Numbers icons and phone loop | Four stats with icons (CSE batch, Sections, Hours, BDT fee). From 48rem one row. Below it, a CSS loop (24 s) that pauses while held | Compact band on phones; no pause buttons (see Moving content) |
| Kit pin on every width | The kit row is a pinned sideways scroll on every width. From 64rem the whole block pins at the top; below it only the row and progress bar pin at the centre. Phone cards are `clamp(15rem,52svh,24rem)` tall. The CSS loop and press-and-hold are gone | Owner's request (round 3): the kit scrolls on every screen size |
| Section photos | New section "Section by section" (id `batch`, after Schedule): tabs A to G (arrow, Home and End keys), swipe, previous and next, "View full size" link to the 2400 px file. Data in `site.sectionPhotos`. Real photos where they exist (`sectionPhotoFiles` in site.ts: A and B share `section-ab`, F and G share `section-fg`, C has `section-c`, E has `section-e`; 2026-12-07); the Batch 57 collage, labelled "Sample image", for the rest. Photos show whole (`object-contain` on night) so no one at the edge is cut off; the A and B photo is wider than 3:2, so it shows night bands above and below. After the first tab pick the photo loads eagerly (a lazy image fully clipped by the wipe never loads). Speed (owner, 2026-12-07): once the section is near (`useNearView`), the other photos are fetched and decoded one at a time with the same `srcset` and `sizes` (`SIZES`, the real content width), so a tap finds them ready; skipped under Save-Data. Section photos have a 1200 px copy (most phones pick it) and quality 72. Measured on a 390 px 3x phone with throttled 4G: the wait after a tap fell from 85 to 354 ms to one frame (6 to 17 ms); section photo bytes from 997 KB to about 520 KB. The 0.8 s wipe is unchanged. The Photography card uses `site.images.collage`, not the section A photo. A faint section letter slides in from the side the reader moves towards; the photo wipes in after it decodes | Owner asked for a section photo section and sent the collage to use for every section until real photos arrive. Round 3 (owner request) added the letter and the wipe |
| Bus direction tabs | Venue has "To campus" (4 buses) and "Return" (3 buses) tabs, named as in the transport plan ("Arrival at Campus", "Return Bus Service") | Owner asked for clearer bus routes |
| Committee without phones | Team cards show the team name, each member's name and a section chip ("57E"). No phone numbers. `Member.phone` removed. Section CR phones stay in the footer | Owner asked to remove committee phone numbers |
| One Facebook link | `socials` has one entry: the Facebook page. No group, no Instagram | Owner said there is one Facebook page |
| Intro | Sword slash: yellow screen with the hero's wave lines in white. The farewell sticker (`farewell-sticker-360/720/1080.webp`) on a white rounded card, tilted slightly as in About, pops in and waits up to 5 s for a tap; a blade tilted 6 degrees cuts the screen; the halves part (0.3 s), hold a moment and slide away (`part` = `cut` + 0.65 s). Once per browser session (`sessionStorage` key `tlc-intro-seen`, also read by the head script in `index.html`), skipped under reduced motion; Escape skips | Owner asked for a reveal like the reference site, with a sword slash and a swish. Round 3 (owner request): the sticker replaces the title and logo, and the wait is 5 s |
| Tap to cut | The hint (`site.intro.hint`) shows after the pop. A tap (`pointerup`, or Enter or Space on the page) cuts at once with the swish; a tap during the pop is kept and cuts when the hint shows; with no tap the blade comes 5 s after the hint, silent; taps after the blade starts do nothing | Owner's choice. Browsers block sound until a tap, so only a tap can bring the swish, and the page never waits for one. Round 3 (owner request) raised the wait from 1.5 s to 5 s |
| Intro sound | Synthesized with Web Audio (`swish.ts`): a band-passed noise sweep plus three inharmonic sine partials. The context is made only inside the tap and closes 1.5 s after the swish, or at once on Escape (`closeAudio()`) | Nothing to download; no autoplay warning when nobody taps |
| Intro and LCP | The hero title is painted whole under the cover and split only when the intro is armed (phase `armed`). The bottom copy of the lockup (now the sticker) is painted from the start at opacity 0.001. Since round 3 that sticker copy, larger than the title, is the LCP element | LCP counts the first paint even under a cover, but not at opacity 0. Without this the LCP moved to the cut (3.2 s) |
| Intro sticker | The Last Commit poster on a white rounded card (`farewell-poster-*.webp`, cut from the patterned square `poster-the-last-commit-2022-26.jpeg`, quality 72; also in About; preloaded by the head script in `index.html`). It replaced the farewell sticker on 2026-12-07; the photo card page still draws the old sticker (`farewell-sticker-720.webp`) | Owner's request (round 3; poster update 2026-12-07) |
| Theme color | `index.html` theme-color `#E2EDFF` | Matches the sky hero (round 3) |
| Copy voice | Third person for description; imperative for instructions; simple words | Owner rejected first person; readers are non-native English speakers |
| Kit pin | Created at mount, not lazily | The pin adds about 1,400 px of page height; anchor jumps computed before it existed landed short |
| Moving content | No pause buttons (owner decision, 2026-12-03). Mouse hover pauses the ticker and poster wall; press and hold pauses only the numbers marquee; the poster wall, ticker and numbers row also pause off screen; reduced motion stops all motion | Owner asked to remove all pause buttons. This overrides the WCAG 2.2.2 pause rule from pass 1 (see Known issues). Round 3 (owner request) left only the numbers row on press and hold |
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
| Section CRs | A Ihfaz Ahmed, B Aninda Paul Joy, C Mostafizur Rahman, D Mahinur Rahman Pamel, E Ahmed, F and G Md. Tanimur Rahman Mishkat; one row per section | Owner named them; phones come from the committee list |
| Phone links | `Phone.tsx` normalises to 01XXXXXXXXX and links `tel:+88...`; anything else shows as plain text. Used for the section CR table | Numbers may later be typed as +880 or with spaces |
| Cultural sign-up | FAQ item "How can I perform in the cultural segment?" with a link to the organisers' sheet. Not in the Schedule: its items have no links, and the layout is locked | Collaborator request (2026-12-04); the FAQ already supports links, so no layout change |
| Confirmed list | Google Sheet link in Register (also when closed) and the FAQ; one shared sentence (`registration.confirmedNote`) | People check it after paying, even after registration closes |
| Hours stat | Computed from `startsAt`/`endsAt` (8.5); the count-up keeps one decimal for non-whole numbers | Rounding would have shown 9, which is wrong |
| Credit | "Designed and developed by" Tanimur Rahman Mishkat, Jahid Hasan and Tanoy Acharjee, each linked to their Facebook profile (`site.credits`); the sign-off row says "© 2026 CSE Batch 57" next to the CSE 57 logo (collaborator request 2026-12-04, replaced "Built by CSE 57") | Owner's choice (read "CSCV27" as CSE 57); round 4: the owner chose the CSE 57 logo next to the credit |
| Host and domain | Vercel project `mu-cse-57` (`https://mu-cse-57.vercel.app`), GitHub auto-deploy, headers in `vercel.json`. Domain `mucse57.com` (bought at Hostinger): root is the main address, `www` redirects to it. After the domain switch, the old Netlify address `lastcommit.netlify.app` becomes a 301 redirect (`netlify.toml`), so shared links keep working | Owner's choice, 2026-12-04 (moved from Netlify, which the owner had set up on 2026-12-03). The redirect keeps links already shared on Facebook working |
| Raw assets | Committed to git (about 9.6 MB) | Lets anyone re-run the image script |
| Content in site.ts | site.ts imports formatters so FAQ, description and numbers follow the key dates and fee | One date to change for the deadline |
| Hero drawing loading | The campus drawing (`campus-drawing-1280/2304.webp`) is in full colour at the bottom of the hero. No preload; lazy, normal priority; `site.images.campus.sizes` sets its sizes. The ink logo is eager but not high priority | The LCP is painted under the intro cover (the sticker copy, or the title when the intro is skipped), so a high-priority preload would only compete with the font and JS |
| Header | Over the hero: ink logo (`logo-cse57-320/640.webp`, `inkLogo()` cut-out from `brand-cse57-logo.jpeg`) and ink links. A solid sky bar with the same logo after the first scroll (paper until 2026-12-05). `logo-light` and `logo-ink` removed. Round 4: desktop nav pills (see Nav hover); below 64rem the logo is centred, the menu button is on the right, and there is no Register button; the menu is the full-screen `MobileMenu.tsx` | Owner's request (round 3); round 4 owner's request for the pills and the phone menu |
| CTA system | `.btn-yellow` is the primary (yellow, ink text, ink edge; white on hover). `.btn-primary` is blue (yellow with ink text on hover). `.btn-ink` turns yellow with ink text on hover; on a yellow section it turns white with an ink edge instead (2026-12-05). `.btn-outline` is the secondary (ink edge and text; ink fill with white text on hover); it replaces `.btn-ghost`. `.btn-light` removed. Text links use `.link` | Owner's request (round 3) |
| Bento cards | Each card has a stroke icon in a ring (`UtensilsIcon`, `MusicIcon`, `CameraIcon`, `BusIcon` in `icons.tsx`, matched by title) and a `0N` label. Titles size with container queries (`cqi`) so they fit at every width | Owner's request (round 3) |
| Asset names | Every original in `assets/` has a descriptive name with a group prefix (`art-`, `banner-`, `brand-`, `kit-`, `photo-`, `poster-`). `assets/README.md` lists each file, what it is and where it is used. The numbered names are gone; this overrides the old "never rename" rule | Owner's request (round 3) |
| University images | Round 4: the English part of the official MU logo, recoloured for night (`mu-logo-english-960/1920/2880.webp`, from `brand-mu-logo.svg`, Wikimedia Commons, CC BY-SA), runs full width at the end of the footer. The white logo (`mu-logo-white-*`) and the `muLogo()` sparkle removal are gone. The MU building photo (`campus-building-800/1600.webp`) is in Venue, downloaded from the university's official site (sources in `assets/README.md`) | Owner's request (round 4): first the coloured logo on paper, then (owner feedback) English only on night; the building photo is from round 3 (owner's request) |
| No people photos | No photos of people unless the owner supplies them. Solid colour backgrounds are preferred. The Batch 57 collage is owner-supplied and stays | Owner decision (round 3) |
| Section washes (Flow) | Venue (sky), Committee (blue) and FAQ (paper) each have three soft colour blobs (`Flow.tsx`, CSS only). Transform-only drift; paused off screen; static under reduced motion; alpha caps in `index.css` | Owner's request (round 4). The site allows one WebGL shader, so no canvas. The caps hold text contrast |
| Committee card | Own blue card (`card-top on-blue`), white text and white team cards, the negative campus drawing at the bottom. No longer continues the Venue card | Owner's request (round 4) |
| Footer end | Night to the end: the credits band, then the sign-off row (white CSE 57 logo, "© 2026 CSE Batch 57", the department line), with the English MU logo as a faint full-width backdrop (9% opacity) behind them (collaborator request 2026-12-04; round 4 had it at full strength below). No paper panel, no Bangla line | Owner's request (round 4); the owner chose the CSE 57 logo next to the credit, then rejected the paper panel and asked for the English logo only |
| Nav hover | Desktop nav pills turn yellow with ink text on hover. The active underline sits inside the pill | Owner asked for white text; white on yellow is 1.5:1 and fails contrast, so the owner chose ink |
| Phone header and menu | Below 64rem: logo centred, menu button on the right, no Register button. The menu is a full-screen night dialog with numbered links 01 to 06, a yellow Register button while registration is open, and focus and scroll handling (see Architecture) | Owner's request (round 4) |
| Back to top | Round yellow link to `#top` at the bottom right, shown after the first screen | Owner's request (round 4). On the old Netlify site the free-plan badge could sit in the same corner (the owner said to ignore it). Vercel shows no badge |
| Highlights (`**`) | `**text**` in `site.ts` shows as a marker (`Rich.tsx`). One or two per paragraph. Only in strings rendered through `Rich` or `Value`; never in `meta`, `ticker`, `about.statement`, headings, schedule or kit strings | Owner's request (round 4). SplitText would split `about.statement`, and the asterisks would show in the other strings |
| Gallery eager when near | Gallery images switch to eager once the section is near (`useNearView`) | Lazy images in the clipped poster rows never loaded (13 of 32 on the live site) |
| Guests | Everyone is invited. Only CSE Batch 57 students register and pay; guests do not fill the form or pay, they just come (About paragraph 2, FAQ "Who can join?") | Owner, 2026-12-05 |
| Header bar | Solid sky after the first scroll, with the hairline edge. It was paper at 94%, so the hero title and section text showed through behind the links | Owner asked to improve or remove it (2026-12-05). With no bar, the ink links vanish over night sections. Sky and paper were tested over the hero, About, Numbers and Register at 1440 and 375; sky matched the hero best |
| Stop finder look | The open list is a white card with an ink edge, rounded options, sky on hover and ink for the chosen stop; the arrow flips while open. It uses the customizable select (`appearance: base-select`, Chromium only); other browsers keep their own list. The answer is a white card: "To campus" and "From campus" labels, each bus as its mono name with an ink time pill, as on the route cards | Owner asked to put it on brand (2026-12-05); the native list showed the system blue |
| Card deadline line | The photo card and its home samples say "Registration closes 15 December" until `closesAt`: a deliberate exception to one home per fact | Owner, 2026-12-05 |
| Media and documentation | Jahid Hasan (57C) stays; Md. Tanimur Rahman Mishkat (57F) added | Owner, 2026-12-05 |
| Card page liveliness | Empty preview floats (`.cm-idle`), pops when a photo is added (`.cm-pop`), step badges turn into ink check marks (`.cm-done`), one nudge on Share or Download when ready (`.cm-nudge`), size and section pills pop when picked (`.cm-pick`), and a short confetti burst in palette colours when the card is made (`.cm-confetti`, 16 pieces). All CSS in `src/card/card.css`; off under reduced motion. Also: sky `Flow` wash, yellow preview panel, white form panel, and a hint under the buttons ("Add your name and section first.") | Owner, 2026-12-05: make the card page more lively, still simple to use |
| Card page back button | "Back to the site" is a round yellow icon button (`btn-yellow`, arrow pointing left, 48 px) with `aria-label` and `title` "Back to the site" | Owner, 2026-12-05 |
| Photo picker and drag | Tapping the empty photo frame opens the photo picker. Only the photo frame drags the photo: a transparent `aria-hidden` overlay, placed from `photoFrame()` in `draw.ts` and rotated by the same -3 degree tilt, has `touch-none` and the pointer handlers. A touch elsewhere scrolls the page. The canvas keeps arrow keys and the tap that opens the picker | Owner, 2026-12-05 |
| Smooth scroll on every page | Lenis on every page, including `/card/` and future pages. `useSmoothScroll(enabled = true, clock?)` is GSAP-free; the home page passes `gsapScrollClock`, and the card page calls `useSmoothScroll()` with no clock. Off under reduced motion | Owner, 2026-12-05: smooth scroll on all pages |
| Bus direction tabs | Venue's "To campus" and "Return" tabs are a segmented control: one ink thumb (`.seg-thumb`) slides between two equal halves with `transform` only (500 ms, `cubic-bezier(0.32, 0.72, 0, 1)`), labels change colour on the same curve, and the thumb shrinks slightly while pressed. Still `role="tablist"` with arrow keys; off under reduced motion | Owner, 2026-12-05 |
| Stop finder spacing | Picker options have a gap (`margin-block: 0.1875rem`), so the selected (ink) and hover (sky) pills do not touch; the keyboard focus ring sits inside the pill (`outline-offset: -2px`) | Owner, 2026-12-05 |
| Home card avatars | The two home sample cards show Open Peeps avatars in palette colours (DiceBear, style open-peeps, CC0, by Pablo Stanley), not the campus photo. They are illustrations, not photos of people | Owner, 2026-12-05: chose Open Peeps |

## Architecture
**Page map** (order in `src/App.tsx`)
| # | Section | id | Component | Background | Motion |
|---|---|---|---|---|---|
| 0 | Intro overlay | | `Intro.tsx`, `fx/WaveField.tsx`, `src/lib/swish.ts` | yellow with white wave lines; The Last Commit poster on a white rounded card | once per browser session; sticker pops in, the hint shows, sword slash (tap or 5 s), halves part and slide away |
| 1 | Header | | `Header.tsx`, `MobileMenu.tsx` | ink logo and links over the hero; solid sky bar with the same logo after the first scroll (`data-scrolled`; `onRefresh` sets it again after `ScrollTrigger.refresh()`). Below 64rem: logo centred, menu button right, no Register button | desktop nav pills (yellow with ink text on hover), underline inside the pill via scrollspy; hides on scroll down, returns on up; full-screen phone menu slides in (Escape closes, focus returns, `html.menu-open` locks scroll) |
| 2 | Hero | `top` | `Hero.tsx`, `Countdown.tsx`, `RollingDigits.tsx`, `fx/WaveField.tsx` | sky, centred; campus drawing in full colour at the bottom; wave lines in periwinkle and blue | title chars rise (set up once the intro is armed; shader starts once the title settles), yellow marker sweep, parallax; rolling countdown |
| 3 | Ticker | | `Ticker.tsx` | night | endless GSAP loop from `site.ticker`, faster while scrolling; waits under a mouse; no pause button |
| 4 | About | `about` | `About.tsx` | yellow; The Last Commit poster on a white rounded card | opening line darkens from faded ink to ink on scroll; paragraphs rise in; sticker parallax |
| 5 | Numbers | `numbers` | `Numbers.tsx` | night; icon in a ring per stat | count up; one row from 48rem, below it a CSS loop (24 s) that pauses while held |
| 6 | Included | `included` | `Included.tsx` | paper; cards night, blue, yellow, white | pinned sideways kit scroll on every width (`pinSpacing: true`); bento cards reveal |
| 7 | Register | `register` | `Register.tsx`, `ReferenceBuilder.tsx`, `PaymentMethods.tsx`, `CopyButton.tsx` | royal blue card, white text; white payment panel | steps and panel reveal; closed state hides steps, payments, form links |
| 7a | Card | `card` | `CardSection.tsx` (page: `card/index.html`, `src/card/`) | yellow card; two sample cards (post and story), tilted | heading reveal; samples drawn when near |
| 8 | Schedule | `schedule` | `Schedule.tsx` | plain night | git graph line draws with scroll; nodes light up; heading sticky on large screens; no date or place line (both are in the hero and Venue) |
| 9 | Batch | `batch` | `SectionPhotos.tsx` | paper | tabs A to G (arrow, Home and End keys), swipe, previous and next; faint section letter slides in; photo wipes in after decode; "View full size" link |
| 10 | Gallery | `gallery` | `Gallery.tsx` | night | two poster rows loop in opposite directions; pauses on hover and off screen; no pause button |
| 11 | Venue | `venue` | `Venue.tsx`, `Flow.tsx` | sky, with a soft wash | exact spot callout (white card, yellow pin chip); Google Maps link; "To campus" and "Return" tabs; campus building photo drifts; route cards swipe on phones, grid from 48rem |
| 12 | Committee | `committee` | `Committee.tsx`, `Flow.tsx` | blue card (`card-top on-blue`), with a soft wash; negative campus drawing at the bottom | heading reveal; 12 white team cards with names and sections, no phone numbers |
| 13 | FAQ | `faq` | `Faq.tsx`, `Flow.tsx` | paper, with a soft wash | heading above the list; accordion, one open at a time; key details in the answers |
| 14 | Footer | `footer`, `contacts` | `Footer.tsx`, `CrCards.tsx`, `Phone.tsx` (CR cards) | night to the end | "See you on 9 January" words rise; credits band (three linked cards); the CSE 57 logo, "© 2026 CSE Batch 57", the department line, over the faint full-width English MU logo (gentle scroll drift); form CTA; CR cards (section letter, name, tap-to-call number, copy; F and G share one); one Facebook link |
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
- `useSmoothScroll(enabled = true, clock?)` (`src/hooks/useSmoothScroll.ts`, shared, GSAP-free): every page calls it once. With no clock, Lenis runs its own frame loop (`autoRaf`). The home page passes `gsapScrollClock` (`src/lib/gsap.ts`), which drives Lenis from `gsap.ticker` and calls `ScrollTrigger.update` on scroll. Off under reduced motion.
- The card page (`/card/`) uses Lenis through `useSmoothScroll()` with no clock, and no GSAP. Its lively CSS is in `src/card/card.css` (imported in `src/card/main.tsx`) and stops under reduced motion.
- Card drag overlay: `photoFrame(size)` in `src/card/draw.ts` gives the frame square in card pixels; `CardMaker` turns it into percentages of the canvas. A transparent `aria-hidden` overlay with `touch-none` and the pointer handlers sits over it, rotated by the same -3 degree tilt, so only the frame drags the photo.
- Segmented control (Venue bus tabs): `.seg-thumb` in `src/index.css`; `--seg` holds the active index; the thumb moves with `transform` only (500 ms).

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
- On the old Netlify site (free plan), a "Powered by Netlify" badge script and an HTML comment were injected into the live page. That was Netlify, not the site code. Vercel does not inject them.
- In Git Bash, backticks inside a double-quoted `node -e "..."` run as shell commands. For Markdown edits with backticks, use the Edit tool or a script file.
- A `vite preview` from an earlier session may still hold port 4173. Use `--port 4174` rather than trusting the old server: it can serve a stale file list after a rebuild.
- The owner's VS Code has the Console Ninja extension. It injects a 70 KB script into local Vite pages, before `<meta charset>`. Local Lighthouse then shows best practices 96 (charset) and lower performance. It is not in `dist/` and not on Vercel; check with `curl -s localhost:4174 | head -c 200`.
- A `loading="lazy"` image inside an element clipped to nothing (the section photo wipe starts at `inset(0 0 0 100%)`) never loads, so code waiting on its `decode()` waits for ever. It hid while every tab showed the same cached collage. Load such images eagerly once they are needed.
- `site` uses `satisfies Site`, which keeps the inferred type. An optional field that no data sets does not exist on `site.x`, so components cannot read it. Remove the field or set it in the data.
- Confetti or anything that flies outside its box can make a phone page scroll sideways. Clip the page wrapper with `overflow-x: clip` (`overflow-x-clip`), not `hidden`, which makes a scroll container. Safari 15 has no `overflow: clip`, so also unmount such pieces when they finish (the card confetti unmounts on its last `animationend`) (the card page, 2026-12-05).
- Stopping a background `npm run preview` or `npm run dev` task leaves the `node ... vite.js` child process running (it happened in every session so far), and Vite then refuses a new preview ("Found another Vite preview process for this project"). Find the PID on the port (`netstat -ano | Select-String ':4174 '`), check its command line (`Get-CimInstance Win32_Process -Filter "ProcessId=<pid>"`), and stop it only if it is this project's Vite.
- A reviewer agent that reads the working tree during a temporary test edit (e.g. `closesAt` in the past) reports it as a bug. Do temporary edits when no agent is reading, and confirm with `git diff` that they are gone before committing.
- Lazy images inside an overflow-clipped marquee never load until they enter the clip. The poster wall showed 13 of 32 on the live site. Mark them eager once the section is near.
- A ScrollTrigger range toggle switches off at the very end of the page, so a button hides on the last pixel. Compare the scroll position in `onUpdate` instead (`BackToTop.tsx`).
- A `visibility` transition from hidden to visible is still hidden on its first frame, so `focus()` fails. Make the element visible at once on open, and delay only on close (`MobileMenu.tsx`).
- The marker sweep must finish by `entry 100%`. Otherwise text near the bottom of a short screen stays half marked.
- The old Netlify site's free-plan badge (bottom right, 197x64 px) could cover the back-to-top corner. The owner said to ignore it (2026-12-03). Vercel shows no badge (2026-12-04), so this is resolved on Vercel.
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
- Vercel ignores Netlify's `public/_headers` and `_redirects`. Headers go in `vercel.json` at the repo root.
- Everything in `public/` is served on every host, so Netlify-only files there become downloadable on Vercel (e.g. `/_headers`). Netlify-only rules that should not be served go in `netlify.toml` at the repo root.
- When the Chrome browser extension is not connected, drive the installed Chrome headless over the DevTools protocol (Node 22 has a built-in `WebSocket`; no puppeteer needed). Start Chrome with `--headless=new --remote-debugging-port=9555 --user-data-dir=<temp folder>`, open a tab with `PUT /json/new`, set the width with `Emulation.setDeviceMetricsOverride`, skip the intro by setting `sessionStorage` key `tlc-intro-seen` before load, scroll in steps so lazy sections run, and wait 3 to 4 s before judging images.
- Changing `src` on a mounted `<img>` keeps the old image until the new one loads, and a remounted (keyed) lazy `<img>` is blank until decoded. For a wipe, key the wrapper, keep it clipped and start after `img.decode()`.
- The official white MU logo (`brand-mu-logo-white.png`, unused since round 4) has a grey four-point sparkle in its bottom-right corner (it looks like an AI-image watermark). Until round 4, `muLogo()` dropped pixels darker than 210 in the web copy.
- `webp()` throws on any width that would enlarge the source. Fix the widths in the script and in `site.ts` together.
- Lighthouse picks the largest element at its first paint. Here two big elements paint early (the hero title under the cover, then the intro sticker as it pops in), and small timing shifts decide which one wins. That alone moves the score by about 5. Read the LCP element of each run before looking for a cause in new code.
- The Chrome browser tool times out at about 45 s per script, and the tab id can change between calls. Keep each script short (load in one call, check in the next), and re-read the tab list when a call says the tab is gone.
- `ScrollTrigger.refresh()` jumps every scroller to 0 while it measures, then back, in one task. State that an `onUpdate` writes from `self.scroll()` can be left at its top-of-page value: the header bar went clear after a stop pick or an FAQ open. Set it again in `onRefresh`, which runs after the scroll is restored.
- Tailwind v4 wraps `hover:` in `@media (hover: hover)`, so it never applies on phones, while a plain `:hover` rule in `index.css` still applies after a tap. A utility that must beat such a rule uses `[&:hover]:`.
- The customizable select (`appearance: base-select` on the select and on `::picker(select)`) styles the open list in Chromium. Keep it under `@supports (appearance: base-select)` and keep `appearance-none` for other browsers. In headless Chrome the list opens on a real click (`Input.dispatchMouseEvent`).

## How to verify a change
1. `npm run lint` and `npm run build`: zero errors, zero warnings.
2. `npm run preview -- --port 4174 --strictPort` (port 4173 may be held by an old server, see Lessons learned), then in Chrome:
   - desktop 1440 wide and phone 375 wide (iframe trick); no horizontal scrollbar (`document.documentElement.scrollWidth <= innerWidth`)
   - header links and hero buttons land each section at 80 px from the top
   - copy buttons, reference builder, FAQ by keyboard, mobile menu
   - tabs by keyboard: section photos (A to G) and bus direction ("To campus", "Return") with arrow keys, Home and End
   - marquee hold (phone width): press and hold a number stat; `data-held="true"` and the animation is paused; release resumes. The numbers marquee reads 24 s
   - kit pin check at 375 and 768: the row slides sideways while pinned, and the bento cards start below it
   - content counts match the data, e.g. in the console: `.graph-item` (10), `#committee h3` (12), `a[href^="tel:"]` (6: one per CR card; F and G share one), `.todo` (0 with the current data). Bus cards: 4 under "To campus", 3 under "Return"
   - closed state: temporarily set `closesAt` in the past and check with `npm run dev -- --port 5180` (leaves `dist/` alone), then revert and confirm with `git diff` (never commit it). The Register section shows the closed state, and About shows no "Register by" text
   - no console errors
   - intro: run `sessionStorage.clear()` in the console and reload. Yellow from the first paint; the lockup pops in; "Tap to open" shows; with no tap the blade comes about 5 s after the hint; the cut pauses with offset wave lines and no bright band along it; the halves slide apart and the hero title rises. Clear and reload again, then click at the hint: the slash starts at once (the swish itself needs ears). Escape skips. A reload in the same session shows no intro and has no sticker preload (`document.querySelector('link[rel=preload][as=image]')` is null). Afterwards exactly one `canvas` exists
   - phone menu (375 px): the menu button opens it and focus lands on the close button; Tab stays inside the dialog in both directions; Escape closes it and returns focus to the menu button; choosing a link closes it and lands the section 80 px below the top; `html.menu-open` is gone afterwards
   - back to top: hidden at the top; shown after one screen; still shown at the very bottom of the page; on a phone it does not cover the footer logo
   - poster wall: scroll to Gallery; all 32 posters load (none stay blank) once the section is near
   - flows: Venue, Committee and FAQ show a soft colour wash; the wash moves only while its section is on screen (`data-on`); under reduced motion it stays still
   - key details: each `**` pair shows as a highlight, and no asterisk shows on the page
3. Lighthouse mobile, median of 3: `npx lighthouse@12 http://localhost:4174/ --form-factor=mobile --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new"`. Run it against a server Console Ninja does not touch (see Lessons learned); against `npm run preview` in the project folder, performance reads lower and best practices 96 (the live site sends `charset=UTF-8`). Do not rebuild while it runs. Lighthouse starts with an empty `sessionStorage`, so it always measures the intro. Scores drift with the machine, so always A/B: serve the previous build (a saved `dist/` or a `git worktree` of the last live commit) on port 4175 and the new one on 4174, both from outside the project folder, and run at least 3 interleaved rounds (6 when the gap is small). Last run (2026-12-04, fine-tune round 4, 6 rounds): this build median 63 (62 to 73), the round-3 build median 68 (66 to 70); accessibility, best practices and SEO 100 on every run. The LCP element flips between the hero title (painted under the cover) and the intro sticker; check which one each run reports before blaming new code. Run nothing else heavy meanwhile: other work on the machine lowers the scores.
4. After pushing: wait for the Vercel deployment of `main` to finish (check the project page, or the commit's check on GitHub). Then `curl -s https://mucse57.com/` and compare it with the local `dist/index.html`: the Vercel page matched it byte for byte on 2026-12-04. Poll for something static that changed (e.g. a meta tag; page copy is rendered by React and is not in the HTML), then compare the `assets/main-*.js`, `useNow-*.js` and `.css` names with the local `dist/`: the same names mean the same build. Then open the site and repeat the content counts, and `curl` the HTML for the right `og:image` and any new image paths (expect 200). `/card/` should serve the photo card page, and an unknown path should return 404.

## Known issues
- Lighthouse mobile performance median is 63 on a clean server after round 4; the round-3 build read 68 in the same rounds (74 when it shipped, on a quieter machine; 94 before the first redesign). The LCP flips between the hero title and the intro sticker (see the round-4 Lighthouse line in `HISTORY.md`). TBT is the other cost (round 4: 640 to 1,080 ms against 740 to 960 ms for the round-3 build in the same rounds): the first render and the intro shader's first draw (see the round-3 line in `HISTORY.md`). Roadmap item F6 (Next steps item 3) targets this, without changing any animation.
- The intro swish plays only after a tap (browser rule), and an iPhone with the silent switch on plays no Web Audio sound. Not yet heard on a real phone.
- The Batch section shows the Batch 57 collage, labelled "Sample image", for D until its photo arrives (see Waiting on organisers). The A and B photo is only 898 px wide, so it is soft on large screens; a larger copy would fix that.
- No pause buttons: owner decision on 2026-12-03, overriding WCAG 2.2.2. Partial mitigations: mouse hover pauses the ticker and poster wall; press and hold pauses the numbers marquee; the poster wall, ticker and numbers row stop off screen; reduced motion stops all motion.
- On phones the footer CR table rows get tall: names wrap and the Copy button stacks under the number. Readable and tappable; polish only if the owner asks.
- Reduced motion and a real phone have not been tested by the owner yet.
- Netlify free-plan badge: gone. Vercel shows none, and the old Netlify address forwards to mucse57.com.
- The MU logo (Wikimedia Commons, CC BY-SA) has no credit on the site (Next steps item 4(b)).
- Stop finder list: on brand only where the browser supports the customizable select (Chrome and Edge, recent versions). Safari (every iPhone) and Firefox show their own list; the answer card looks the same everywhere.
- If the photo card fails to draw (for example very low memory), the buttons come back but no message shows.
- The gallery and ticker speed-ups read `getVelocity()` in `onUpdate`. A `ScrollTrigger.refresh()` (resize, phone rotation, a stop pick, an FAQ open) briefly reads as a big scroll, so a row on screen can run fast for about 0.3 s. Fix if it shows: skip `onUpdate` between the `refreshInit` and `refresh` events. From code review (2026-12-05); not checked in a browser.
- The default "Post (4:5)" size pill plays its pick pop once when the page loads (the `.cm-pick:has(:checked)` animation runs on first paint). Left as is (2026-12-05).
- The empty-card float (`.cm-idle`) keeps running when the preview is scrolled off screen. It is one transform animation, so cheap. Left as is (2026-12-05).

## Key files
- `src/data/site.ts`: all content; key dates, fee and form link at the top
- `src/data/types.ts`: content types
- `card/index.html`, `src/card/CardMaker.tsx` (form, drag, share and download), `src/card/draw.ts` (the canvas card, both sizes), `src/lib/cardPhase.ts` (which card by date), `src/card/card.css` (its lively CSS, imported in `src/card/main.tsx`): the photo card page `/card/`. `photoFrame(size)` in `draw.ts` places the drag overlay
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
- `src/lib/gsap.ts`: GSAP registration and media queries; `gsapScrollClock` (drives Lenis from the GSAP ticker on the home page)
- `src/lib/interaction.ts`: press-and-hold pause (`holdToPause`) and tab keys (`onTabKey`)
- `src/lib/format.ts`, `event.ts`, `placeholder.ts`, `clipboard.ts`, `cx.ts`: helpers
- `src/hooks/useSmoothScroll.ts` (shared by every page, GSAP-free), `useNearView.ts`, `useMagnetic.ts`, `useNow.ts` (countdown clock), `useActiveSection.ts`, `useBefore.ts` (flips once at a moment, e.g. `closesAt`), `useOnScreen.ts` (`data-on` for CSS pauses)
- `src/lib/calendar.ts`: the programme as a Google Calendar link and an `.ics` file. `vite.config.ts` writes `the-last-commit.ics` into the build and serves it in dev
- `vercel.json`: Vercel headers (caching and security). `netlify.toml`: forwards the old Netlify address to mucse57.com (Next steps item 1). `vite.config.ts` also writes the event JSON-LD, `robots.txt` and `sitemap.xml`
- `src/index.css`: tokens, components, keyframes, reduced-motion rules
- `vite.config.ts`: SEO and preview tags from site.ts
- `scripts/optimize-images.mjs`: image pipeline (`npm run images`)
- `assets/`: originals (never edit or delete; names and sources in `assets/README.md`); `public/images/`: generated
- `HISTORY.md`: what each round did, the commit list and the session log
- `README.md`: how-to for people (content, images, logos, publishing); `CONTRIBUTING.md`: setup, branch and PR flow, checks, briefing an AI agent; `AGENTS.md`: pointer for non-Claude agents; `CLAUDE.md`: rules for every session; `assets/README.md`: every original image, its source and where it is used
