// Everything personal lives in this one file.
// Lines marked TODO are placeholders: replace them with your own details.
// Any link left as an empty string is simply not shown.

export const site = {
  name: 'Debaiudh Das', // TODO: check spelling / preferred form
  role: 'TODO: your position', // e.g. "PhD student in theoretical physics"
  affiliation: 'TODO: your institute',
  affiliationUrl: '',
  location: '',
  email: '', // shown on the home page and CV only if filled in

  // One line, used in search results and link previews.
  description: 'Research, notes and writing on theoretical physics.',

  // The large line at the top of the home page.
  tagline: 'TODO: one sentence on what you work on.',

  // Two or three short paragraphs for the home page. Plain text.
  bio: [
    'TODO: a short paragraph about who you are and where you work.',
    'TODO: a second paragraph on what you are currently thinking about.',
  ],

  // Put a portrait at public/images/portrait.jpg and set this to '/images/portrait.jpg'.
  photo: '',

  interests: [
    { title: 'TODO: first interest', text: 'One or two sentences describing it.' },
    { title: 'TODO: second interest', text: 'One or two sentences describing it.' },
    { title: 'TODO: third interest', text: 'One or two sentences describing it.' },
  ],

  // A longer research statement for the Research page. One string per paragraph.
  research: [
    'TODO: a paragraph or two describing your research programme, written for a physicist outside your subfield.',
  ],

  links: [
    { label: 'arXiv', href: '' },
    { label: 'INSPIRE', href: '' },
    { label: 'Google Scholar', href: '' },
    { label: 'ORCID', href: '' },
    { label: 'GitHub', href: '' },
  ],

  nav: [
    { label: 'Research', href: '/research/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Notes & Talks', href: '/notes/' },
    { label: 'CV', href: '/cv/' },
  ],
};

export const profileLinks = site.links.filter((l) => l.href);
