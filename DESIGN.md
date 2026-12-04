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

A static **Hexo 8** academic personal website for **Max Chang (Man Ching Chang · 張文正)**, a high school student researcher at Shanghai High School International Division (Class of 2027) exploring Philosophy and Psychology. `themes/typo-mashiro` merges `bill-xia/hexo-theme-mashiro` (CTeX/LaTeX typography, booktabs three-line tables, section numbering, KaTeX, dotted leaders) with `rankangkang/hexo-theme-typo` (minimalist sticky header, dashed rules, `{ Read More }` braces, `⌗` markers, zebra rows, Light/Dark mode). Avoids SaaS cards, drop shadows, pill clouds, and duplicated content across pages.

## Colors

- **Posture**: Pure paper-and-ink monochrome with restrained academic link ink, WCAG AA+ contrast in both modes.
- **Light Mode**: Ground `#FFFFFF`, subtle surface `#FAFAFA`, primary ink `#111111`, body ink `#222222`, secondary `#555555`, muted metadata `#6E6E6E` (>= 4.9:1 on `#FFFFFF`), hairline `#DDDDDD`, strong booktabs rule `#111111`, link ink `#2659B8`.
- **Dark Mode**: Ground `#1C1E24`, subtle surface `#23262E`, code surface `#15171C`, primary ink `#F1F3F5`, body ink `#DADDE3`, secondary `#B0B5BF`, muted `#8F96A3`, hairline `#363A45`, strong rule `#D4D8E0`, link ink `#7AB3EF`.

## Typography

- **Body & Display**: Self-hosted WOFF2 `LM-Roman-10` (400/700, roman/italic, `font-display: fallback`, preloaded in `<head>`, metric-matched `"LM-Roman-10 Fallback"`) + `biaodian` (1.1 KB WOFF2 strictly scoped via `unicode-range: U+3001-3002, U+3008-3011, U+3014-3015, U+FF01, U+FF08-FF09, U+FF0C, U+FF1A-FF1B, U+FF1F` so Latin curly apostrophes `’`, quotes `“”`, and hyphenation `-` always render in `LM-Roman-10`) + system Songti CJK serif (`Songti TC`, `Songti SC`, `Noto Serif CJK TC`).
- **UI Chrome**: Self-hosted variable WOFF2 `Montserrat` (400–600, `font-display: fallback`, metric-matched fallback; zero external Google Fonts requests) with system sans fallback for compact nav links.
- **Code & Tabular Metadata**: Self-hosted variable WOFF2 `JetBrains Mono` (400–700 + italic, `font-display: fallback`, metric-matched fallback) falling back to bundled WOFF2 `LM-Mono-10` for code blocks, dates, project numbers (`01`–`04`), and survey statistics (`n = 25 / 40`).
- **Heading Conflict Rule**: Posts with `title_number: true` display Mashiro LaTeX section numbers (`1`, `1.1`); unnumbered posts/pages display Typo's `⌗` marker so the two motifs never collide.

## Layout

- **Shell Container**: Centered `820px` max-width (`--shell-width`) with responsive horizontal padding (`clamp(20px, 5vw, 40px)`). Mobile nav drawer engages only at `<= 640px` so tablet (`768px`) keeps the single-row header.
- **Article Reading Measure**: Centered `44rem` (`--measure`); justified prose paragraphs on desktop (`>= 640px`), explicitly left-aligned on metadata/coursework lines and narrow mobile screens.

## Elevation & Depth

- Flat paper-and-hairline hierarchy: zero decorative drop shadows or SaaS pill chips. Hierarchy comes from `1.5px` booktabs rules, `1px` solid/dashed dividers, `2px` quote/TOC vertical bars, and tonal zebra rows.

## Shapes

- `rounded.none` (`0px`) on booktabs tables, stage legends, and post dividers; `rounded.sm` (`2px`) on inline stage badges and focus rings; `rounded.md` (`4px`) on header icon buttons and code blocks.

## Components

- **Is / Ought Paired Booktabs Ledger (`.is-ought-ledger`)**: Signature Home table pairing empirical (`Psychology`) and normative (`Philosophy`) questions by project number (`01`–`04`); stacks cleanly into `No. -> Empirical -> dashed hairline -> Normative` pairs at `<= 640px`.
- **Stage Key (`.stage-legend`)**: 4-column booktabs strip (`2×2` at `<= 680px`, `1×4` at `<= 440px`) making research-stage scope structural on `/research/`.
- **Selected Work Index (`.work-index`)**: Dotted-leader numbered monograph index on Home (`01`–`04`) paired with stage and year.
- **Booktabs Three-Line Tables & Survey Proportion Figure**: `1.5px` top/bottom strong rules, `1px` header divider, subtle row hairlines, and monochrome ink bars with `tabular-nums`.

## Do's and Don'ts

- **Do** keep research stage honesty explicit (`Working Paper`, `Collaborative`, `Exploratory`, `Pilot`) via frontmatter (`stage_short`, `method_note`) and Stage Key.
- **Do** keep each epigraph, biography length, and project description in one canonical location (`source/_data/home.yml`, `source/*/index.md`, `source/_posts/`).
- **Don't** hardcode personal copy into `themes/typo-mashiro/layout/*.ejs` or remove the CJK `unicode-range` guard on `biaodian`.
- **Don't** introduce SaaS pill chips, card drop shadows, or duplicate navigation items.

