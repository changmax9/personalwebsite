---
version: alpha
name: Max Chang Hexo Academic Website (typo-mashiro)
description: Paper-and-ink monochrome Hexo academic theme merging hexo-theme-mashiro (CTeX/LaTeX scholarly prose core) with hexo-theme-typo (minimalist modern shell, dark mode, and editorial accents) for Max Chang (Man Ching Chang).

colors:
  primary: "#111111"
  secondary: "#2659B8"
  tertiary: "#555555"
  neutral: "#6E6E6E"
  surface: "#FFFFFF"
  on-surface: "#222222"
  error: "#C42B1C"

typography:
  headline-lg:
    fontFamily: "LM-Roman-10, Songti TC, Georgia, serif"
    fontSize: "38px"
    fontWeight: "700"
    lineHeight: "1.18"
  headline-md:
    fontFamily: "LM-Roman-10, Songti TC, Georgia, serif"
    fontSize: "24px"
    fontWeight: "700"
    lineHeight: "1.3"
  body-md:
    fontFamily: "biaodian, LM-Roman-10, Songti TC, Georgia, serif"
    fontSize: "17px"
    fontWeight: "400"
    lineHeight: "1.76"
  label-md:
    fontFamily: "JetBrains Mono, LM-Mono-10, monospace"
    fontSize: "13px"
    fontWeight: "500"
    lineHeight: "1.4"

rounded:
  none: 0px
  sm: 2px
  md: 4px
  lg: 10px
  full: 9999px

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 56px

components:
  post-item:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  editorial-note:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.tertiary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
---

# Design System — `typo-mashiro`

## Overview

A static **Hexo 8** academic personal website for **Max Chang (Man Ching Chang, 張文正)**, a high school student at Shanghai High School International Division (Class of 2027) interested in Philosophy and Psychology. `themes/typo-mashiro` merges `bill-xia/hexo-theme-mashiro` (CTeX/LaTeX typography, booktabs three-line tables, section numbering, KaTeX, dotted leaders) with `rankangkang/hexo-theme-typo` (minimalist sticky header, dashed rules, Light/Dark mode). Avoids SaaS cards, drop shadows, pill clouds, decorative `#`/`⌗` prefixes, repeated middle-dot separators, and duplicated content across pages.

## Colors

- **Posture**: Pure paper-and-ink monochrome with restrained academic link ink, WCAG AA+ contrast in both modes.
- **Light Mode**: Ground `#FFFFFF`, subtle surface `#FAFAFA`, primary ink `#111111`, body ink `#222222`, secondary `#555555`, muted metadata `#6E6E6E` (>= 4.9:1 on `#FFFFFF`), hairline `#DDDDDD`, strong booktabs rule `#111111`, link ink `#2659B8`.
- **Dark Mode**: Ground `#1C1E24`, subtle surface `#23262E`, code surface `#15171C`, primary ink `#F1F3F5`, body ink `#DADDE3`, secondary `#B0B5BF`, muted `#8F96A3`, hairline `#363A45`, strong rule `#D4D8E0`, link ink `#7AB3EF`.

## Typography

- **Body & Display**: Self-hosted WOFF2 `LM-Roman-10` (400/700, roman/italic, `font-display: fallback`, preloaded in `<head>`, metric-matched `"LM-Roman-10 Fallback"`) + `biaodian` (1.1 KB WOFF2 strictly scoped via `unicode-range: U+3001-3002, U+3008-3011, U+3014-3015, U+FF01, U+FF08-FF09, U+FF0C, U+FF1A-FF1B, U+FF1F` so Latin curly apostrophes `’`, quotes `“”`, and hyphenation `-` always render in `LM-Roman-10`) + system Songti CJK serif (`Songti TC`, `Songti SC`, `Noto Serif CJK TC`).
- **UI Chrome**: Self-hosted variable WOFF2 `Montserrat` (400–600, `font-display: fallback`, metric-matched fallback; zero external Google Fonts requests) with system sans fallback for compact nav links.
- **Code & Tabular Metadata**: Self-hosted variable WOFF2 `JetBrains Mono` (400–700 + italic, `font-display: fallback`, metric-matched fallback) falling back to bundled WOFF2 `LM-Mono-10` for code blocks, dates, project numbers (`01`–`04`), and survey statistics (`n = 25 / 40`).
- **Heading Conflict Rule**: Posts with `title_number: true` display Mashiro LaTeX section numbers (`1`, `1.1`); unnumbered posts and pages use plain serif headings without decorative prefixes.

