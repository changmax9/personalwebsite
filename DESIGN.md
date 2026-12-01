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

A static **Hexo 8** academic personal website for **Max Chang (Man Ching Chang · 張文正)**, a high school student researcher at Shanghai High School International Division (Class of 2027) exploring Philosophy and Psychology. The custom theme `themes/typo-mashiro` merges two GitHub Hexo themes:

- **Core prose & academic engine (`bill-xia/hexo-theme-mashiro`)**: Bundled Latin Modern (`LM-Roman-10`, `LM-Mono-10`) and CJK punctuation (`biaodian-minus59.ttf`), LaTeX booktabs three-line tables, automatic hierarchical section numbering (`1`, `1.1`, `1.1.1`), build-time KaTeX math rendering, monograph Table of Contents, dotted-leader archive entries, code copy buttons, and image captions/lightbox.
- **Outer shell & modern restraint (`rankangkang/hexo-theme-typo`)**: Sticky single-row minimalist header with hairline rule (enriched with Mashiro frosted glass), dashed post dividers, `{ Read More }` animated curly-brace affordances, `⌗` tag and unnumbered heading markers, alternating zebra archive rows, underline-tab paginator, and automatic + manual Light/Dark mode (`atom-one-light` / `atom-one-dark` code syntax themes).

## Colors

- **Posture**: Pure paper-and-ink monochrome with restrained academic link ink, WCAG AA+ contrast in both modes.
- **Light Mode**: Ground `#FFFFFF`, subtle surface `#FAFAFA`, primary ink `#111111`, body ink `#222222`, secondary `#555555`, muted metadata `#6E6E6E` (>= 4.9:1 on `#FFFFFF`), hairline `#DDDDDD`, strong booktabs rule `#111111`, link ink `#2659B8`.
- **Dark Mode**: Ground `#1C1E24`, subtle surface `#23262E`, code surface `#15171C`, primary ink `#F1F3F5`, body ink `#DADDE3`, secondary `#B0B5BF`, muted `#8F96A3`, hairline `#363A45`, strong rule `#D4D8E0`, link ink `#7AB3EF`.

## Typography

- **Body & Display**: Bundled `LM-Roman-10` (400/700, roman/italic, `font-display: swap`) + `biaodian` + system Songti CJK serif (`Songti TC`, `Songti SC`, `Noto Serif CJK TC`) — avoiding 24 MB CJK webfont downloads while keeping authentic LaTeX typography.
- **UI Chrome**: `Montserrat` with clean system sans fallback for compact nav links.
- **Code & Tabular Metadata**: `JetBrains Mono` falling back to bundled `LM-Mono-10` for code blocks, dates, project numbers (`01`–`04`), and survey statistics (`n = 25 / 40`).
- **Heading Conflict Rule**: Posts with `title_number: true` display Mashiro LaTeX section numbers (`1`, `1.1`); unnumbered posts/pages display Typo's `⌗` marker so the two motifs never collide.

## Layout

- **Shell Container**: Centered `820px` max-width (`--shell-width`) with responsive horizontal padding (`clamp(20px, 5vw, 40px)`).
- **Article Reading Measure**: Centered `44rem` (`--measure`) matching Mashiro's classic CTeX measure; justified paragraphs on desktop (`>= 640px`), left-aligned on narrow mobile screens to prevent word rivers.

## Elevation & Depth

- Flat paper-and-hairline hierarchy: no decorative drop shadows or SaaS cards. Hierarchy comes from `1.5px` booktabs rules, `1px` solid/dashed dividers, `2px` quote/TOC vertical bars, and tonal zebra rows.

## Components

- **Sticky Frosted Header**: Single-row brand + nav + dark mode toggle + mobile menu toggle (`>= 38px` hit targets, Escape to close).
- **Booktabs Three-Line Tables**: `1.5px` top/bottom strong rules, `1px` header divider, subtle row hairlines.
- **Survey Proportion Figure**: Monochrome ink horizontal bars with `tabular-nums` paired with explicit methodological scope notes.
- **Code Blocks**: Line-numbered highlight tables with hover/focus `Copy` button and light/dark Atom One palettes.

## Do's and Don'ts

- **Do** keep research stage honesty explicit (distinguish working papers, collaborative research, exploratory surveys, and pilot studies from peer-reviewed publications).
- **Do** edit personal homepage content via `source/_data/home.yml`, standalone pages in `source/*/index.md`, and new essays/dossiers in `source/_posts/`.
- **Don't** hardcode personal copy into `themes/typo-mashiro/layout/*.ejs`; keep the merged theme reusable.
- **Don't** re-introduce jQuery 1.4.3 or un-scoped `before_post_render` regex transforms on code/math blocks.

## Request Anchor & Decisions

- **Request**: Merge `rankangkang/hexo-theme-typo` and `bill-xia/hexo-theme-mashiro`, switch workspace to Hexo, and migrate all of Max Chang's content.
- **Confirmed Choices**: Genuine Hexo workspace; Mashiro academic prose core + Typo minimalist modern shell; original paper-and-ink monochrome light/dark palette.
- **Assumptions**: Local KaTeX build-time rendering (`markdown-it-texmath` + bundled `katex@0.19.1` CSS/fonts) replaces external CDN math lag while keeping optional MathJax config support; vanilla JS lightbox + clipboard replaces legacy jQuery 1.4.3 Fancybox 1.3.4.
