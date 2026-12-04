# Max Chang — Personal Academic Website (Hexo + `typo-mashiro`)

Personal academic website for **Max Chang (Man Ching Chang · 張文正)**, powered by **Hexo 8** with a custom merged theme [`themes/typo-mashiro/`](./themes/typo-mashiro) combining:

- **[hexo-theme-mashiro](https://github.com/bill-xia/hexo-theme-mashiro)** — LaTeX/CTeX scholarly typography core (bundled Latin Modern `LM-Roman-10` & `LM-Mono-10`, CJK punctuation compression `biaodian`, booktabs three-line tables, automatic section numbering `1` / `1.1`, Table of Contents, KaTeX math rendering, dotted-leader archives, code copy buttons, and image captions/lightbox).
- **[hexo-theme-typo](https://github.com/rankangkang/hexo-theme-typo)** — Minimalist modern outer shell (clean sticky header, dashed post dividers, `{ Read More }` animated brackets, `⌗` tags & unnumbered heading markers, zebra archive rows, underline paginator, and automatic + manual Light/Dark mode with Atom One syntax highlighting).

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start local Hexo preview server (http://localhost:4000)
npm run build    # Generate static site into ./public
npm run clean    # Clear Hexo cache and ./public
```

## Content Structure

- `_config.yml` — Site-level Hexo configuration (URL, permalinks, markdown-it + KaTeX, Atom RSS feed).
- `_config.typo-mashiro.yml` — Theme settings (`menu`, `footer_archives`, `masthead`, `title_number`, `blockquote`, `toc`, `math`, `biaodian`, `dark_mode`, `copyright`).
- `source/_data/home.yml` — Home page `Abstract`, `Is / Ought` paired-question ledger, `Selected Work`, and `Recent` updates.
- `source/_posts/` — Research dossiers, working papers, essays, and notes (automatically indexed on Home, Research, Archives, Categories, and Tags).
- `source/research/index.md` — Stage Key, automated project dossiers, open questions, and thematic tracks (`/writing/` redirects here).
- `source/background/index.md` — Narrative biography, education & coursework, distinctions, music & collective practice, and full dated timeline.
- `source/contact/index.md` — Correspondence & external links.
- `source/404.md` — Custom 404 page.

## Adding New Posts

Create a Markdown file in `source/_posts/` (or run `npx hexo new "Post Title"`):

```yaml
---
title: "Your Essay or Research Note"
subtitle: "Optional academic subtitle"
date: 2026-12-01 12:00:00
category_label: "Working Paper"
status: "Draft"
title_number: true   # Enables Mashiro LaTeX section numbering (1, 1.1, ...)
toc: true            # Enables monograph Table of Contents
categories:
  - Philosophy
tags:
  - Epistemology
---
```
