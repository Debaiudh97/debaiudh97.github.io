# Design

The design system for this site. The tokens live at the top of `src/styles/global.css`;
this file explains the reasoning so that later changes stay consistent.

(An earlier version of this site was built from a brand design file. That file is kept in
`_reference/design-md/claude/DESIGN.md` and is no longer used.)

## Idea

A theoretical physicist's site, read mostly by other physicists and students. Its visual
language comes from the three surfaces the subject lives on:

- the **typeset paper**: white page, black ink, one serif family, dark-blue links;
- **lecture notes**: a text column with a margin beside it for dates, years and side-heads;
- the **blackboard**: slate and chalk, used for code blocks and for the whole page in the
  dark theme.

The page stays quiet and typographic; there are no equations or illustrations on the home page.

## Colour

| Token            | Value     | Use                                                    |
| ---------------- | --------- | ------------------------------------------------------ |
| `--paper`        | `#ffffff` | Page background                                        |
| `--ink`          | `#141b2b` | Text. Blue-black, like fountain-pen ink                |
| `--ink-soft`     | `#3a4252` | Descriptions, secondary paragraphs                     |
| `--muted`        | `#5d6573` | Marginalia, captions                                   |
| `--rule`         | `#d6d9de` | The few rules there are                                |
| `--link`         | `#1f3fa6` | Links. The dark blue of hyperlinks in a typeset paper  |
| `--slate`        | `#22302c` | Code blocks                                            |
| `--chalk`        | `#eef0e8` | Writing on the board                                   |
| `--chalk-yellow` | `#f2d16b` | Text selection; coloured chalk, used very sparingly    |

Dark theme: the whole page becomes the board (`#18211f`), text is chalk, links are blue chalk
(`#a9c7f5`).

## Type

One family for everything: **STIX Two Text**, a typeface designed for scientific publishing,
chosen because it sits comfortably next to typeset mathematics. JetBrains Mono is used only
inside code.

- Body 18px, line-height 1.6, old-style figures in running text, lining figures for arXiv
  numbers and dates.
- Scale: 14, 16, 18, 21, 24, 36, 48, 72px.
- Headings are regular weight; hierarchy comes from size and from italic, not from bold.
- Text column is 38rem wide, about 72 characters.

## Layout

Everything is left-aligned on a two-column grid: a 10.5rem **margin column** and a 38rem
**text column** (`.row`, `.side`, `.main`). The margin carries information that would
otherwise need labels or boxes:

- section names, as italic side-heads;
- dates beside blog posts and talks, years beside papers, periods beside CV lines;
- a post's date, length and tags.

Below 800px the margin folds in above the text.

## Rules of thumb

- No cards, pills or boxes. Group with space and with the margin.
- No labels in capitals, and no label above a heading that only repeats it.
- Links read as plain words ("All posts"), without arrows.
- Display equations are centred, as in a paper; everything else is flush left.
- No motion. Nothing on the page moves unless the reader moves it.
- New decoration needs a reason from the subject. If it would look the same on a site about
  anything else, leave it out.
