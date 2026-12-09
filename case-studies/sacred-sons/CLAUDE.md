# Sacred Sons case study

Live at **rickrobbins.com/case-studies/sacred-sons/**. This page sells Rick as a builder of community platforms. It is not an ad for Sacred Sons.

## Folder
| Path | What | Online? |
|---|---|---|
| `index.html` | The page (static HTML/CSS/JS) | yes |
| `media/`, `fonts/` | Only the files the page uses | yes |
| `_private/` | Everything behind the page: portal captures, raw videos, HyperFrames projects, capture scripts, unused page files | **never** (git-ignored, commits containing it are refused) |

Read `_private/CLAUDE.md` before using captures, the capture tool or the videos.

## Publishing
Edit here, commit and `git push` from the repo root. Netlify publishes automatically. Never `netlify deploy`. See the repo root `CLAUDE.md`.
When adding media: copy the web version into `media/` and keep the source in `_private/`. Only files the page actually references belong outside `_private/`.

## Page rules (from Rick)
- Narrative: Sacred Sons ran on 28 disconnected tools (admin chaos, confused customer journeys, team never in sync). Rick replaced them with one platform, and the AI agent Viktor lets anyone on the team run it.
- Structure: hero, Before (Then/Now), What this is, Viktor, three journeys (Admin, Customer, Team/Back office), What it took, contact.
- The tool count in the headline and hero paragraph must always equal the number of tool chips in the hero (currently 28).
- Hero chips fade in with plain opacity. Each chip has exactly one line to the gold "Connection" hub (Viktor icon) at bottom centre.
- No deal or term-sheet content (pricing, fees, commission, buyout, signing).
- Never show private member writing (journals), the rosters screenshot, or internal admin notes unblurred.
- Don't use the phrase "smart hub".
- Before calling a change done, screenshot the full page at 1440px and 390px and check it for inconsistencies.
