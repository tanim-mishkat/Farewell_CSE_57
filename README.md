# The Last Commit

The Last Commit is the farewell programme website for CSE Batch 57, Sections A to G, Department of CSE, Metropolitan University, Sylhet.

It is a static site with no backend. Organisers handle registration and payment through the payment numbers and the Google Form.

Live site: https://lastcommit.netlify.app

Every push to `main` on GitHub updates the live site automatically.

Status: the design, content and section layout were approved on 3 December 2026. Changes from here are small fixes and polish, plus organiser content as it arrives.

## Run it on your computer

You need Node.js 22 or newer and npm.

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

## Edit the content

All content is in `src/data/site.ts`. You do not need to change any other file for text, dates or links.

### Key facts

The top of the file has the key facts.

- `startsAt` and `endsAt`: start and end of the programme.
- `opensAt`: when registration opens.
- `closesAt`: when registration closes. See the next section.
- `fee`: the registration fee.
- `formUrl`: the Google Form link.
- `confirmedListUrl`: the organisers' Google Sheet of confirmed payments. `confirmedNote` is the sentence shown with it.
- `facebookPage`: the Facebook page for updates.
- `spot`: the exact place on campus.

Dates are ISO strings, for example `'2027-01-09T11:00:00+06:00'`. The `+06:00` part means Bangladesh time. The site always shows Dhaka time.

### Placeholders

A value written as `{Like this}` is a placeholder.

- The page shows it in a dashed "to fill" style.
- Copy buttons and links are hidden for it.
- To fill it, replace the whole string, braces included.

These values are still placeholder or not final:

1. Bus routes: `buses.toCampus` and `buses.fromCampus` are proposed. When they are final, update them and change `buses.note`.
2. Section photos: all seven sections use one sample image. See "Replace the section photos" below.
3. Guests: the FAQ ("Who can join?" and the fee answer) says registration and the fee are for CSE Batch 57 students. The organisers have not confirmed this yet.

Other content to know about:

- About: `about.statement` (one large opening line) and `about.paragraphs` (two short paragraphs).
- Ticker: `site.ticker`, the short lines that scroll.
- Schedule: `schedule.items`. Add `detail` to an item for a short second line.
- Section photos: `sectionPhotos`, with `lead` and one item per section (`image` and `note`).
- Committee: `committee.teams`, one entry per team, with each member's name and section. The site shows no committee phone numbers.
- Section CRs: `crs`, one row per section. Phone numbers become tap-to-call links.
- Socials: `socials` has one entry, the Facebook page.
- Bus routes: each bus lists its stops in travel order, with `'Campus'` as the last stop (to campus) or the first stop (return).

After you edit:

1. Run `npm run lint`
2. Run `npm run build`
3. Commit and push to `main`. Netlify updates the live site in about a minute.

## Extend or close registration

Change one line: `closesAt` near the top of `src/data/site.ts`.

To extend registration to 20 December 2026, 11:59 PM, use this line:

```ts
const closesAt = '2026-12-20T23:59:59+06:00'
```

To close registration now, set `closesAt` to a time that has already passed.

After the closing time:

- The register section shows "Registration is closed". The "Check the confirmed list" link stays.
- All register buttons and form links hide automatically.
- The deadline in the FAQ changes too, because it reads the same value.

Then commit and push to `main`. Netlify updates the live site.

Registration closes on its own at `closesAt`. You do not need to push anything on the day.

## Add or replace images

Original images are in `assets/`. Never edit or delete them. The names say what each file is; see `assets/README.md`.

Optimised WebP copies are in `public/images/`. The `npm run images` command makes them. It is not part of `npm run build`, so run it by hand.

### Replace an image

1. Put the new file in `assets/`.
2. In `scripts/optimize-images.mjs`, update the matching line. Files are referenced by name, so change the name, and the crop if needed.
3. Run `npm run images`.
4. If the size changed, update `width`, `height` and `alt` in `src/data/site.ts`.
5. Run `npm run dev` and check the page.

The script stops with an error if a width would enlarge the source. Lower the width in the script and in `site.ts`.

The photo frame image is a placeholder drawn by the script (`frameMockup`). To use a real photo, replace that line in the script with the new file.

The script makes the header logo cut-out on a transparent background (`logo-cse57`, from `brand-cse57-logo.jpeg`) and removes a small grey mark from the university logo's web copy.

### Add a gallery poster

