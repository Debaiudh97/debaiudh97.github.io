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

1. Create a public repository on GitHub named `USERNAME.github.io` (your username).
2. In `astro.config.mjs`, replace `USERNAME` in the `SITE` line.
3. Push this folder to that repository's `main` branch.
4. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

After that, every push to `main` rebuilds and publishes the site
(`.github/workflows/deploy.yml`). The site appears at `https://USERNAME.github.io`.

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
