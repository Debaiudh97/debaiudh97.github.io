---
name: Debaiudh Das
description: A personal academic site built as a preprint, with a yellow card cover and white inside pages.
colors:
  cover: "#f5c400"
  cover-ink: "#17140c"
  cover-soft: "#4a3f0a"
  plate: "#ffffff"
  paper: "#ffffff"
  ink: "#17140c"
  ink-soft: "#3a3629"
  muted: "#6a6455"
  rule: "#d8d3c4"
  wash: "#f5f1e4"
  stamp-violet: "#2b3a9e"
  stamp-violet-hover: "#1b2670"
  slate: "#17140c"
  code-ink: "#f3ecd6"
  night-cover: "#0e0c07"
  night-cover-soft: "#cfa91c"
  night-paper: "#15120b"
  night-ink: "#f1e9d2"
  night-ink-soft: "#d6cdb4"
  night-muted: "#a39a80"
  night-rule: "#3a3424"
  night-wash: "#221d11"
  night-violet: "#b3bcff"
  night-violet-hover: "#d5daff"
typography:
  display:
    fontFamily: "'STIX Two Text Variable', 'STIX Two Text', 'Times New Roman', Times, serif"
    fontSize: "clamp(4.25rem, min(13vw, 17.5vh), 10.5rem)"
    fontWeight: 500
    lineHeight: 0.88
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'STIX Two Text Variable', 'STIX Two Text', 'Times New Roman', Times, serif"
    fontSize: "clamp(3rem, 7vw, 4.5rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'STIX Two Text Variable', 'STIX Two Text', 'Times New Roman', Times, serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.3
  entry-title:
    fontFamily: "'STIX Two Text Variable', 'STIX Two Text', 'Times New Roman', Times, serif"
    fontSize: "1.3125rem"
    fontWeight: 400
    lineHeight: 1.35
  lead:
    fontFamily: "'STIX Two Text Variable', 'STIX Two Text', 'Times New Roman', Times, serif"
    fontSize: "1.3125rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "'STIX Two Text Variable', 'STIX Two Text', 'Times New Roman', Times, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'onum', 'pnum'"
  marginalia:
    fontFamily: "'STIX Two Text Variable', 'STIX Two Text', 'Times New Roman', Times, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "'Courier Prime', 'Courier New', Courier, monospace"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: "'lnum', 'tnum'"
  code:
    fontFamily: "'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  none: "0"
  code-inline: "2px"
  code-block: "3px"
spacing:
  gutter: "2rem"
  gutter-narrow: "1.25rem"
  col-gap: "3rem"
  margin-col: "10.5rem"
  measure: "38rem"
  page: "70rem"
  entry-gap: "1.75rem"
  block: "5rem"
  block-narrow: "3.5rem"
components:
  band:
    backgroundColor: "{colors.cover}"
    textColor: "{colors.cover-ink}"
    padding: "1.35rem 2rem"
  cover:
    backgroundColor: "{colors.cover}"
    textColor: "{colors.cover-ink}"
    typography: "{typography.display}"
  plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.75rem"
  report-line:
    textColor: "{colors.cover-ink}"
    typography: "{typography.label}"
  theme-toggle:
    textColor: "{colors.cover-soft}"
    typography: "{typography.label}"
    padding: "0"
  theme-toggle-hover:
    textColor: "{colors.cover-ink}"
  link:
    textColor: "{colors.stamp-violet}"
  link-hover:
    textColor: "{colors.stamp-violet-hover}"
  entry-title-link:
    textColor: "{colors.ink}"
    typography: "{typography.entry-title}"
  entry-title-link-hover:
    textColor: "{colors.stamp-violet}"
  margin-date:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  code-inline:
    backgroundColor: "{colors.wash}"
    rounded: "{rounded.code-inline}"
    padding: "0.1em 0.35em"
  code-block:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.code-ink}"
    typography: "{typography.code}"
    rounded: "{rounded.code-block}"
    padding: "1.25rem 1.5rem"
---

# Design System: Debaiudh Das

