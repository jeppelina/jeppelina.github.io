# Changelog

All notable changes to this project will be documented in this file.

## [2.15.1] - 2026-12-26

### Changed
- **The heading on `/made/` is now "Things made"**, with a new sentence below it.

## [2.15.0] - 2026-12-26

### Added
- **Six views of the app on `/coach/`**: recovery, logging a set, swapping an exercise, the programme designer, weekly volume and strength over time. The pictures show the real app with an invented user.

### Changed
- **New pictures and text for Coach on `/made/`.** On mobile the pictures are larger and can be swiped.

### Removed
- **The list of fixed bugs on `/coach/`.**

## [2.14.0] - 2026-12-26

### Changed
- **Calmer look for the whole site.** One typeface, Hanken Grotesk, the same as on `/made/` and `/coach/`. It replaces Playfair Display, Inter and JetBrains Mono. White background, near-black text and one blue instead of cream and terracotta. Orange and blue remain as group colours in the simulations.
- **The home page has less decoration**: no colour blobs, scroll hint, small capital labels above headings, or movement on hover. Papers are an open list on light grey instead of dark cards.
- **Small text in the home page simulation is larger.**
- The same style on `/simulation/` and three of its simulations, `/cv/`, `/cookbook/` and the 404 page. Projects is in the menu on `/simulation/` and `/cv/`.

## [2.13.0] - 2026-12-26

### Added
- **Research and projects side by side on the home page**, directly below the introduction. Each has a picture, one sentence and three links.

### Changed
- **The second button in the introduction goes to Projects.** Teaching is now a link in the research card, and stays in the menu.
- **The carousel on `/made/` has a clear frame**, with the caption and the buttons inside it.

## [2.12.0] - 2026-12-26

### Added
- **A carousel at the top of `/made/`.** It shows nine projects, five seconds each, with buttons for previous, pause and next. It replaces the row of screenshots that moved sideways when scrolling.

### Changed
- **Familje-Mello is explained properly**: the Eurovision idea, music videos from YouTube, a tournament and voting for everybody. Four new pictures show an invented contest, with drawn YouTube players instead of real videos.
- **The World Cup model says how it went**: second of 31 in the fantasy league.

## [2.11.1] - 2026-12-26

### Changed
- **`/made/` is now "Things I have built".** The text says what each thing is and which problem it solves, instead of who it was made for. Law watch, Coach and the research tools come first.
- **Plainer text on `/coach/`.**
- **The homepage menu says "Projects"** instead of "Made".

## [2.11.0] - 2026-12-26

### Added
- **Portfolio at `/made/`.** Twelve things built for someone in particular, each shown with its real interface and a link.
- **Seating planner at `/seating/`.** The tool from the PhD party, with invented guests. The calculations run in the browser instead of on a local server.
- **"Made" in the homepage menu**, with `/made/` and `/coach/` in the sitemap.

### Changed
- **`/coach/` is a fuller site** with an example that changes the workout when something hurts, and what went wrong along the way.
- **Segregation by Design is now Interactive Segregation Measures**, at `/simulation/segregation-measures/`. The old address forwards.
- **The party invitation is an archive.** The reply form is hidden.

## [2.10.2] - 2026-12-25

### Changed
- **Postdoc, not PhD candidate.** Homepage, CV and the EPC 2026 page say postdoctoral researcher; the CV gives the defence date as done.

### Removed
- **The party seating page** at `/party/bord/`. The party is over.

## [2.10.1] - 2026-12-09

### Removed
- **Course panel without dates or times.** The dates list, the teaching times, the Friday Zoom hour and the TimeEdit link are gone, with the script and styles that marked past and next dates. The panel keeps the description, credits, codes, teacher, examiner and the links.

## [2.10.0] - 2026-12-09

