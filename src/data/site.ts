// Everything personal lives in this one file.
// Any link left as an empty string is simply not shown.
// Sections with an empty list (interests, research) are left off the pages.

interface Interest {
  title: string;
  text: string;
}

export const site = {
  name: 'Debaiudh Das',
  role: 'PhD student in theoretical physics',
  affiliation: 'Bose Institute',
  affiliationUrl: 'https://www.jcbose.ac.in',
  location: 'Kolkata, India',
  email: 'debaiudh.das@jcbose.ac.in', // shown on the home page, CV and footer

  // One line, used in search results and link previews.
  description:
    'Personal academic website of Debaiudh Das, PhD student in theoretical physics at Bose Institute, Kolkata.',

  // The line under the name at the top of the home page.
  tagline: 'PhD researcher in theoretical high-energy physics at Bose Institute, Kolkata.',

  // Short paragraphs for the home page. Plain text.
  bio: [
    'I am a PhD student in the Department of Physical Sciences at Bose Institute, Kolkata, working under the supervision of Dr. Pramod Shukla.',
    'Previously, I completed my Integrated MSc in Physical Sciences at the National Institute of Science Education and Research (NISER), Bhubaneswar. My broad academic interests lie in string theory, quantum gravity, and quantum field theory.',
  ],

  // The equation set in the plate on the home page's cover, in LaTeX,
  // with a one-line caption. Set tex to '' to remove the blackboard.
  equation: {
    tex: String.raw`S = -\frac{1}{4\pi\alpha'} \int d^2\sigma \, \sqrt{-h}\; h^{ab}\, \partial_a X^\mu \, \partial_b X_\mu`,
    caption: 'The Polyakov action: a string sweeping out a surface in spacetime.',
  },

  // Your portrait. Save the image at public/images/portrait.jpg and it appears on the
  // home page; until that file exists, nothing is shown.
  photo: '/images/portrait.jpg',

  // Optional. Each entry is { title: '...', text: '...' } and appears under "What I work on".
  interests: [] as Interest[],

  // Optional. A longer research statement for the Research page, one string per paragraph.
  research: [] as string[],

  links: [
    { label: 'arXiv', href: 'https://arxiv.org/search/?query=Das%2C+Debaiudh&searchtype=author' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/debaiudh-das-14982ba4/' },
    { label: 'INSPIRE', href: '' },
    { label: 'Google Scholar', href: '' },
    { label: 'ORCID', href: '' },
    { label: 'GitHub', href: '' },
  ],

  nav: [
    { label: 'Research', href: '/research/' },
    { label: 'Writing', href: '/blog/' },
    { label: 'Notes and talks', href: '/notes/' },
    { label: 'CV', href: '/cv/' },
  ],
};

export const profileLinks = site.links.filter((l) => l.href);