This file records the design of the site as it was actually built. The working values
live at the top of `src/styles/global.css`; if the two ever disagree, the stylesheet is
right and this file should be corrected. The token block above uses the light theme as
the reference. The `night-` entries are the dark theme's values for the same roles.

## Overview

**Creative North Star: "Yellow Cover Preprint"**

The site is a preprint of the kind institutes mailed out before arXiv: a coloured card
cover that says who wrote it and where, and plain inside pages for reading. The home page
is the cover. It is a full field of yellow card with the name set very large, a typed
report line in the corner giving institute, city and position, the portrait and the
Polyakov action each in a bordered plate, and a contents line along the bottom edge.
Every other page is an inside page: white paper, black serif type, a narrow margin column
for dates. A band of the same yellow stock runs across the top of every page, so an
inside page still belongs to the same booklet.

Colour is deliberately scarce. There is the yellow of the cover, black ink, and one
second ink, a stamp violet, used only for links and for marks. Everything is flat, as
printed card and paper are: no shadows, no gradients, no rounded panels.

The dark theme is the same booklet at night. The cover turns near-black with yellow ink,
the plates become the yellow card, and the inside pages are a warm near-black with cream
text.

**Key Characteristics:**

- One coloured surface (the cover and the band), everything else paper.
- One serif family for all text; a typewriter face for a small, fixed set of labels.
- Dates, years and side-heads sit in a margin column beside the text.
- Rules are single ink lines. Panels ("plates") have a full ink border and square corners.
- Flat throughout. The only motion is a short fade on the menu underline.

## Colors

Printed card, black ink and one stamp ink. All pairs below pass the usual 4.5:1 contrast
test for text.

### Primary

- **Cover Stock Yellow** (`cover`): the home page cover and the band at the top of every
  page in the light theme. In the dark theme the same yellow becomes the ink on the cover
  and the fill of the plates. It is also the text-selection colour on inside pages.

### Secondary

- **Stamp Violet** (`stamp-violet`, hover `stamp-violet-hover`; at night `night-violet`,
  hover `night-violet-hover`): the second ink. Links on inside pages, the underline under
  the current page in the menu and in tag filters, the underline under the owner's name
  in author lists, and the keyboard focus ring.

### Neutral

- **Press Black** (`cover-ink`, `ink`, `slate`): all text on the cover and on white pages,
  every rule and plate border, and the background of code blocks.
- **Warm Soft Black** (`ink-soft`): secondary paragraphs, such as descriptions under
  an entry title and the intro line under a page title.
- **Margin Grey** (`muted`): everything in the margin column, captions, fine print.
- **Cover Shade** (`cover-soft`): quiet text on the cover stock. Used so far only for the
  theme switch.
- **Paper White** (`paper`, `plate`): inside pages, and the plates on the cover.
- **Paper Wash** (`wash`): the fill behind inline code.
- **Soft Rule** (`rule`): the light line used only inside long prose (the short divider
  and the line above footnotes).
- **Code Cream** (`code-ink`): text in code blocks, in both themes.
- **Night values** (`night-*`): warm near-blacks and creams that fill the same roles in
  the dark theme. Night Cover is darker than Night Paper, so the cover still reads as a
  separate sheet; a 1.5px yellow rule closes the cover at its bottom edge.

### Named Rules

**The Cover Stock Rule.** Yellow is the cover and the band, nothing else. On an inside
page yellow never fills a panel, a button or a highlight (text selection is the single
exception).

**The Second Ink Rule.** Stamp violet is for links and marks only: something you can
click, or a mark that says "you are here" or "this is me". It is never used for headings,
body text or decoration.

**The Cover Ink Rule.** On the cover and the band, links are the cover's own ink with an
underline, not violet. The only violet on cover stock is the underline under the current
page in the menu.

## Typography

**Display and body font:** STIX Two Text Variable (falls back to Times New Roman)
**Label font:** Courier Prime (falls back to Courier New)
**Code font:** JetBrains Mono Variable

**Character:** STIX Two is the face of typeset physics, so prose, headings and KaTeX
mathematics sit together without a seam. Courier Prime is the typewriter that filled in
the report number on a preprint cover. Body text uses old-style figures; margins, link
rows and tables use lining figures.

