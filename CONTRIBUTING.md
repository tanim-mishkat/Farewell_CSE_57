# Contributing to The Last Commit

This guide is for batchmates and developers who want to help with the site. It also covers the AI agents they use.

## Who to ask

- The owner is the repo owner, `tanim-mishkat` on GitHub. Ask the owner before any design or content change.
- Facts on the site come only from the organisers. Never invent them. If a fact is unknown, use a `{Like this}` placeholder.

## Set up

You need Node.js 22. The version is in `.nvmrc`.

1. Run `git clone https://github.com/tanim-mishkat/Farewell_CSE_57.git`
2. Run `cd Farewell_CSE_57`
3. Run `npm install`
4. Run `npm run dev`, then open the address it prints.

## Make a change

1. Create a branch from `main`, for example `fix/menu-spacing`.
2. Make one small change.
3. Run `npm run lint` and `npm run build`. Both must pass with zero warnings.
4. Check the page at phone width (375 px) and desktop width (1440 px).
5. Follow "How to verify a change" in `HANDOVER.md`.
6. Commit, push your branch, and open a pull request on GitHub.

Only the owner merges into `main`. Every push to `main` deploys the live site. Vercel also builds a preview for each branch and pull request by default, so you can open your change before it is merged.

## Commit messages

- Use conventional messages: `feat:`, `fix:`, `chore:` or `docs:`.
- Keep each commit small.
- Update `HANDOVER.md` in the same commit as the work.

## Rules in short

Full rules are in `CLAUDE.md`. The main ones:

- All content is in `src/data/site.ts`. Components do not hard-code text.
- Write copy in the third person. Do not use "we" or "our". Do not use em dashes.
- Use the palette tokens only. Do not add new colours.
- Reduced motion must stop all motion.
- Do not add new dependencies or a backend.
- Never edit or delete the originals in `assets/`.
- Never change `closesAt` by mistake. Registration closed on 15 December 2026, and a future `closesAt` on `main` reopens it on the live site.
- Replacing a file in `assets/` is not enough: the site shows the copies in `public/images/`. Follow "Change images" in `README.md`.
- Keep alt text, keyboard support and visible focus.

## Using an AI coding agent

- Tell your agent: "Read CLAUDE.md, then HANDOVER.md, before changing anything. Start at 'Start here' and 'Next steps' item 2 (Resume here) in HANDOVER.md."
- Claude Code reads `CLAUDE.md` by itself.
- Other agents read `AGENTS.md`, which points to the same files.

## What not to do

- Do not restructure sections, or change colours, fonts or layout, without the owner's request. The design is approved.
- Do not add photos of people unless the owner supplies them.
- Do not add social links. The Facebook page is the only social channel.
