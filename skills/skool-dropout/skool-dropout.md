---
name: skool-dropout
description: Teach your AI the entire contents of any Skool community in 90 seconds — maps all courses and lessons, extracts all text content, downloads all file attachments, and organizes everything into a local knowledge base Claude can reference forever. Requires Playwright MCP and an active Skool login in the Playwright browser.
---

# Skool Dropout

Teach your AI the entire contents of a Skool community's classroom: courses, lessons, text, and downloadable files — organized as a knowledge base Claude can reference in any future conversation.

## Prerequisites

- Playwright MCP connected and working
- User logged into the target Skool community in the Playwright browser (navigate to the community URL and confirm you see the Classroom tab, not a "Log In" button)
- A destination folder path (the user provides this, or default to `~/Dropbox/` or Desktop)

## Input

The user provides a Skool community classroom URL, e.g.:
- `https://www.skool.com/communityname/classroom`
- Or just the community slug: `communityname`

## Workflow

### Phase 1: Map the community

1. Navigate to `https://www.skool.com/{slug}/classroom`
2. Take a snapshot to confirm you're logged in (look for user avatar, not "Log In" button)
3. Extract all course IDs from `window.__NEXT_DATA__.props.pageProps.allCourses`
4. For each course, navigate to its classroom page and extract all lesson links from the sidebar
5. Report to the user: "Found X courses with Y total lessons. Proceeding?"

### Phase 2: Scrape lesson content

Use `browser_run_code_unsafe` for efficiency. For each lesson URL:

1. Navigate to the lesson page (`waitUntil: 'load'`, timeout 20s)
2. Wait 1.2s for React to hydrate
3. Extract from the page:
   - **Text content**: Query `[class*="kLGHls"] p, li, h1-h6, pre, a[href]` and format as markdown
   - **File resources**: Walk React fiber from any element up to `fiber.memoizedProps.module.metadata.resources` (may be JSON string — parse it). Each resource has `file_id`/`fileId`, `file_name`/`fileName`, and `title`.
   - **Video URL**: Check for `iframe[src*="loom"]`, `iframe[src*="youtube"]`, `iframe[src*="vimeo"]`
4. Store results in a JSON structure: `{ course, lesson, text, videoUrl, resources[] }`

Process in batches of 30-40 lessons per `run_code_unsafe` call to avoid timeouts. Store each batch on `window._batchN` via `page.evaluate()`, then save to a JSON file.

### Phase 3: Download file attachments

For each lesson that has resources with a `fileId`:

1. Navigate to the lesson page
2. Find resource elements: `page.$$('.sc-902d74cb-0 > div')`
3. Click each resource element (triggers a preview modal)
4. Wait 1.2s for modal to appear
5. Click the "Download" button: `page.$('button:has-text("Download")')`
6. Wait for Playwright download event (timeout 15s)
7. Press Escape to close modal, wait 400ms
8. Continue to next resource

The Skool download API pattern (for reference/fallback):
- POST `https://api2.skool.com/files/{fileId}/download-url?expire=28800` with credentials
- Returns a signed CloudFront URL at `files.skool.com`

### Phase 4: Organize your knowledge base

Create this folder structure at the destination:

```
{Community Name} (Skool)/
├── 00-INDEX.md                    ← Master index — start here
├── Course-Notes/                  ← One markdown file per course with all lesson text
│   ├── 01---Course-Name.md
│   ├── 02---Course-Name.md
│   └── ...
├── Downloads/                     ← Downloadable files organized by course
│   ├── 01-Course-Name/
│   ├── 02-Course-Name/
│   └── ...
└── batch*.json                    ← Raw scraped data (keep for reprocessing)
```

### Phase 5: Build the index

Write `00-INDEX.md` with:
- Community name, scrape date, course count, lesson count, file count
- Table of all courses: number, name, lesson count, downloads, one-line description
- File organization tree
- Assessment: tier the courses by value (Tier 1 = install/use, Tier 2 = situational, Tier 3 = basic/skip)
- "How to use this knowledge base" section explaining how to reference it in future Claude conversations

### Phase 6: Convert course notes from JSON to markdown

For each course, write a markdown file with:
- Course title and description
- Each lesson as an `## Heading`
- Video URL if present
- Resource list with filenames
- Full extracted text content
- `---` separator between lessons

### Phase 7: Analyze and present capabilities

After ingesting all content, read through the entire knowledge base you just created and present the user with a **"Here's What I Learned"** briefing. This is the key differentiator — the user doesn't need to know what to ask. You tell them what you now know and what you can do.

Structure the briefing as:

#### 1. Knowledge Summary
A 3-5 sentence overview of what the community teaches, the core philosophy, and the skill level it targets.

#### 2. Frameworks & Systems I Learned
List every named framework, system, method, formula, or process taught in the courses. For each one:
- Name of the framework
- Which course/lesson it came from
- One-line description of what it does
- Example: "I can run you through the [Hook Formula] from Module 4 — it's a 3-part structure for writing opening lines that stop the scroll."

#### 3. Templates & Files I Can Use
List every downloadable template, SOP, checklist, swipe file, or worksheet. For each one:
- What it is
- What it's used for
- Example: "There's a [Cold Email Template] in the Downloads — I can fill it in for your specific offer right now."

#### 4. Things I Can Do For You Right Now
Based on what you learned, present 8-12 specific, actionable capabilities as a numbered menu. These should be concrete tasks, not vague suggestions. Examples:
- "Write 10 hooks using the [Hook Formula] from Module 4 for your product"
- "Build a 30-day content calendar using the [Content Pillars] framework from Module 2"
- "Fill in the [Client Onboarding SOP] from the Downloads folder for your business"
- "Quiz you on the key concepts from any module to test your retention"
- "Create a custom implementation plan based on all 6 courses, prioritized for your goals"
- "Rewrite your existing [landing page / email / ad] using the frameworks taught in Module 5"

#### 5. Ask the user what to do first
End with: "Pick a number, or tell me what you're working on and I'll recommend where to start."

## Output

Report to the user:
- Total courses and lessons ingested
- Files downloaded (count and total size)
- Location of the knowledge base
- Then immediately present the Phase 7 briefing — don't wait for them to ask

## Troubleshooting

- **"Log In" button visible**: User needs to log into Skool in the Playwright browser first. Navigate to the community URL and have them enter credentials.
- **Buttons disabled on classroom page**: Course cards are disabled buttons — navigate directly to course IDs, don't try to click them.
- **Page timeout on navigation**: Use `waitUntil: 'load'` not `'networkidle'` — Skool pages have persistent connections that prevent networkidle.
- **No resources found on a page**: Some lessons are video-only with no written content or downloads.
- **Download modal doesn't appear**: The clickable element is `.sc-902d74cb-0 > div` (the inner div), not the outer wrapper.
- **Rate limiting**: Add 1-2s waits between page navigations. Skool doesn't aggressively rate-limit authenticated users.