### Changed
- **The course page is one page again, and wider.** The seven tools moved back from `/sds2/tools/` to the course page, under a row of links that jump to each one. `/sds2/tools/` now forwards to the course page, keeping the tool it pointed at, and is out of the sitemap.
- **Two columns by width, no switch.** The tools sit two side by side when the page is wide enough (about 1080 px) and one under the other below that.
- **A course panel beside the weeks.** On screens 980 px or wider the weeks have a column next to them with a short description, the facts (credits, codes, teaching times, teacher, examiner), the dates (reports, review session, exam preparation, resubmission, final exam; past dates are greyed out and the next one is marked), and links to the course and syllabus at LiU, the programme, the Lisam course room, the TimeEdit schedule and the two free textbooks. On narrow screens it follows the weeks. The facts and dates are from the Study Guide and Lecture 7.
- **Random assignment shows women and men.** The dots are coloured by sex, the observed trait in the table, instead of by motivation, which nobody measured. Fixed in the tool and in the Lecture 7 deck, re-rendered from the course repo.

## [2.9.0] - 2026-12-09

### Added
- **A tools page for the course, at `/sds2/tools/`.** Seven interactive figures in the order of the course, each with a line saying which slide it comes from and a link to that slide:
  - **Straight line equation** and **Regression line** (Week 1), moved here from the course page unchanged
  - **Sampling variation** (Week 2), new: draw samples of 20 to 500 students from a made-up world shaped like the exam data (the line for everyone 100.2 + 0.35 × hours), fit each one, and watch the slopes pile up; the page compares the standard deviation of the slopes with the standard error R reports for one sample
  - **Moving the curve** (Week 4), **Moving the S-curve** (Week 5) and **Random assignment** (Week 7), lifted from the slides of the same name
  - **Marginal effects** (Weeks 4 and 5), three slides in one tool with a tab each: the squared term (Model 5, hours slept), the interaction (Model 3, hours by parents' education) and the logistic regression of passing on hours. The numbers are the ones the decks computed in R, with the 95% confidence interval of each slope
- **One or two columns.** A switch above the tools, on screens 1000 px wide or more; the choice is kept in the browser. Each figure redraws at the width it gets, so text keeps its size in two columns and on a phone, where two-panel figures stack.
- `tools/panel.js`, a small SVG plot the new tools share.

### Changed
- **Course page:** a week with a tool has a Tools link beside Slides, the links sit in one column, and the Tools section is now a list of the seven tools pointing to the new page. The menu's Tools link goes there too.
- `sitemap.xml`: `/sds2/tools/` added, `/sds2/` lastmod bumped.

## [2.8.3] - 2026-12-09

### Added
- **Weeks 4 to 7 slides on the course page.** Each week now carries a Slides link, as Weeks 1 to 3 do, and the titles are the decks' own: "Interactions and squared terms", "Binary outcomes: LPM and logistic regression", "Causal inference and randomisation" and "Natural experiments and difference-in-differences". The September titles they replace had moved one week as the course was rebuilt. The decks are the self-contained renders from the course repo (9 to 16 MB each) with the analytics script added before `</body>`, as for Weeks 2 and 3. Week 0 stays unposted.

## [2.8.2] - 2026-11-19

### Fixed
- **Segregation by Design: barriers now visibly matter.** "Crossable" means the share of neighbour ties that survive crossing (it used to act like a solid barrier below about 90%), each crossing is counted once instead of twice, and bridges connect at every scale. New cards show what a barrier does to the households it reaches, and the neighbourhood radius now runs to 3 km with 1 km as the standard.

## [2.8.1] - 2026-11-19

### Changed
- **Segregation by Design:** the household brush starts at 300 m, and the tool column is leaner. Tools that explain themselves lost their help lines; the rest keep one short line.

## [2.8.0] - 2026-11-19

### Added
- **New page: Segregation by Design** at `/simulation/segregation-by-design/`. Paint households of several groups onto a city, draw motorways, railways, rivers and walls, move and bend them, and watch segregation measures update while you drag. Unlisted and `noindex` for now: not linked from the simulations page and not in the sitemap.
  - Thirty measures, chosen as cards: the Massey and Denton dimensions on tracts, spatial versions within a radius (Reardon and O'Sullivan), k-nearest neighbourhoods, and barrier measures. Distances go around barriers and through bridges and crossings
  - Thirteen guided scenarios (the checkerboard problem, river city, the estate on the edge and more) and a Schelling sorting simulation
  - Built in the separate `segregation-by-design` project with its `scripts/deploy-website.sh`, which copies the build here; the page's HTML names the commit it was built from
  - Counted by the site analytics like every other page

## [2.7.1] - 2026-11-11

### Added
- **Week 2 and Week 3 slides on the course page.** Both weeks now carry a Slides link next to the title, as Week 1 does: "Simple to multiple regression" and "Model specification and diagnostics". The decks are the self-contained renders straight from the course repo, one file each with the figures, fonts and reveal.js carried inside, so they need no asset folder beside them. That also makes them heavy, around 15 MB apiece.

## [2.7.0] - 2026-11-10

### Changed
- **`/party/` now uses the cut-outs design (concept 2)** with the travelling head, robe, plot and party-hat landing, plus the real form: dinner, later in the evening or no, plus-one name, diet, cost tick and message. Full Swedish/English toggle, including the plot labels. The guest list now counts plus-ones for late arrivals too.

### Added
- **New page: PARTY DOCTOR PARTY RSVP** at `/party/`, for the defence party on Saturday 19 December 2026. Unlisted and `noindex`: not linked from the site and not in the sitemap.
  - Answers (dinner, later in the evening, or no; plus-one, diet, message) go to the `party_rsvps` table in the `familjemello` Supabase project through a public insert-only function. Nobody can read them without the admin key
  - Swedish/English toggle, defaulting to the browser language
  - **Guest list** at `/party/admin.html`, gated by a key kept in the gitignored `.party-admin-key`. Shows headcounts, diets and messages, keeps only the latest answer per email/phone, and exports CSV
- **Design concepts** at `/party/concepts/`: five directions (rings, cut-outs, numbers, night, faces) built on one shared component, `head.js`
  - A black-and-white paper-cut head of Jesper in a doctoral hat, animated in stop motion. As you scroll it falls step by step onto a robe, becomes the data point on an interactive "how much doctor" plot, and lands at the RSVP in a party hat
  - After each flip or fall the head comes to rest on a weighted random face (neutral most often, the smiles and sunglasses regularly, the crown profile and turned-away head now and then), and each flip is a fresh shuffle
  - The plot is its own narrow coloured band with no heading. Its y axis keeps changing: a short blink of something bad (megalomania, pretentiousness) before it lands on something good (humility, kindness), and the readout follows
  - An RSVP button in each hero scrolls down slowly, stopping at each station so the fall can be watched. The head now leaves a station early, so it falls ahead of the reader
  - The crown profile is re-cut from the full photo, so the whole crown and the back of the head are in
  - Head frames in `concepts/heads/`. `inline_head.py` embeds the script and smaller frames into each page, so the pages also work when opened as plain files

## [2.6.0] - 2026-10-27

### Added
- **New page: "xkcd of the day"** at `/xkcd/` — one comic a day from the 37 used in the SDS II course, plus a button for a random one. Unlisted and `noindex`: not linked from the site and not in the sitemap, reachable by typing the address.
  - **Daily pick is deterministic**: days since the epoch modulo the list length, over a fixed shuffled order, so everyone sees the same comic on a given day, it turns over at the viewer's local midnight, and all 37 appear once before any repeats
  - **Random button** never lands on the comic already showing; **R** does the same from the keyboard, and a "Back to today's" button appears once you have wandered off
  - **Embeddable**: `?embed=1` drops the heading and tightens the padding, and the page posts its height to the parent on every comic change so a host iframe can size itself. Comic capped at 560px tall in embedded mode. `?n=2048` deep-links one comic, `?theme=dark|light` overrides the system setting
  - Single self-contained file, no build step, site CSS tokens inlined so it also works embedded on other sites. Images served locally from `xkcd/img/` rather than hot-linked, with natural dimensions baked in to reserve layout space and to stop the small older comics being upscaled
  - Comics are Randall Munroe's under CC BY-NC 2.5, shown unaltered with per-comic attribution linking to the original. The licence is non-commercial only, so putting ads on the site would end it

### Changed
- **New page: the SDS II course page** at `/sds2/`, a student-facing home for the course that is deliberately not about me. Its own stylesheet, palette and type follow the 2026 slide theme (Source Serif 4 / Source Sans 3, the three strand colours) so the page and the slides read as one thing. The only route back to the personal site is one quiet line at the bottom of a hamburger menu.
  - **Weeks**: all eight listed, Week 1 live, the rest marked not posted
  - **Lectures**: Week 1 slides served from `/sds2/lectures/`, copied from the course repo
  - **Tools**: the two line widgets lifted out of the Week 1 lecture and rebuilt as standalone, responsive canvases in `/sds2/tools/line-tools.js`. The first is a bare intercept and slope on an empty grid, the second puts the same line over the 495 simulated students with residual whiskers, a best-line overlay and a live sum of squared residuals. Hover or touch to read a point off the line
  - **Earlier rounds**: one line saying 2025 material is not available
- **SDS II teaching section on the homepage is now a course summary, not a slide index.** The Teaching nav still scrolls to it; it lists Statistics and Data Science II (2025 to 2026, with a link to the course page) and Behavioural Mechanisms (2023 to 2024), and nothing else.
  - `teaching/sds-ii/` renamed to `teaching/sds-ii-2025/`, which frees `teaching/sds-ii/` for the new round and makes the old lecture URLs 404
  - The eight lecture URLs are dropped from `sitemap.xml`, `/sds2/` is added, and the homepage `lastmod` is bumped
  - The CV's teaching entry now points at the course page rather than the homepage anchor


### Added
- **Photographs on the cookbook route map.** Each of the twelve countries now opens with a picture pulled from the book itself, so the map shows the journey rather than only listing it.
  - The photo runs edge to edge across the top of the marker popup; the sidebar carries the same picture as a small thumbnail beside each country name
  - Picks lean on what the chapter is actually about: the sign outside the old post office in Prague, Johnica at his pot in the Parang mountains, the table laid to break Ramadan with Ziya in Giresun, the Darvaza gas crater in Turkmenistan, a bazaar in Uzbekistan, a horse on the Kazakh steppe, the petrol station borscht, the open steppe outside Ulan Bator
  - Eleven of the twelve are the authors' own, per the book's photo references; Azerbaijan's chapter has no author photograph that works on its own, so its sunset over the Caspian is The Fire Fairies', used uncredited on the page as the book's own credits already carry it
  - Lifted straight out of the print PDF as the underlying bitmaps, so no caption or page number comes with them, then cropped to 4:3 and saved as WebP at 760px (popup) and 200px (thumbnail). 788 KB for all twenty-four files, all lazily loaded

### Fixed
- **Nav anchors landed in the wrong section.** Clicking Teaching parked you on GreenCup in the history timeline rather than on Courses. The two timeline images carried no intrinsic dimensions, so they measured zero height when the anchor jump was computed and then pushed everything below them down as they loaded. All four images now declare `width` and `height`, which reserves the right box before the bytes arrive and removes the layout shift generally.
- `scroll-padding-top: 80px` on `html`, so an anchor jump clears the 65px fixed nav instead of hiding the section heading behind it. Every section now settles 80px from the top.


- **The cookbook route map was invisible on phones.** `#map` kept `flex: 1` from the desktop rule inside a column layout of indefinite height, so its flex basis of zero won over `height: 50vh` and the map collapsed to nothing below 768px. It now opts out of flexing and stands 60vh tall.
- **Popup cards ran out past the edge of the map, where they could not be read or closed.** A popup is clipped by the map it sits in, and with a photograph on top the cards had outgrown both the 500px homepage iframe and a phone.
  - The card's height and width now follow the map's own, measured in script and passed to the stylesheet as two custom properties: the photo shrinks with the room available, from a 240px banner down to an 80px strip, and the text scrolls below it. Re-measured whenever the map changes size, so the iframe and a turned phone are covered
  - Clicking a country in the sidebar flies to a view that leaves the whole card visible, the pin low and the card filling the space above it, instead of centring the pin and letting the card hang off the top. The card opens when the flight lands rather than while it is still moving, with a fallback that goes straight there if the flight never reports back
  - Clicking a pin checks the card once the view is at rest and brings the view to where all of it shows, snapping there outright if the pan does not happen, as it will not in a tab nobody is looking at
  - Leaflet's own auto-pan is off. It moves only as far as it must, which is not far enough for a card this tall, and its `_adjustPan` throws on a popup that has just been replaced, which killed the animation frame loop and left the map unable to move at all. The opening `fitBounds` is no longer animated either, so an early click cannot interrupt it
- - **The cookbook route map showed "API KEY REQUIRED" instead of a map.** CARTO's basemap CDN now wants a key and answers every anonymous tile request with the same watermark PNG, whatever the coordinates. The map moved to OpenStreetMap's own tiles, which need no key, with a light `saturate(0.6)` on the tile pane so the rust route line stays the loudest thing on the map and the basemap keeps the quiet feel CARTO was giving.


## [2.5.0] - 2026-05-06

### Changed
- **Structure-vs-behaviour sim — full rewrite from closed-form to two-canvas spatial.** Replaces the v1 slider-driven analytical version with two side-by-side spatial windows (T1 and T2) showing actual populations and matchings.
  - 140 agents per snapshot; **two minority clusters (enclaves)** per snapshot with minimum-separation; majority spreads out avoiding the enclave zones
  - **Smooth group-flip transitions** when minority share slider moves: only the minimum number of agents flip between groups, each over a ~750 ms tween — colour crossfades between majority and minority palette, position glides from old anchor to a newly assigned cluster anchor (composes with segregation interpolation)
  - **Fixed segregation (no slider)** — held at `FIXED_SEG = 0.65` across both snapshots so the structure × behaviour decomposition stays clean (composition vs. preference, with segregation as a held-constant background)
  - **Symmetric (Shapley) decomposition** — averages T1-anchored and T2-anchored estimates of each main effect, splitting the bilinear interaction term equally. `Δ_obs ≡ Δ_struct + Δ_behav` exactly, no separate interaction row. Matches the paper's framing.
  - Per-snapshot stat shows realised same-group share after each run; counterfactual cells (T1·T2, T2·T1) come from silent runs over the existing populations with the other snapshot's preference, averaged across 3 trials for stability
  - Visible matches are restored after the silent counterfactual runs so canvas and numbers stay in sync
  - **Continuous auto-run** — removed the "Run matching" button. Slider edits trigger a debounced re-match (~350 ms after the user pauses); initial load runs once on its own; reset triggers a fresh run as well
  - **Per-group decomposition** — endogamy is computed and decomposed separately for majority and minority (`2·n_AA / (2·n_AA + n_AB)` from each group's perspective), so the Blau structural-opportunity asymmetry is visible: minority endogamy is much more sensitive to group size than majority's
  - **Layout inverted** — endogamy values + per-group decomposition panel sits at the top; sliders are now above each canvas, canvases at the bottom; 2×2 cell matrix dropped (T1 and T2 endogamy values per group plus the decomposition is enough)
  - **Distance removed from the DGP** — match probability is now purely `BASE_ACCEPT × (1 + pref)²` for same-group, `BASE_ACCEPT` for cross-group; spatial layout is visual only. Removes a major source of run-to-run variance and makes the decomposition reflect composition × preference cleanly. `BASE_ACCEPT = 0.10` calibrated to keep pairing rate high in 8 rounds × 14 candidates
  - **Decomposition uses closed-form analytical values, not stochastic matching.** Once distance was removed, the DGP is purely compositional and has an exact solution: majority endogamy = `(1−m)·α² / ((1−m)·α² + m)`, minority endogamy = `m·α² / (m·α² + (1−m))`, where `α = 1 + pref`. Even with averaging, single-pair shifts in a small minority (e.g. 14 agents at m=0.10) move endogamy by ~7 pp per realisation, leaking noise into the Shapley decomposition and producing spurious Δ_struct when T1 and T2 had identical minority shares. The closed-form solution eliminates this entirely — Δ_struct is now exactly 0 at identical structure, Δ_behav exactly 0 at identical preference. The canvases still animate a single stochastic match each as visual illustration; pair counts on the canvas are one realisation while displayed numbers are the analytical expectation
  - Updated README documents the spatial model (now labelled visual-only), the matching DGP, the symmetric (Shapley) decomposition per group, and the auto-run behaviour

## [2.4.0] - 2026-05-06

### Added
- **New toy simulation: "Structure or behaviour?"** at `/simulation/structure-vs-behavior/` — Paper 3 decomposition
  - Two snapshots (T1 and T2) with two sliders each: minority share (structure) and in-group preference bonus (behaviour)
  - 2×2 matrix shows endogamy under all four combinations of structure × behaviour: two observed corners, two counterfactual
  - Decomposition rows below: Observed, Structure-only, Behaviour-only, Interaction (T1·T1-anchored; sums identically to observed)
  - Closed-form math (no stochastic matching) — same-group dyad weight `α² · (m² + (1−m)²)`, cross-group `2m(1−m)`, where `α = 1 + pref`
  - Live updates as sliders move; Reset to defaults button
  - Default settings reproduce the kappa's headline finding: observed −8.2 pp, structure −16.9 pp, behaviour +3.7 pp, interaction +5.0 pp — i.e. observed decline is purely structural while behaviour intensifies
  - Adaptive insight box describes the regime (opposing forces / both opening / both tightening / structure-dominated / behaviour-dominated)
  - Sibling `README.md` documenting math, decomposition identity, and a v2 plan with two visual grids of agents (group size + segregation per snapshot, fixed distance sensitivity)

### Changed
- **Hub** (`/simulation/index.html`) — added third tab for the new sim; removed "Paper 1 — " prefix from the space-vs-preference caption
- **Status-vs-homophily layout** — preference matrix and realized-matches matrix now sit **side by side** in the left column (previously stacked). Cell editor moved below the matrix pair, agent strip stays at the bottom. Net: ~200 px less vertical height; the input/output juxtaposition is now the visual hero

## [2.3.0] - 2026-05-06

### Added
- **Simulations hub at `/simulation/`** — tab-based navigation between toy simulations
  - Tabs styled as italic Playfair labels with monospace sub-captions; underlined active state in accent color
  - Hash routing: `/simulation/#space-vs-preference` and `/simulation/#status-vs-homophily` for direct linking
  - Iframe-based — each sim remains a self-contained standalone page; hub embeds it via iframe
  - Iframes auto-size to content via `ResizeObserver` on the inner body (same-origin); refits on load + delayed retries to catch font swap, canvas init, and slider layout settling
  - Per-tab caption above the iframe explaining what the sim shows and how it relates to the dissertation
  - Inherited fonts and palette from the rest of the site; mobile breakpoint at 720px

### Changed
- **Relocated Paper 1 sim** from `/simulation/index.html` to `/simulation/space-vs-preference/index.html`
  - URL `/simulation/` still serves valid content (the hub, with this sim selected by default), so existing inbound links and the sitemap entry remain intact
  - Updated back link in the relocated file from `../` to `../../` so standalone access still returns to site root
- `sitemap.xml` — added entries for the two sub-paths; bumped `<lastmod>` on `/simulation/`

## [2.2.0] - 2026-05-06

### Added
- **New toy simulation: "Hierarchy or homophily?"** at `/simulation/status-vs-homophily/`
  - Editable 3×3 directed preference matrix; row = ego group, column = alter group; click a cell, slider adjusts
  - Two-sided stochastic matching (independent Bernoulli acceptance per side; dyad probability = P[i,j] × P[j,i])
  - Three presets: **Homophily** (symmetric, diagonal-heavy → ~63% endogamy uniform across groups), **Hierarchy** (G1 and G2 nearly close G3 out at P=0.05; G3 prefers upward with no diagonal weight → G3 becomes the *most* endogamous group at ~81%, ahead of G1 at ~77%), **Indifferent** (flat → 33% random baseline)
  - Side-by-side display of preference matrix (asymmetric, the truth) and realized matches matrix (symmetric, what an analyst sees)
  - Per-group endogamy bars and aggregate same-group share
  - Insight box describes the active regime and contrasts homophily vs. hierarchy
  - 240 agents (3 groups × 80), 12 matching rounds, ~18 candidates per ego per round
- Sibling `README.md` documenting concept, mechanics, presets, and possible extensions
- Three-group palette: G1 #D9471C (orange, top), G2 #3B6994 (blue, mid), G3 #6B7553 (sage, bottom)

### Conceptual rationale
- The Paper 1 sim (already on the site) shows spatial vs. preference mechanisms behind ethnic endogamy. The new sim addresses a different identification problem from the kappa: same observed endogamy can come from in-group preference *or* from out-group exclusion under a hierarchy. Realized unions can't distinguish the two — only directed preferences can.

## [2.1.0] - 2026-03-11

### Added
- **VR grant** — Research section now includes a funding note for the Swedish Research Council project grant (2025-04468, 5,045,000 SEK, 3 years) on social boundaries through partner choice and residential segregation
- **Postdoc timeline entry** — Background section updated with upcoming postdoctoral researcher position at IAS, Linköping University (2026–)
- CSS for `.research-funding` element with accent border and responsive grid handling

### Changed
- PhD timeline entry date updated from "2021 — present" to "2021 — 2025" to reflect upcoming defense

## [2.0.0] - 2026-03-11

### Changed
- **Replaced Showcase section with Teaching section** — eight lecture slides from the SDS-II course now hosted directly on the site with linked reveal.js presentations
- **Repositioned profile** — hero and meta descriptions now reflect both research and teaching roles; subtitle mentions "lecturer" and the MSc in Computational Social Science
- **History section renamed to "Background"** — PhD entry expanded to include teaching responsibilities; section header simplified
- **Hero copy** broadened — signals quantitative methods, teaching, and business background without being explicit about consulting
- **Nav** updated: "Showcase" → "Teaching"

### Added
- `teaching/sds-ii/` directory with 8 lectures and 2 labs as self-contained reveal.js HTML presentations
- `teaching/sds-ii/data/` with simulated datasets and R data-generation scripts from the course
- Teaching cards grid with week-by-week curriculum (OLS → Multiple regression → Interactions → DAGs → Logistic → Discrete choice → Causal inference)

### Removed
- Showcase section and all associated CSS/JS (`.showcase-*` classes)

### Fixed
- Paper abstract toggle JS now uses `.closest('.paper-item')` instead of `previousElementSibling` (was broken when paper-links div was present between abstract and button)

## [1.1.0] - 2026-03-11

### Changed
- **Papers section** expanded from 2 to 5 papers with accurate titles, co-authors, and abstracts from dissertation project
  - Added published paper: "Cohabitation and Mortality Across the Life Course" (European Journal of Population, 2025)
  - Added preprint: "However Far Away?" with SocArXiv link
  - Added working papers: "2,500 Ethnic Boundaries", "Three Decades of Ethnic Assortative Mating", "Working Together, Living Together?"
  - Paper cards now show authors and direct links to publications
- **Research cards** rewritten to reflect actual dissertation framework (opportunity vs. preference, spatial contingencies, methods)
- **Copy refinement** throughout — less forced, more direct and professional
  - Replaced "The winding road so far" with "Before all this"
  - Toned down hero tagline; removed overly casual phrasing
  - Simplified contact section copy
- **Showcase section** — removed all "Coming soon" tags; cards now describe content areas without placeholder labels
- Increased image heights for full-width images (300px → 420px) and timeline images (260px → 380px)
- Removed decorative captions ("Norrköping, Sweden", "The human side of the data")

### Added
- Link to castle parties video (fb.watch)
- Link to cookbook digital copy (Google Drive)
- Correct Google Scholar profile link
- DOI links for published paper and preprint
- Paper author names and styled link buttons
- CSS for `.paper-authors` and `.paper-links` elements

### Fixed
- Google Scholar link now points to actual profile (user=12yuS3sAAAAJ)

## [1.0.0] - 2026-03-11

### Added
- Initial site launch
- **Hero section** with portrait, intro text, and animated background blobs
- **Research section** with three card layout
- **Publications section** (dark theme) with expandable abstracts
- **Professional History** timeline: PhD at IAS/LiU, The Castle Coworking, Cookbook Adventure, GreenCup
- **Showcase section** with cards for ABMs, visualizations, GitHub projects, and paper results
- **Contact section** with email, LinkedIn, and Google Scholar links
- Responsive design for mobile and tablet
- Scroll-triggered fade-in animations with staggered timing
- Sticky navigation with scroll state and mobile hamburger menu
- Active nav link highlighting on scroll
- Open Graph meta tags for social sharing
- SVG favicon
- README.md, CHANGELOG.md, CNAME, .nojekyll
- GitHub Pages deployment ready

### Design notes
- Inspired by the original Readymag site but rebuilt from scratch
- Color palette: warm off-white (#FAFAF8) with orange accent (#E85D3A) and blue accent (#2D5BFF)
- Typography: Playfair Display (headings), Inter (body), JetBrains Mono (labels/code)