## Layout

- **Shell Container**: Centered `820px` max-width (`--shell-width`) with responsive horizontal padding (`clamp(20px, 5vw, 40px)`). Mobile nav drawer engages only at `<= 640px` so tablet (`768px`) keeps the single-row header.
- **Article Reading Measure**: Centered `44rem` (`--measure`) article container with prose paragraphs/lists capped at `68ch` (`~70–75` chars/line on desktop); justified prose paragraphs on desktop (`>= 640px`), explicitly left-aligned on metadata/coursework lines and narrow mobile screens; wide tables and KaTeX equations scroll inside `.table-wrap` / `.katex-display` without widening the viewport.

## Elevation & Depth

- Flat paper-and-hairline hierarchy: zero decorative drop shadows or SaaS pill chips. Hierarchy comes from `1.5px` booktabs rules, `1px` solid/dashed dividers, `2px` quote/TOC vertical bars, and tonal zebra rows.

## Shapes

- `rounded.none` (`0px`) on booktabs tables, stage legends, and post dividers; `rounded.sm` (`2px`) on inline stage badges and focus rings; `rounded.md` (`4px`) on header icon buttons and code blocks.

## Components

- **Featured Working Paper (`.featured-paper`)**: Prominent monograph highlight directly below the homepage first-person `About` intro, clearly labeled as an unpublished working paper and introducing the 60–40 thought-experiment hook.
- **Is / Ought Paired Ledger (`.is-ought-ledger`)**: Signature Home booktabs index pairing empirical (`Psychology, empirical`) and normative (`Philosophy, normative`) questions for each project, using one properly named full-title link per project (never bare `01`–`04`) and stacking vertically at `<= 640px` (`390px`). Replaces the duplicate `Selected Work` list.
- **Collapsible Stage Reference (`.stage-legend-details`)**: Native `<details>` placed after projects on `/research/` so projects lead first while stage definitions remain keyboard-accessible on demand.
- **Plain High-Contrast 404 Action (`.not-found-link`)**: Bordered `← Back to home` link pointing to `/` with WCAG AAA text/border contrast and visible `:focus-visible` outline in both light and dark modes.
- **Booktabs Three-Line Tables & Survey Proportion Figure**: `1.5px` top/bottom strong rules, `1px` header divider, subtle row hairlines, and monochrome ink bars with `tabular-nums`.

## Do's and Don'ts

- **Do** keep research stage honesty explicit (`Unpublished working paper`, `Collaborative study`, `Exploratory survey`, `Classroom pilot`) via frontmatter (`stage_short`, `method_note`) and inline/collapsible scope notes.
- **Do** keep each biography and project entry in one canonical location (`source/_data/home.yml`, `source/*/index.md`, `source/_posts/`), with each title serving as the sole link to its entry.
- **Don't** hardcode personal copy into `themes/typo-mashiro/layout/*.ejs`, add decorative `#`/`⌗`/`·`/`{ Read More }` clutter, or remove the CJK `unicode-range` guard on `biaodian`.
- **Don't** introduce SaaS pill chips, card drop shadows, or duplicate navigation items.

## Request Anchor

