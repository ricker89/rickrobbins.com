# START HERE: the homepage changed on 2027-01-01

- **rickrobbins.com is now the 3D museum.** The page is `index.html`, its images and videos are in `home/media/`, and how it works is in `home/CLAUDE.md`. Read that before editing it.
- **The previous homepage is archived** at rickrobbins.com/homepage-2026 (`homepage-2026.html`, hidden from search). Older drafts are still at /v2, /v3 and /v4.
- The museum was built at /v5. That address now redirects to the homepage and the `v5/` folder is gone.
- **Pull before you touch anything** (`git pull origin main`). This was done from a Claude cloud session and pushed to GitHub, so a copy on a Mac or in Dropbox is out of date until it pulls. Don't overwrite GitHub with an older copy.
- The "retired copy" notice below is about the old folder `Clients/Rick Robbins/RickRobbins.com`. If this folder is a clone of `ricker89/rickrobbins.com` that is up to date with `main`, it is the live one and fine to work in.

---

# RETIRED COPY: DO NOT EDIT OR DEPLOY FROM THIS FOLDER

rickrobbins.com now publishes only from GitHub `ricker89/rickrobbins.com` (branch `main`), automatically on every push.
Work in `~/Dropbox/Wordpress Makeover/Clients/RickRobbins.com (New)/rickrobbins.com`. See `~/.claude/CLAUDE.md`.
Deploying from this folder would replace the live site with this old copy. Retired 2026-12-09.

---

# Rick Robbins

I help people help people. Personal brand websites for coaches, seekers, and believers who facilitate holistic and transformational experiences.

---

## Business Config

| Field | Value |
|-------|-------|
| **Business name** | Rick Robbins |
| **What we do** | Create personal brand websites for people who facilitate holistic and transformational experiences — taking their personal essence and packaging it online so they can move from gig worker to business owner |
| **Ideal customer** | The best in their field but stuck working for someone else. Ready to become empowered, take their talent to the highest level, reach more people, and have a bigger effect on the world — just by being who they are |
| **Platforms** | Instagram, LinkedIn, Email, Website |
| **Handles** | IG: @aspiritslife · LinkedIn: linkedin.com/in/robbinsrick · Email: rick@rickrobbins.com · Web: rickrobbins.com |

---

## Brand Voice

| Field | Value |
|-------|-------|
| **Tone** | Casual, wise, deliberate |
| **Always** | Mean every word. Be approachable but carry weight. |
| **Never** | — |

---

## Tools & Tech Stack

- **Email** — client communication
- **GoHighLevel** — CRM, funnels, automations
- **Claude Code** — development, content, automation
- **Genspark.ai** — research and AI tools
- **Teamwork** — project management
- **Adobe CC** — creative and design work

---

## Current Priority

The museum homepage is live (2027-01-01). Next: new Filthy Friday film, new platform film, more work on the wall.

---

## Rules for Claude

- Execute commands without asking for permission repeatedly — just do the work
- Match the casual-wise-deliberate voice in all copy and communication
- Keep it real — no corporate speak, no filler, no fluff

---

## Key Files

| File | Contents |
|------|----------|
| `index.html` | The homepage (3D museum) |
| `home/CLAUDE.md` | How the homepage works and how to add work |
| `home/media/` | Homepage images and videos |
| `homepage-2026.html` | The homepage before 2027-01-01 |

---

## Deploying (read before touching the live site)

- rickrobbins.com deploys **only** from this GitHub repo (`ricker89/rickrobbins.com`, branch `main`). Netlify builds every push.
- **Never** run `netlify deploy` against the rickrobbins-com site (id `48d13870-1ea1-4dbd-ad60-6e4e9612c404`), from any folder. A manual upload replaces the whole site and deletes whatever that folder lacks.
- To add something to the site, put it in this repo, commit and push. Work built elsewhere either moves in here as a subfolder or gets its own Netlify site.
- Undo = `git revert` + push, or republish an older deploy in Netlify.
- Large source files (PSDs, full-size screenshots) stay in Dropbox, not here.
- This repo is **public on GitHub**. Anything committed can be read by anyone, even if the site doesn't show it.

## How projects are organised (Rick, 2026-12-09)
- **One folder per project, at the path of its URL.** Example: `case-studies/sacred-sons/` is rickrobbins.com/case-studies/sacred-sons/. Folder names are lowercase with hyphens (no spaces).
- **Everything for a project lives in that folder.** Public files (the page, `media/`, `fonts/`) sit at the top. Everything behind it (raw captures, source videos, scripts, unused files) goes in that folder's `_private/`.
- **`_private/` never goes online:** `.gitignore` ignores it everywhere, and `.githooks/pre-commit` and `.githooks/pre-push` refuse any commit containing it (`core.hooksPath` = `.githooks`; on a fresh clone run `git config core.hooksPath .githooks`). Never use `--no-verify`, `git add -f` on `_private`, or edit those rules to get around this.
- Start new projects directly in their folder here (with a `_private/`), not in a random folder elsewhere. Moving files: `mv` and then verify, never copy (copies drift apart).
- Each project folder gets a short `CLAUDE.md` (public in the repo, stripped from the website by the build) and, if needed, `_private/CLAUDE.md` for sensitive notes.

| Project | Folder |
|---|---|
| Homepage (museum) | `index.html` + `home/` |
| Sacred Sons case study | `case-studies/sacred-sons/` |
| Lead magnets | `skills/<name>/` |
