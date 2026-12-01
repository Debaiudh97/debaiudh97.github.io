# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted about equally (confirmed by the owner):

- **People looking him up**: faculty, postdoc and fellowship committees, and potential
  collaborators. They arrive from a search, an email signature or arXiv, usually on a laptop,
  and want his position, background, papers and CV quickly.
- **Readers**: fellow students and physicists who come for explanations, lecture notes and
  posts with mathematics, and return when there is something new.

## Product Purpose

The personal academic website of Debaiudh Das, a PhD student in theoretical high-energy
physics at Bose Institute, Kolkata. It states who he is and where, lists his papers and CV,
and gives him a place to publish writing, lecture notes and talks.

Within a few seconds on the home page a visitor should be able to: see who he is and where;
reach the CV; find his papers; and contact him.

## Operating Context

- Static site built with Astro, hosted on GitHub Pages at the custom domain `https://debaiudh.codes`.
- Content is edited by hand: profile in `src/data/site.ts`, CV in `src/data/cv.ts`,
  publications as BibTeX in `src/data/publications.bib`, posts and notes as Markdown.
- Posts contain LaTeX mathematics, typeset at build time with KaTeX.

## Capabilities and Constraints

- Sections: Home, Research (publication list), Writing (blog), Notes and talks, CV.
- Light and dark themes with a switch; both must be kept.
- Writing and Notes are currently empty and must read sensibly when empty.
- The research-statement and interests blocks are optional and currently empty by choice.
- No unpublished research, collaborator names on unpublished work, or project specifics may
  appear on the site.

## Brand Commitments

- All written content (bio, tagline, CV entries, publication) stays word for word.
- The Polyakov action stays on the home page in some form.
- The portrait (`public/images/portrait.jpg`) stays on the home page.

## Evidence on Hand

- One public preprint: arXiv:1806.10221 (quant-ph, 2018).
- Full CV: education, academic projects, schools and workshops, awards and fellowships.
- Portrait photograph.
- Not available, and not to be invented: research statement, interests list, blog posts,
  lecture notes, talks, a CV PDF.

## Product Principles

1. Identity first: name, position, institute and field are legible before anything else.
2. The four jobs (who, CV, papers, contact) are reachable from the first screen.
3. Mathematics is first-class content and must be typeset as well as the prose.
4. Say only what is public and true; empty sections stay honestly empty.
5. Easy for one person to maintain by editing text files.