- **Original user request**: Remove AI-generated feel ("AI 味") — excessive `·` separators, decorative `#`/`⌗` prefixes, abstract `{ Return Home }` 404 button, public RSS UI link, and unnecessary bios after GitHub/LinkedIn — while keeping the quiet paper-and-ink style intact.
- **Latest user override**: Bounded local cleanup pass prioritizing a natural first-person homepage (without representing the author as already enrolled in a college major), prominent unpublished majority-rule working paper with the 60–40 hypothetical hook, unified `Is / Ought` index without duplicate `Selected Work` or bare `01`–`04` links, projects-first `/research/` with collapsed stage legend and sole title links, concise `/contact/`, plain high-contrast `/404.html` back-to-home link, preserved article TOC/dates/disclaimers/nav, and desktop + `390px` light/dark verification.
- **Deliverable**: Updated Hexo templates, CSS, content files, `DESIGN.md`, local build, and browser verification report.
- **Primary audience**: Admissions readers, faculty mentors, and fellow student researchers in philosophy and psychology.
- **Core job to be done**: Present Max's high school philosophy and psychology work clearly, authentically, and honestly without AI boilerplate or redundant chrome.
- **Success criteria**: Natural first-person intro; prominent unpublished working paper; unified `Is / Ought` with full-title links stacking cleanly at `390px`; projects-first `/research/` with single title link per entry; concise `/contact/`; plain high-contrast 404 link to `/`; zero public RSS UI links while leaving `/atom.xml` endpoint intact; zero horizontal overflow at `1280px` and `390px` in both themes.
- **Non-goals**: Changing palette, font families, Hexo engine, installing tools, committing, pushing, or deploying.
- **Must preserve**: Quiet paper-and-ink monochrome palette, self-hosted `LM-Roman-10` + `biaodian` + `Montserrat` + `JetBrains Mono` typography, Light/Dark switch, existing `/atom.xml` feed endpoint, and existing article Contents/dates/disclaimers/Back to Research/Older-Newer nav.
- **Validation must check against**: Local build + rendered desktop (`1280px`) and mobile (`390px`) checks in light and dark modes across Home, Research, featured working paper, Contact, and 404, plus keyboard focus, 404 home navigation, muted contrast, and zero overflow.

## Content Model

- **User intent**: Understand who Max is, read his primary working paper and paired empirical/normative questions, inspect his research and background, and find straightforward contact links.
- **Message hierarchy**: Identity -> brief first-person `About` -> prominent unpublished `Working Paper` -> `Is / Ought` paired index -> `Recent` updates (with full project list on `Research`, biography/education/music/timeline on `Background`, and direct links on `Contact`).
- **Voice and tone**: Natural, direct first-person high school voice without third-person press-release phrasing, self-quotations, or implied college-major enrollment.
- **Terminology rules**: Plain labels (`About`, `All research`, `Unpublished working paper`, `Collaborative study`, `Exploratory survey`, `Classroom pilot`); explicitly frame the 60–40 nuclear power plant case as a philosophical thought experiment, not an empirical result.

## OKF Preflight

### Active OKF Concepts

- `references/design-okf/foundations/necessary-design-judgment.md`

### Support References

- `references/branch-marketing-site.md`
- `references/design-contract.md`
- `references/quality-gates.md`

### Decision Record

- **Constraints extracted**: Every element must pass the Delete Test (one canonical home per content block), Material Honesty Test (visible Stage Key), and Craft Tolerance Test (fix CJK glyph bleed on Latin apostrophes/hyphens and orphaned middle dots).
- **Deliberate exceptions**: Kept static hover/underline microinteractions only; no scroll-linked motion so scholarly reading remains completely quiet.
- **Verification hooks**: Playwright full-page screenshots + bounding-box/overflow/link checks across 25 viewport/theme states.

## OKF Decision Bindings

| Reference | Decision | Artifact target | Verification |
|---|---|---|---|
| `design-okf/foundations/necessary-design-judgment.md` | Collapse 4x duplicated project lists and SaaS-like chips into a 3-sentence Abstract + `Is / Ought` booktabs paired ledger + 1-line `Selected Work` index; merge `Writing` into `Research`; move full Bio & Timeline to `Background`; scope `biaodian` `unicode-range` to CJK punctuation | `source/_data/home.yml`, `themes/typo-mashiro/layout/index.ejs`, `themes/typo-mashiro/layout/page.ejs`, `source/research/index.md`, `source/background/index.md`, `themes/typo-mashiro/source/css/tokens.css` | Rendered Playwright checks (`after-light-*`, `after-dark-*`, `0` overflow at `320`–`1440px`, Latin kerning verified) |

