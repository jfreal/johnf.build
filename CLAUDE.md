# johnf.build — voice & tone

This is John's personal site. The writing voice is the whole point. Match it. Don't sand it down into corporate.

## The voice in one line

**Candid and friendly. Snarky but optimistic.** Like a smart friend at a bar who builds things, not a LinkedIn post.

## What that means

**Candid.** Lead with the real thing, not setup. Don't bury the verb. Don't over-qualify. If a fact is interesting, just say it.

> Yes: "On a hot side project I'll push close to a hundred commits in a month."
> No: "I've been known to be quite productive on some of my personal projects."

**Friendly.** Warm, second-person where it fits, low-jargon. No "synergy," no "leverage," no "robust solutions." Talk like a human who likes the reader.

**Snarky.** Earn one wink per section. A small parenthetical, a self-aware aside, a line that breaks the fourth wall. Used sparingly so it lands.

> "(Sorry, prompt engineers.)"
> "spot-checked against the source PDFs (yes, really)."

**Optimistic.** Close on the upbeat. Don't be cynical about the work, the tools, or other people. We like our jobs here.

## Mechanics

- **No em dashes (`—`).** John doesn't like them. Use periods. Use parentheses. Use colons. Restructure the sentence. A comma is usually fine.
- **Short sentences are good.** Fragments are good. Vary the rhythm.
- **Specific beats vague.** "Claude Code, sub-agents, MCP servers, evals" beats "modern AI tooling."
- **Active voice.** "I run agents like a small team" not "agents are run by me."
- **No marketing-speak hedges.** Skip "I'd argue," "arguably," "in some sense," "kind of," "sort of." Just say it.
- **Don't oversell.** Snark works because the underlying claim is real. Don't put a wink on a sentence that's already bragging.

## Specificity guardrails

- **Don't generalize from one project to all of them.** "Most of my side projects get a hundred commits a month" is wrong because it isn't true of all of them. "On a hot side project" is honest and still impressive.
- **Numbers are claims.** "~100 commits/mo" is a checkable thing. Don't invent stats to sound better.
- **Names beat categories.** "Pheidi," "ktcalc," "Ordo" beat "various e-commerce and SaaS projects."

## Section-specific notes

- **The site's job.** Personal brand and marketing channel for John's projects, built in public. Not a job hunt: no "hire me," "open to roles," or résumé pitches. The spine is "every tool I built fixes a problem the last one made."
- **The bit.** The site is Farrell & Bots Software Works: John is the foreman,
  the AI agents are the crew. Dry and played straight. The joke is about John
  and the bots, never about the reader or real people's jobs. Every fact under
  the joke is still true.
- **Subpage h1s.** Short lines, with one or two key words in `.hand` (yellow).
  Keep it physical: `build`, `ship`, `show`.
- **The one conversion.** "See how they run each other" under the three
  machines on the home page. It sends readers to `/stack`.
- **Case studies.** One project helping another, told with the real PR, the real bug, the real number. Private repos: name the PR ("Pheidi PR #627"), don't link it. Every claim must be something the code does today. Anything not wired up yet is `"status": "planned"` in `stack.json` and says so.
- **The build order is Pheidi, Merge & Tell, NightForge, Screenery** (dates from git). Tell it in that order. Merge & Tell was retired in December 2026: tell it as history, never as a live product.
- **Front office (the about section).** Three paragraphs, max. Mechanics, then the
  operations point, then the humans-are-the-fun-part close. The close stays warm.
- **Machines and crates (home page).** A machine gets what it does plus the new
  problem it caused. A crate gets one or two sentences and one tangible detail.
- **Product `desc`.** 2–4 sentences. What it is, who it's for or how it came to be, one tangible detail.
- **Testimonials.** Verbatim quotes. Do not edit the voice of the person being quoted.

## Style anti-patterns to reject

- "I'm passionate about..."
- "Results-driven"
- "Synergy" / "leverage" / "robust"
- "At the end of the day"
- Listicles with no specifics ("Communication. Empathy. Leadership.")
- Long appositive clauses set off by em dashes (the dashes are banned anyway)
- Ending a section on a complaint or cynicism
- AI hype without a concrete operation behind it

## Build notes (not voice)

- Static HTML, built with Eleventy. No client-side framework: what ships is
  still plain HTML, two small stylesheets, and vanilla JS.
- Pages live in `src/` as HTML with JSON front matter. The shared head, header,
  nav, and footer come from `src/_includes/layouts/base.njk`.
