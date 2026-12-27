# The Last Commit

The Last Commit is the farewell programme website for CSE Batch 57, Sections A to G, Department of CSE, Metropolitan University, Sylhet.

It is a static site with no backend. The site shows the facts and links to the Google Form. Organisers handle registration and payment.

Live site: https://mucse57.com

Status: the design, content and section layout were approved on 3 December 2026. Registration closed on 15 December 2026, and the programme is on 9 January 2027. Changes from here are small fixes, polish and organiser content as it arrives. `HANDOVER.md` has the full status and next steps.

## Run it on your computer

You need Node.js 22. The version is in `.nvmrc`. npm comes with Node.js.

1. Open a terminal in VS Code. Go to Terminal, then New Terminal.
2. Run `git clone https://github.com/tanim-mishkat/Farewell_CSE_57.git`
3. Run `cd Farewell_CSE_57`
4. Run `npm install`
5. Run `npm run dev`
6. Open the address it prints. It is usually http://localhost:5173

These are the npm scripts in `package.json`.

| Script | What it does |
|---|---|
| `npm run dev` | Starts the site on your computer for testing. |
| `npm run build` | Checks types and builds the site into `dist/`. |
| `npm run preview` | Serves the built `dist/` folder, to check the build. |
| `npm run lint` | Runs ESLint. Warnings count as errors. |
| `npm run images` | Rebuilds `public/images/` from `assets/`. Run by hand. |

## Change text, dates and links

All text, dates and links are in `src/data/site.ts`. You do not need to change any other file for these.

| To change | Where in `src/data/site.ts` |
|---|---|
| Event date and time | `startsAt`, `endsAt` |
| Registration fee | `fee` |
| Payment window start | `opensAt` |
| Registration deadline | `closesAt` |
| Google Form link | `formUrl` |
| Confirmed list link | `confirmedListUrl` |
| bKash and Nagad numbers and holders | `wallets` |
| Bank account details | `bank` |
| Payment reference format | `reference` |
| Exact spot on campus | `spot` |
| Programme schedule | `schedule.items` |
| Add-to-calendar entry (title, place, note) | `schedule.calendar` (date and time come from `event`) |
| Bus routes | `buses` |
| Farewell kit items and pictures | `kit` |
| Section photos | `sectionPhotos` |
| Gallery posters and banners | `gallery` |
| Committee | `committee.teams` |
| Section CRs and phone numbers (shown only on `/cr-information/`) | `crs` |
| FAQ | `faq` |
| Cultural segment sign-up sheet | `culturalSheetUrl` |
| Message sent with the footer share button | `share` |
| Photo card page: title, intro line and the words for each phase | `card` |
| About text | `about` |
| Scrolling ticker lines | `ticker` |
| Facebook page | `facebookPage` |
| Site address (for link previews, search and the sitemap) | `meta.url` |

Notes:

- Dates are ISO strings, for example `'2027-01-09T11:00:00+06:00'`. The `+06:00` part means Bangladesh time. The site always shows Dhaka time.
- A value written as `{Like this}` is a placeholder. The page shows it in a dashed "to fill" style, and hides copy buttons and links for it. To fill it, replace the whole string, braces included.
- To mark a key detail, wrap it in double asterisks, for example `**Everyone is welcome.**`. The page shows it with a yellow marker. Use one or two per paragraph. Use it only in About paragraphs, Register steps, the confirmed list note, the bus note and FAQ answers. Do not use it in headings, the schedule, the kit list, the ticker or `about` statement.
- The photo card (`/card/`) picks its words by date, in Dhaka time: `registering` until `closesAt`, then `countdown` (`{days}` becomes the days left), `today` on 9 January, and `after` once `endsAt` has passed. To see another phase's card before its day, open `/card/?phase=today` (or `registering`, `countdown`, `after`).
- Each bus lists its stops in travel order. `'Campus'` is the last stop on a bus to campus, and the first stop on a return bus.

This value is not final yet:

- Bus routes: `buses.toCampus` and `buses.fromCampus` are proposed. When they are final, update them and change `buses.note`.

After you edit:

1. Run `npm run lint`
2. Run `npm run build`
3. Commit and push to `main`. Vercel updates the live site.

## Extend or close registration

Registration closed on its own on 15 December 2026, 11:59 PM. Reopen it only if the organisers ask.

Change one line: `closesAt` near the top of `src/data/site.ts`. A future time opens registration again, with the payment details and form links.

For example, to accept registrations until 2 January 2027, 11:59 PM, use this line:

```ts
const closesAt = '2027-01-02T23:59:59+06:00'
```

To close registration now, set `closesAt` to a time that has already passed.

After the closing time:

- The register section shows "Registration is closed". The "Check the confirmed list" link stays.
- All register buttons and form links hide automatically.
- The deadline in the FAQ changes too, because it reads the same value.

Then commit and push to `main`. Vercel updates the live site.

Registration closes on its own at `closesAt`. You do not need to push anything on the day.

## Change images

