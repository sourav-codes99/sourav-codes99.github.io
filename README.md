# Sourav Mohon Biswas: portfolio & blog

Built with [Astro](https://astro.build/) on the [AstroPaper](https://github.com/satnaing/astro-paper) theme (MIT licence).

## Run it on your computer

Needs Node.js 22 or newer.

```powershell
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # production build into dist/ (also builds the search index)
```

## Where everything lives

| What | File |
|---|---|
| Name, roles, intro, experience, research interests | `src/data/profile.ts` |
| Site title, URL, social links | `astro-paper.config.ts` |
| Projects (cards + detail pages) | `src/content/projects/*.md` |
| Research papers | `src/content/research/*.md` |
| Blog posts | `src/content/posts/*.md` |
| About page | `src/content/pages/about.md` |
| Resume | `public/resume.pdf` (add this file) |
| Colours (light / dark) | `src/styles/theme.css` |

## Add a blog post

Create `src/content/posts/my-post.md`:

```md
---
title: "My post title"
description: "One or two sentences shown in lists and search results."
pubDatetime: 2027-01-10T10:00:00+06:00
tags: ["machine-learning", "nlp"]
featured: false   # true shows it under "Featured" on the home page
draft: false      # true hides it from the site
---

Write your post here in Markdown.
```

The post page, tag pages, archives, RSS feed, search and social-preview image all update automatically on the next build.

## Add a project

Copy one of the files in `src/content/projects/`, change the frontmatter (`title`, `category`, `order`, `description`, `tags`, `liveUrl` / `repoUrl`, `glance`, `explore`) and write the detail page below it. To add a screenshot, put the image next to the file and set `cover: ./my-image.png` and `coverAlt: "..."`.

## Deploy

The site is hosted on GitHub Pages at https://souravious.me. Every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes it.

One-time setup, in the repository's **Settings > Pages**: set **Source** to **GitHub Actions**, set **Custom domain** to `souravious.me`, and tick **Enforce HTTPS** once GitHub allows it.