1. Add the poster's file name to the `posters` list in `scripts/optimize-images.mjs`.
2. Add a `poster('file-name', alt, square?)` line to `site.gallery.posters` in `src/data/site.ts`. The alt text must say what the poster reads.
3. Run `npm run images`, then check the page with `npm run dev`.

### Replace the section photos

The "Section by section" part of the page shows one sample image for all seven sections until real photos are added.

The sample is `assets/photo-batch-57-collage.jpeg`, with outputs `batch-57-collage-800/1600/2400.webp`. The script crops it to 3:2 and makes 800, 1600 and 2400 px copies. If that file is ever missing, the script draws a plain navy stand-in with the text "Section group photo".

To use a real photo for each section:

1. Add one file per section to `assets/`, for example `photo-section-a.jpeg` to `photo-section-g.jpeg`, at least 2400 px wide.
2. In `scripts/optimize-images.mjs`, add a line for each file, as the `sectionPhoto()` step does.
3. Run `npm run images`.
4. In `sectionPhotos.items` in `src/data/site.ts`, set each item's `image` and remove `note: 'Sample image'`.

## Deploy to Netlify

The site is live at https://lastcommit.netlify.app. The Netlify project `lastcommit` is connected to this GitHub repo.

**Every push to `main` deploys automatically.** Netlify runs `npm run build` and publishes `dist/`. There is nothing else to do.

To check a deploy, open the project in Netlify and look at Deploys.

### Set it up again (only if the project is ever deleted)

1. In Netlify, choose "Add new project", then "Import an existing project".
2. Choose GitHub, then this repo.
3. Netlify detects Vite. Build command `npm run build`, publish directory `dist`.
4. Put the new address in `site.meta.url` in `src/data/site.ts`, then push.

### Custom domain (later)

1. In Netlify, open Domain management and add the domain.
2. Follow the DNS steps that Netlify shows.
3. Set `site.meta.url` in `src/data/site.ts` to the new address, for example `https://example.com`.
4. Push to `main`. Link previews and search results then use the new address.

### Facebook preview

After you change the link or the image, paste the URL in the Facebook Sharing Debugger at https://developers.facebook.com/tools/debug/. Click "Scrape Again".

## How the page looks and moves

- Fonts: Mona Sans for titles and text, Instrument Serif italic for a few accent words, Geist Mono for the small `cd ./about` style labels.
- Colours come from the posters and the CSE57 logo. The page is dark navy. The ticker, numbers, schedule, gallery and footer sit on it directly. The hero is light blue. The other sections are coloured cards with rounded tops.
- Motion uses GSAP and Lenis (smooth scrolling). The hero background is a small WebGL animation of wavy lines.
- The ticker and poster rows pause when the mouse is over them. On phones, the numbers row pauses while you press and hold it. The kit row slides sideways as you scroll, on every screen size.
- There are no pause buttons.
- People who turn on "reduce motion" on their phone or computer get a still page. Reduced motion stops all motion.
- The intro shows once per browser session. A yellow screen with moving white lines shows the farewell sticker on a white card. A tap (or about 5 seconds) sends a sword slash across the middle, and the screen splits to show the page. Only a tap plays the swish sound, because browsers block sound until you tap. Escape skips the intro.
- The intro hint text is `intro.hint` in `src/data/site.ts`.

To change colours or fonts, see `src/index.css` and the design rules in `CLAUDE.md`.

## Project structure

```
assets/                       Original images. Never edit or delete. See assets/README.md.
public/images/                Optimised WebP images, made by npm run images.
scripts/optimize-images.mjs   Image pipeline.
src/data/site.ts              All content.
src/data/types.ts             Content types.
src/components/               One component per section.
src/components/fx/            The WebGL wave-line shader (hero and intro).
src/lib/                      Helpers: formatting, event phase, placeholders, GSAP setup, press-and-hold and tab keys, intro sound.
src/hooks/                    React hooks: smooth scroll, lazy animation setup, clock.
src/index.css                 Style tokens and animations.
vite.config.ts                Build config. Adds SEO and link-preview tags.
HANDOVER.md                   Current status and next steps.
CLAUDE.md                     Project rules.
```

## For the next developer

Read `HANDOVER.md` first. It has the current status, next steps, the organiser facts, every decision with its reason, the architecture, lessons learned and how to verify a change. Then read `CLAUDE.md` for the project rules.