Original images are in `assets/`. Never edit or delete them. The file names say what each file is. `assets/README.md` lists every file.

Optimised WebP copies are in `public/images/`. The site uses these copies.

`npm run images` makes the copies from the originals. Run it by hand after you add or change an original. It is not part of `npm run build`. The script stops with an error if a width would be bigger than the original image. If that happens, lower the width in the script and in `src/data/site.ts`.

Each file name starts with a group prefix: `art-`, `banner-`, `brand-`, `kit-`, `photo-` or `poster-`. Keep this pattern for new files.

### Replace an image

1. Add the new original to `assets/`. Give it the right prefix, and list it in `assets/README.md`.
2. In `scripts/optimize-images.mjs`, change the line for the old file so it points to the new file name.
3. On the same line, give the web copies a new name, and check that any `extract` crop fits the new image. The old name can show the old picture to people who visited before, because browsers keep images for a while.
4. Run `npm run images`.
5. In `src/data/site.ts`, update the name, and the `width`, `height` and `alt` if they changed.
6. Delete the old copies from `public/images/`.
7. Run `npm run dev` and check the page.

The photo frame image is a placeholder drawn by the script (`frameMockup`). To use a real photo, replace that line in the script with the new file.

### Add a gallery poster

1. Add the poster's file name to the `posters` list in `scripts/optimize-images.mjs`.
2. Add a `poster('file-name', alt, square?)` line to `site.gallery.posters` in `src/data/site.ts`. The alt text must say what the poster reads.
3. Run `npm run images`, then check the page with `npm run dev`.

Posters are 600 px wide. They are tall (3:4) or square.

### Change a section photo

The "Gallery" section (section photos, `#gallery`, menu label "Gallery") shows a real group photo where one exists (A and B share `photo-section-ab.jpeg`, F and G share `photo-section-fg-final.jpeg`; C, D and E have `photo-section-c.jpeg`, `photo-section-d.jpeg` and `photo-section-e.png`). Every section has a real photo. A section left out of `sectionPhotoFiles` falls back to the sample image. Photos are shown whole (letterboxed on night), so no one at the edge is cut off; to fill the frame, crop the photo to 3:2 in the script, as `batch-57-collage` does.

The sample is `assets/photo-batch-57-collage.jpeg`, with outputs `batch-57-collage-800/1200/1600/2400.webp`. The script crops it to 3:2. It is also the Photography card image and the photo in the frame mockup. If that file is ever missing, the script draws a plain navy stand-in with the text "Section group photo".

To add or replace a section's photo:

1. Add the file to `assets/`, for example `photo-section-d.jpeg` (or `photo-section-fg.jpeg` for a shared photo). Larger is better; the script never enlarges.
2. In `scripts/optimize-images.mjs`, add a line next to `section-c`. List only widths up to the photo's own width.
3. Run `npm run images`.
4. In `sectionPhotoFiles` in `src/data/site.ts`, add the section letter (both letters for a shared photo) with the same widths and the photo's width and height. The "Sample image" label goes away by itself.

Replacing a file in `assets/` alone changes nothing on the site: the page shows the copies in `public/images/`, so steps 2 to 4 are needed too. When you replace a photo, give its web copies a new name in both files (for example `section-d-2022-26`) and delete the old copies, so browsers do not show the old photo from their cache.

### Add a committee photo

Each committee member shows their initials in a circle until a photo is added.

1. Add a square portrait to `assets/`, named `photo-member-<name>.jpeg` (for example `photo-member-jahid-hasan.jpeg`), at least 192 px wide. Use only photos the person agreed to.
2. In `scripts/optimize-images.mjs`, add a line that makes `member-<name>` at 96 and 192 px.
3. Run `npm run images`.
4. In `committee.teams` in `src/data/site.ts`, pass the image as the third value: `member('Jahid Hasan', 'C', img('member-jahid-hasan', [96, 192], 192, 192, ''))`.

### Change a logo

- The CSE 57 logo comes from `assets/brand-cse57-logo.jpeg`. The script makes the ink logo (header), the white logo (phone menu and footer) and the favicons (`favicon.ico`, `icon-32.png`, `icon-192.png`, `apple-touch-icon.png`) from it. To use a new logo, add the new original with the `brand-` prefix, point every `brand-cse57-logo.jpeg` line in the script to it (search the script for the file name), then run `npm run images`.
- The university logo comes from `assets/brand-mu-logo.svg`. The script makes the footer copy from it: the English part only, recoloured for the dark footer (navy to white, grey to light periwinkle, red kept).

## Publish

**Every push to `main` deploys automatically.** Vercel runs `npm run build` and publishes `dist/`. There is nothing else to do.

To check a deploy, open the project `mu-cse-57` in Vercel and look at its deployments.

Collaborators push a branch and open a pull request. Vercel adds a preview link to the pull request by default.

After you change the link or the image, paste the URL in the Facebook Sharing Debugger at https://developers.facebook.com/tools/debug/. Click "Scrape Again".

### Set it up again (only if the project is ever deleted)