## Request Anchor

- **Original user request**: Restructure and redesign the website while keeping the exact `typo-mashiro` visual style intact (`你帮我看看我怎么重塑这个东西 风格不变的情况下 help me design`).
- **Latest user override**: Approved full redesign proposal (`Yes Please`).
- **Deliverable**: Restructured Hexo pages, templates, data model, CSS components, redirects, and updated `DESIGN.md`.
- **Primary audience**: Admissions readers, faculty mentors, and fellow student researchers in philosophy and psychology.
- **Core job to be done**: Communicate Max's empirical-meets-normative (`Is / Ought`) intellectual thesis and four research inquiries with immediate clarity and methodological honesty.
- **Success criteria**: Zero 4x duplication across tabs; Home acts as a scannable monograph title page (~2500px desktop); `Is / Ought` paired ledger serves as visual memory feature; Latin punctuation kerning bug fixed; zero overflow across `320px`–`1440px` in light/dark modes.
- **Non-goals**: Changing palette, font families, Hexo engine, or adding decorative illustrations/cards.
- **Must preserve**: Paper-and-ink monochrome tokens, `LM-Roman-10` + `biaodian` + `JetBrains Mono` typography, booktabs tables, `⌗` markers, `{ Read More }` braces, Light/Dark mode, and factual research scope notes.
- **Validation must check against**: Multi-viewport light/dark Playwright renders (`1440px`, `768px`, `390px`, `320px`), internal link integrity, and `/writing/` -> `/research/` redirect.

## Content Model

- **User intent**: Understand what Max studies, how his empirical and philosophical questions connect, what stage each inquiry is in, and his academic/musical background.
- **Message hierarchy**: Identity & primary epigraph -> 3-sentence Abstract -> `Is / Ought` paired thesis ledger -> numbered `Selected Work` index -> `Recent` updates (with deep dives in `Research` and `Background`).
- **Voice and tone**: Quiet, analytical, understated scholarly prose; explicit about student research stages (`Working Paper`, `Collaborative`, `Exploratory`, `Pilot`).
- **Terminology rules**: Distinguish working manuscripts, exploratory local surveys (`n = 25 / 40`), and classroom pilots from peer-reviewed publications.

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

- **Navigation model**: Brand wordmark (`Max Chang 張文正` -> `/`) + 3 header items (`Research`, `Background`, `Contact`); `Archives` and `RSS` in footer; `/writing/` 301-redirected to `/research/`.
- **Page inventory**: `/` (Monograph Title Page), `/research/` (Stage Key + Project Dossiers + Open Questions + Thematic Tracks), `/background/` (About + Education + Distinctions + Music & Collective Practice + Timeline), `/contact/` (Correspondence), `/posts/*/` (numbered scholarly dossiers), `/archives/` (chronological index).

## Quality Gates

- **Request Anchor fit**: Passed — exact `typo-mashiro` style preserved while restructuring IA around `Is / Ought`.
- **Visual & Typography**: Passed — Latin `’` and soft hyphens render in `LM-Roman-10`; non-breaking `&nbsp;&middot;` prevents leading orphaned dots; coursework left-aligned.
- **Accessibility & Responsive**: Passed — WCAG AA+ contrast in light and dark modes; `0px` horizontal overflow at `320px`, `390px`, `768px`, `1024px`, and `1440px`; `prefers-reduced-motion` honored.
- **Production & Links**: Passed — `npm run build` generates 111 files cleanly; all internal links return 200; `/writing/` redirects on both Vercel (`vercel.json` 301) and GitHub Pages (`public/writing/index.html`).

## Assumptions

- Contact remains as the 3rd primary navigation item (`Research · Background · Contact`) so academic correspondence stays one click away on every page.
- Each row (`01`–`04`) in the `Is / Ought` table pairs the corresponding dossier's empirical question with its philosophical counterpart drawn from Max's existing guiding questions.

## Open Questions

- Confirm whether any wording in the four `Is / Ought` question pairs (`source/_data/home.yml`) should be further tuned as the working manuscripts evolve.

## Review Log

| Version | Date | Change | Reason | Reviewer |
|---|---|---|---|---|
| 0.1 | 2026-12-01 | Initial `typo-mashiro` theme merge and content migration | Establish Hexo 8 scholarly monochrome baseline | Agent |
| 0.2 | 2026-12-03 | IA restructure (`Is / Ought` ledger, merged `Research`, consolidated `Background`, 3-item nav, `biaodian` `unicode-range` fix) | Eliminate 4x duplication and foreground empirical-vs-normative thesis without changing visual style | Agent |
| 0.3 | 2026-12-04 | Self-host `Montserrat` & `JetBrains Mono` WOFF2, convert/subset local TTFs to WOFF2, add `<link rel="preload">`, metric-matched fallbacks (`font-display: fallback`), conditional KaTeX/article/highlight CSS, immutable font caching in `vercel.json` | Eliminate multi-second render-blocking Google Fonts stall and FOUT/CLS font flash on page entry | Agent |
