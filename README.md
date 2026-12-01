# Academic website

Personal research site and blog, built with [Astro](https://astro.build) and hosted on GitHub Pages.
The look follows `DESIGN.md` in this folder.

## Run it on your computer

```bash
pnpm install
```

```bash
pnpm dev
```

Then open http://localhost:4321. The page reloads as you edit.

## Where things live

| To change…                         | Edit…                                         |
| ---------------------------------- | --------------------------------------------- |
| Name, bio, links, interests, home-page equation | `src/data/site.ts`               |
| Portrait                           | save as `public/images/portrait.jpg`          |
| CV entries                         | `src/data/cv.ts`                              |
| Publications                       | `src/data/publications.bib`                   |
| Blog posts                         | `src/content/blog/` (one file per post)       |
| Lecture notes and talks            | `src/content/notes/` (one file per item)      |
| PDFs, portrait, other files        | `public/files/`, `public/images/`             |
| Colours, fonts, spacing            | `src/styles/global.css` (tokens at the top)   |
| Site address                       | `astro.config.mjs`                            |

The "What I work on" and research-statement blocks appear only when `interests` and
`research` in `src/data/site.ts` have entries.

## Write a blog post

Create `src/content/blog/my-post.md`. The file name becomes the address (`/blog/my-post/`).

```markdown
---
title: 'Title of the post'
description: 'One sentence shown in lists and link previews.'
date: 2026-12-01
tags: ['string-theory']
draft: false
---

Inline math like $e^{i\pi} = -1$, and display math:

$$
S = \frac{1}{4\pi\alpha'} \int d^2\sigma \, \partial_a X^\mu \partial^a X_\mu
$$
```

- `draft: true` shows the post while running `pnpm dev` but leaves it out of the published site.
- Use `.mdx` instead of `.md` if a post needs custom components.
- Images: put them in `public/images/` and write `![caption](/images/figure.png)`.

## Add a paper

On INSPIRE, open the paper, choose **cite → BibTeX**, and paste the entry into
`src/data/publications.bib`. Math in titles is typeset. Add the line `selected = {true},`
to an entry to feature it on the home page.

## Add lecture notes or a talk

Create a file in `src/content/notes/`, for example `my-notes.md`, and put the PDF in
`public/files/`:

```markdown
---
title: 'Title of the notes or talk'
kind: notes        # or: talk
date: 2026-08-01
venue: 'Course, school or seminar'
description: 'One or two sentences.'
pdf: '/files/my-notes.pdf'
---
```

`slides` and `video` are optional link fields for talks.

## Publish on GitHub Pages

One-time setup:

The site lives in the repository `Debaiudh97/debaiudh97.github.io`, with
**Settings → Pages → Build and deployment → Source: GitHub Actions**, and is served at
the custom domain **https://debaiudh.codes** (registered at name.com through the GitHub
Student Developer Pack; `debaiudh97.github.io` redirects there).

Every push to `main` rebuilds and publishes the site (`.github/workflows/deploy.yml`).

The domain is set in three places, which must agree: `public/CNAME`, `SITE` in
`astro.config.mjs`, and **Settings → Pages → Custom domain**. The DNS records at
name.com point the domain at GitHub Pages.

The free domain lasts one year; renew it at name.com before it expires, or the site
will only be reachable at `debaiudh97.github.io` (after clearing the custom domain).

## Check the built site before pushing

```bash
pnpm build
```

```bash
pnpm preview
```

## Design

`DESIGN.md` describes the design: the palette, the typeface, the margin-and-text layout and
the rules that keep new pages consistent.

The `_reference/` folder holds a collection of other design files; it is not part of the
site and is ignored by git.