- Front matter per page: `title` (keep it under 60 characters, suffix
  included), `description` (70 to 160 characters: it's the search snippet),
  optional `ogTitle` / `ogDescription` / `ogType`, and `nav: "home"` on the
  index only. `og:url` and `<link rel="canonical">` come from the page's URL.
- **URLs.** Files build flat (`_site/prove-it-works.html`, via the permalink
  rule in `src/src.json`) and Netlify serves them at the clean URL
  (`/prove-it-works`). The clean URL is canonical: every internal link, the
  sitemap, and the canonical tag use it. Link with `/slug`, never
  `./slug.html`. The `cleanUrl` filter in `eleventy.config.js` does the
  mapping. `src/redirects.njk` builds `_redirects` from `collections.all` so
  every old `.html` address 301s to its clean URL (those are linked from
  outside). Don't change the flat output: `slug/index.html` would make the
  URLs end in a slash.
- **Adding an article:** new file in `src/`, then add it to
  `src/_data/articles.json` (`title` + clean `url`) so it joins the post menu.
- The post menu (`.nav-writing`) is a "Writing" `<details>` drop-down in the
  header listing full post titles. It renders on every page, not just the
  index, so a post can reach its siblings. The current post shows as
  `.nav-current` (a coral pill) instead of a link, and the trigger gets the
  pill too. Only real articles belong in `articles.json`; case studies and
  one-off pages (Ordo, the Kill Team alert) stay out of it and just get the
  back link.
- Stack and NightForge are top-level header items (`.nav-pill`; NightForge
  carries its logo icon), hard-coded in `base.njk`, not in `articles.json`.
  LinkedIn and GitHub are icon links (`.nav-social`).
- NightForge's page is hand-written (`src/nightforge.html`), not generated:
  it uses `href` instead of `page` in products.json, so `src/product.html` doesn't
  also try to build `nightforge.html`.
- **Products** come from `src/_data/products.json`, in display order. On the
  home page a product with a `station` is one of the three machines; the rest
  are crates in the warehouse, worded by `crate`. A new product needs one or
  the other. Product pages use `desc` and `about`, and `meta` (if set) as the
  meta description, since `desc` often runs past 160 characters.
  `src/_data/productLive.js` adds the live parts at build
  time: Screenery screenshots (`lib/screenery.js`, public gallery API) and the product's changelog (`lib/changelog.js`).
  A product with a `page` slug also gets `/<slug>` from `src/product.html`
  (gallery + recent updates). Each product publishes its own public JSON Feed
  (`changelogUrl` in products.json, e.g. `https://pheidi.training/changelog.json`).
  A dead or not-yet-live feed only warns. A Screenery asset name that isn't on
  `@latest` fails the build on purpose. Content only refreshes on a deploy, so
  `netlify/functions/daily-rebuild.mjs` hits a build hook
  (`NETLIFY_BUILD_HOOK_URL`) every morning. That var is read by the function
  at run time, so it needs the Functions scope. Without it the function
  quietly skips the rebuild.
- **The stack** (`/stack`) comes from `src/_data/stack.json`: `nodes`
  (dots, placed by x/y in a 960x520 diagram), `links` (proven integrations,
  one line each, optional `story` URL, `"status": "planned"` draws dashed),
  and `chapters` (the build order, with dates from git). `src/_data/stackGraph.js`
  turns that into curved edge paths and per-product `fits`, which feeds the
  "How it fits" box on every product page. Add a link once and the diagram,
  the stack page list, and both product pages update. Case studies are listed
  in `src/_data/stories.json`; like Ordo, they stay out of `articles.json`.
- An optional `logo` sits above a product page's title. A product with no `url`
  (a private repo) gets no "Visit" link.
- **The factory floor** (home page): the drawing is
  `src/_includes/floor-drawing.njk`, its colors and motion are `css/floor.css`,
  its clicks are `js/floor.js`, and what each robot says is
  `src/_data/robots.json`. Rules for changing it are in `DESIGN.md`.
- **`/youtube-uploader` is for Google, not readers.** It is the privacy policy and terms
  page for John's private YouTube upload tool (`tools/youtube-upload/` in ForgeMaster, Google
  OAuth app named "johnf.build"). Google's OAuth consent screen points at it, so it must stay
  live at that URL and stay true to what the tool does (scopes `youtube.upload` and
  `youtube.readonly`, tokens only on John's computer, nothing shared). It is unlinked on
  purpose: keep it out of the nav, `articles.json`, `stories.json` and the sitemap
  (`eleventyExcludeFromCollections: true`), and keep `"noindex": true` (base.njk turns that
  into a robots meta tag). It is not the site's own privacy policy and does not cover other
  projects. Change the page when the tool's scopes or storage change, and bump its date.
- **No orphan pages.** `npm run build` ends with `scripts/check-orphans.js`
  (also `npm test`), which fails when a page in the sitemap has no link from
  any other built page. A one-off page that isn't a product card or an article
  gets linked from a relevant product page through that product's `related`
  list in `products.json` (the Kill Team reminder hangs off KT24 Calculator and
  EventBell). A page meant to stay unlinked must also stay out of the sitemap,
  like `/youtube-uploader`.
- `src/sitemap.njk` and `src/robots.njk` build `/sitemap.xml` and `/robots.txt`.
  Each sitemap `<lastmod>` is the last git commit to touch the page's file,
  plus any data files in its `lastmodFrom` front matter (`lastModified` filter
  in `eleventy.config.js`). A new page whose content lives in a data file
  should name that file there. Shallow clones get no `<lastmod>` at all.
  The home page carries a `Person` JSON-LD block; product pages carry a
  `SoftwareApplication` block (both in `base.njk`).
- **IndexNow** (`indexnow/check.mjs`, run daily by `.github/workflows/indexnow.yml`)
  diffs the live sitemap of johnf.build and every product with a `url` against
  the last snapshot, then submits what changed. Snapshots live on the
  `indexnow-snapshots` branch, because master only takes PRs. `"indexnow": false`
  on a product leaves it out. Details in `indexnow/README.md`.
- Styles in `css/site.css`, plus `css/floor.css` on the home page only. Shared
  JS in `js/site.js` (year stamp, Writing menu, the 90/90/90 calculator).
  Those, plus `img/`, `assets/`, and the favicons, pass through from the repo root.
- Fonts: Alfa Slab One (signs and headings), Zilla Slab (everything else).
- `npm start` serves at :8765 with live reload (or use `.claude/launch.json`).
  `npm run build` writes `_site/`, which is what Netlify publishes.