### Hierarchy

- **Display** (500, `clamp(4.25rem, min(13vw, 17.5vh), 10.5rem)`, line-height 0.88,
  tracking -0.04em): the name on the cover, one word per line. Home page only.
- **Headline** (500, `clamp(3rem, 7vw, 4.5rem)`, line-height 1, tracking -0.025em): the
  title of an inside page or a post. Fixed at 3rem below 800px.
- **Title** (500, 1.5rem, line-height 1.3): section headings on a page and second-level
  headings inside a post.
- **Entry title** (400, 1.3125rem, line-height 1.35): the title of a paper, post or note
  in a list. The same size in italic is the third-level heading inside a post.
- **Lead** (400, 1.3125rem, line-height 1.5): the intro under a page title, the first
  paragraph of the bio, the tagline and contents line on the cover.
- **Body** (400, 1.125rem, line-height 1.6): all running text, held to a 38rem column
  (about 72 characters).
- **Marginalia** (400, 1rem, line-height 1.8): margin text, fine print, captions, link
  rows. Italic when it is a name or a label ("Topics", "Filed under", "Revised").
- **Label** (Courier Prime 400, 0.9375rem, tabular lining figures): see the rule below.
- **Code** (JetBrains Mono, 0.875rem, line-height 1.65): code blocks; inline code is
  0.8em of the surrounding text.

### Named Rules

**The Typewriter Rule.** Courier Prime is used only where a typewriter would have been:
the report line on the cover, dates, years and periods in the margin, the equation
number, and the theme switch. Never for headings, menus or running text.

**The One Family Rule.** Emphasis comes from size, weight (400, 500, 600) and italic
within STIX Two. A second text or display face is not added.

## Layout

A left-aligned page, at most 70rem wide with 2rem gutters (1.25rem below 800px). Inside
pages are built from rows of two columns: a 10.5rem margin column, a 3rem gap, and a text
column of at most 38rem. The margin column holds dates, years, CV periods, side-heads and
a post's particulars; the text column holds everything else. The space to the right of
the text column is left empty on wide screens.

Vertical rhythm, as built: 4.5rem above a page title and 3rem below it; 5rem between
major blocks (3.5rem on narrow screens); 3.5rem to 4rem between groups on the CV and
notes pages; 1.75rem between entries in a list (1rem on the CV); 6rem above the footer.

The cover has its own grid: a wide column for the name and tagline, a narrow column
(11rem to 17rem) for the report line and portrait, then the equation plate and the
contents line at full width. On screens wider than 800px it is at least as tall as the
window under the band, capped at 56rem, so the contents line sits at the bottom edge.

There is one breakpoint, 800px. Below it every row collapses to a single column with the
margin text above the entry, the cover restacks (name full width, tagline and report line
beside a smaller portrait, equation caption under the formula), and the menu wraps to its
own line under the name.

**The Margin Rule.** A date, year or period goes in the margin column in the typewriter
face, not inline in the text. In a list of papers the year is printed once, beside the
first paper of that year.

## Elevation & Depth

None. The site is flat in both themes and uses no shadows, blurs or gradients. Surfaces
are told apart by stock (yellow card against white paper) and by ink lines. In the dark
theme, where cover and page are both dark, a 1.5px rule does the separating.

**The Flat Print Rule.** Nothing floats. If two things need separating, use space first,
then a single ink rule.

## Shapes

Square corners everywhere. The only radii are small softenings on code: 2px on inline
code and 3px on code blocks.

Lines come in two kinds. The structural line is 1.5px in ink: the plate border, the rule
above the contents line, the rule above the footer, the top and bottom of a table, the
bar beside a blockquote. The quiet line is 1px in the soft rule colour and appears only
inside long prose. Table heads take a 1px ink line beneath them.

Underlines are the site's marks: thin (about 0.06em to 0.07em) under links, heavier
(0.09em to 0.14em) under the current page, the owner's name, and a cover link on hover.

## Components