## Information Architecture

- **Navigation model**: Brand wordmark (`Max Chang 張文正` -> `/`) + 3 header items (`Research`, `Background`, `Contact`); `Email`, `GitHub`, `LinkedIn`, and `Archives` in footer (no public RSS link in UI; `/atom.xml` endpoint kept intact); `/writing/` 301-redirected to `/research/`.
- **Page inventory**: `/` (Masthead + first-person `About` + featured `Working Paper` + `Is / Ought` index + `Recent`), `/research/` (Projects first + collapsed `About research stages` `<details>` + Open Questions + Thematic Tracks), `/background/` (About + Education + Distinctions + Music + Timeline), `/contact/` (short invitation + Email/GitHub/LinkedIn/School links), `/posts/*/` (numbered scholarly notes with Contents TOC, dates, disclaimers, Back to Research, and Older/Newer nav), `/archives/` (chronological index), `/404.html` (plain high-contrast `Back to home` link to `/`).

## Quality Gates

- **Request Anchor fit**: Passed — quiet paper-and-ink visual system preserved while removing AI boilerplate, decorative `·`/`⌗`/`{ }`, public RSS UI links, and duplicate `Selected Work`/`{ Read More }` links.
- **Visual & Typography**: Passed — self-hosted WOFF2 fonts verified loading with HTTP 200; article prose capped at `68ch`; Latin `’` and soft hyphens render in `LM-Roman-10`; zero middle-dot/hash clutter.
- **Accessibility & Responsive**: Passed — WCAG AA+ contrast verified for muted text (`5.10:1` light, `5.60:1` dark) and 404 button (`18.9:1` light, `15.1:1` text / `11.7:1` border dark); keyboard focus verified on Home, Research `<details>`, and 404 `Back to home`; `0px` horizontal overflow at `1280px` and `390px` across all checked pages.
- **Production & Links**: Passed — `npm run build:cloudflare` generates 116 files cleanly (including `/atom.xml`); 0 broken internal links across 36 generated HTML pages.

## Review Log

| Version | Date | Change | Reason | Reviewer |
|---|---|---|---|---|
| 0.1 | 2026-12-01 | Initial `typo-mashiro` theme merge and content migration | Establish Hexo 8 scholarly monochrome baseline | Agent |
| 0.2 | 2026-12-03 | IA restructure (`Is / Ought` ledger, merged `Research`, consolidated `Background`, 3-item nav, `biaodian` `unicode-range` fix) | Eliminate 4x duplication and foreground empirical-vs-normative thesis without changing visual style | Agent |
| 0.3 | 2026-12-04 | Self-host `Montserrat` & `JetBrains Mono` WOFF2, convert/subset local TTFs to WOFF2, add `<link rel="preload">`, metric-matched fallbacks (`font-display: fallback`), conditional KaTeX/article/highlight CSS, immutable font caching in `vercel.json` | Eliminate multi-second render-blocking Google Fonts stall and FOUT/CLS font flash on page entry | Agent |
| 0.4 | 2026-12-05 | De-AI editorial/UI cleanup: natural first-person `About`, prominent unpublished working paper with 60–40 hook, unified `Is / Ought` with full-title links (removed duplicate `Selected Work`), projects-first `/research/` with collapsed stage `<details>` and sole title links (removed `{ Read More }`), concise `/contact/`, plain high-contrast `/404.html`, removed public RSS footer link and decorative `·`/`⌗`, capped article prose at `68ch` | Eliminate AI-template feel and abstract 404/RSS/bio clutter while preserving monochrome academic system | Agent |