1. In Vercel, import the GitHub repo of this project.
2. Vercel detects Vite. Keep the defaults: build command `npm run build`, output directory `dist`.
3. Put the new address in `site.meta.url` in `src/data/site.ts`, then push.

### Custom domain

The site uses the domain mucse57.com, bought at Hostinger and connected to Vercel on 2026-12-05. The steps for any domain are the same.

1. In Vercel, open the project, then Settings, then Domains. Add the domain, and add `www` as a redirect to it.
2. At the DNS provider (for this site, Hostinger: hPanel, Domains, DNS / Nameservers), replace the root A record and the `www` CNAME with the exact values Vercel shows.
3. Wait until Vercel shows "Valid Configuration" and the HTTPS certificate.
4. Set `site.meta.url` in `src/data/site.ts` to the new address (`https://mucse57.com`), then push to `main`. Link previews, search results and the sitemap then use it.
5. Paste the new address in the Facebook Sharing Debugger and click "Scrape Again".

The old address https://lastcommit.netlify.app forwards every link to the same page on mucse57.com (`netlify.toml`). Keep that Netlify site connected to the repo, or old links stop working. Details are in `HANDOVER.md`, Next steps item 1.

## How the page looks and moves

- Fonts: Mona Sans for titles and text, Instrument Serif italic for a few accent words, Geist Mono for the small `cd ./about` style labels.
- Colours come from the posters and the CSE 57 logo. The page is dark navy. The ticker, numbers, schedule, gallery and footer sit on it directly. The hero is light blue. The other sections are coloured cards with rounded tops.
- Venue, Committee and FAQ have soft colour washes that drift slowly. Committee ("Farewell organising committee") is a blue card with a faint drawing of the campus at the bottom: team tabs on phones and tablets, a wall of names with a team filter on computers, both in A to Z order.
- Section CR names and phone numbers are only on the page `/cr-information/`; the home page links to it ("Find your section CR"). Until registration closes, the hero countdown counts to the deadline, then to the programme.
- Key details have a yellow marker.
- On a computer, the menu links sit in the header. On a phone, the menu button opens a full-screen menu. It has numbered links, and a Register button while registration is open.
- A round yellow back-to-top button appears at the bottom right after the first screen.
- The footer stays dark to the end. It shows the "Designed and developed by" credits (`credits` in `src/data/site.ts`), then the CSE 57 logo, the copyright line and the department line, over a faint copy of the English university logo.
- Motion uses GSAP and Lenis (smooth scrolling). The hero background is a small WebGL animation of wavy lines.
- The ticker and poster rows pause when the mouse is over them. On phones, the numbers row pauses while you press and hold it. The kit row slides sideways as you scroll, on every screen size. The washes stop moving when their section is off screen.
- There are no pause buttons.
- People who turn on "reduce motion" on their phone or computer get a still page. Reduced motion stops all motion.
- The intro shows once per browser session. A yellow screen with moving white lines shows The Last Commit poster on a white card. A tap (or about 5 seconds) sends a sword slash across the middle, and the screen splits to show the page. Only a tap plays the swish sound, because browsers block sound until you tap. Escape skips the intro.
- The intro hint text is `intro.hint` in `src/data/site.ts`.

To change colours or fonts, see `src/index.css` and the design rules in `CLAUDE.md`.

## Project structure

```
assets/                       Original images. Never edit or delete. See assets/README.md.
public/images/                Optimised WebP images, made by npm run images.
vercel.json                   Vercel headers (caching and security).
netlify.toml                  Forwards the old Netlify address to mucse57.com.
scripts/optimize-images.mjs   Image pipeline.
src/data/site.ts              All content.
src/data/types.ts             Content types.
src/components/               One component per section, plus Flow (washes), Rich (key details),
                              MobileMenu (phone menu) and BackToTop.
src/components/fx/            The WebGL wave-line shader (hero and intro).
card/index.html, src/card/     The photo card page (/card/): form, canvas drawing, its own entry.
cr-information/index.html, src/cr/   The section CR page (/cr-information/, noindex): names and tap-to-call numbers.
src/lib/                      Helpers: formatting, event phase, placeholders, GSAP setup, press-and-hold and tab keys, intro sound.
src/hooks/                    React hooks: smooth scroll, lazy animation setup, on-screen pause,
                              deadline switch, clock, active section, magnetic buttons.
src/index.css                 Style tokens and animations.
vite.config.ts                Build config. Adds SEO and link-preview tags, structured data, a
                              no-JavaScript fact sheet, robots.txt, sitemap.xml and llms.txt
                              (content built by src/lib/crawl.ts from site.ts).
README.md                     This file.
HANDOVER.md                   Current status and next steps.
HISTORY.md                    What was done in each round, and the session log.
CLAUDE.md                     Project rules.
CONTRIBUTING.md               How to help with the site.
AGENTS.md                     Pointer for other AI agents.
```

## Working with others

To help with the site, read `CONTRIBUTING.md`. `HANDOVER.md` has the current status and next steps. `CLAUDE.md` has the project rules.