### The band (every page)

A strip of cover stock across the top, 1.35rem of padding above and below. From the left:
the owner's name (600, 1.5rem), the menu (1.125rem, cover ink), and the theme switch at
the far right. A menu link shows a 0.12em underline on hover, fading in over 0.15s; the
current page keeps that underline in stamp violet. On the home page the name is hidden,
because the cover already carries it, and the menu moves to the left edge.

### Theme switch

A single typewritten word, "Dark" or "Light", naming the theme you would switch to. Cover
Shade at rest; cover ink with a thin underline on hover. No icon, no border, no fill.

### The cover (home page)

The signature component. Yellow field; report line typed at top right (three short lines,
right-aligned); the name in Display type at lower left with the tagline under it; the
portrait plate at right; the equation plate across the full width; the contents line at
the bottom, separated by a 1.5px ink rule, with four links at 1.3125rem.

### Plates

A panel with a full 1.5px ink border and square corners, used to hold a picture or an
equation. White in the light theme, yellow card in the dark theme, with black ink in
both. The portrait plate has 0.75rem of white around a 4:5 photograph. The equation plate
has the formula at left and, at right, an italic caption with a typewritten equation
number ("Eq. (1)") beneath it.

### Page title

On every inside page: the title in Headline type, then one intro sentence in Lead type
in the soft ink colour. It sits in the text column, with the margin column left empty.

### Entry lists (papers, posts, notes, CV)

Each entry is a row: a typewritten date, year or period in the margin, and in the text
column a title, one or two lines in soft ink, optional fine print in margin grey, and a
row of links at 1rem. Post titles are links in ink that turn violet on hover. In a paper's
author list the owner's name is in full ink with a 0.12em violet underline.

### Inline link rows

A wrapping row of plain text links at 1rem (profile links, the tag filter, the footer).
The current item is in ink with a violet underline.

### Links in prose

Violet with a faint violet underline (35 per cent strength) that becomes full on hover.
Elsewhere on inside pages links have no underline until hovered.

### Prose furniture (posts)

- **Code blocks:** always dark in both themes: black slate, cream text, 3px corners.
- **Inline code:** paper wash fill, 2px corners.
- **Tables:** set as in a paper: a 1.5px rule above and below, a 1px rule under an
  italic head, no vertical lines; wide tables scroll sideways.
- **Blockquotes:** italic, soft ink, with a 1.5px ink bar on the left.
- **Display equations:** scroll sideways rather than break the page.
- **Post particulars:** date, reading time and topics sit in the margin and stay in view
  while the post scrolls.

### Footer

A 1.5px ink rule, then a row: the year in the margin in the typewriter face, and a link
row (profiles, email, RSS) in the text column.

### Focus ring

A 2px outline, offset 3px: violet on inside pages, cover ink on the cover and band.

## Do's and Don'ts

### Do:

- **Do** keep yellow to the cover and the band. A new inside page is white paper with the
  band above it.
- **Do** put dates, years and periods in the margin column in Courier Prime, and keep
  running text within the 38rem column.
- **Do** build a new page from the existing pieces: page title, then rows of margin plus
  text, then entry lists.
- **Do** use a plate (1.5px ink border, square corners) when a picture or an equation
  needs a frame, and a single 1.5px ink rule when a section needs closing.
- **Do** change colours and sizes only through the tokens at the top of
  `src/styles/global.css`, and give every new colour a value in both themes.
- **Do** check both themes after any change. Yellow is a background by day and an ink by
  night, so a colour that works in one can fail in the other.

### Don't:

- **Don't** use stamp violet for anything that is not a link or a mark.
- **Don't** add shadows, gradients, or rounded panels. The only rounded corners are the
  2px and 3px on code.
- **Don't** set headings, menus or body text in Courier Prime, and don't add a further
  typeface.
- **Don't** put violet links on the cover stock. Links there are cover ink with an
  underline.
- **Don't** return to the academic-template look this design replaced: a menu bar over a
  round portrait with blue links on white.
- **Don't** add a plate just for decoration. So far a plate holds either the portrait or
  an equation.
