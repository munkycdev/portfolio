// Everything on the home page that changes over time lives here.

export interface Link { label: string; href: string }

export interface Featured {
  name: string;
  tagline: string;
  description: string;
  links: Link[];
}

export const featured: Record<'nornis' | 'bibliotaph' | 'miseva', Featured> = {
  nornis: {
    name: 'Nornis',
    tagline: 'A memory for your D&D world',
    description:
      'Give it session notes, handwritten pages and maps. It proposes the people, places and storylines it finds, and you decide what becomes canon.',
    links: [
      { label: 'nornis.app', href: 'https://nornis.app' },
      { label: 'Source', href: 'https://github.com/munkycdev/nornis' },
    ],
  },
  bibliotaph: {
    name: 'Bibliotaph',
    tagline: 'The right page in the RPG library you already own',
    description:
      'A free app that catalogues your PDFs, maps and handouts where they are, then searches every page of every book.',
    links: [
      { label: 'bibliotaph.online', href: 'https://bibliotaph.online' },
      { label: 'Source', href: 'https://github.com/munkycdev/bibliotaph' },
    ],
  },
  miseva: {
    name: 'Miséva',
    tagline: 'Good company in the kitchen',
    description:
      'Keep the recipes you love, bring a whole meal together, and get a nudge at the right moment so every dish is ready at once.',
    links: [{ label: 'miseva.app', href: 'https://miseva.app' }],
  },
};

export type Icon = 'photo' | 'pages' | 'die' | 'aperture';

export const inProgress: { name: string; icon: Icon; description: string; links: Link[] }[] = [
  {
    name: 'Folium',
    icon: 'photo',
    description: 'A Mac photo catalog for collections bigger than the Mac. Its first rule: never delete a photo.',
    links: [{ label: 'Source', href: 'https://github.com/munkycdev/folium' }],
  },
  {
    name: 'Velum',
    icon: 'pages',
    description: 'A calm place to think. Conversations and journals become a wiki that shows its evidence.',
    links: [{ label: 'Source', href: 'https://github.com/munkycdev/velum' }],
  },
  {
    name: 'Athenor',
    icon: 'die',
    description: 'Software that dice makers can run under their own brand.',
    links: [],
  },
  {
    name: 'Apture',
    icon: 'aperture',
    description: 'Helps students with ADHD stay on top of coursework where the Canvas learning system falls short.',
    links: [],
  },
];

// Until the posts are moved in, these point at the Bear Blog copies.
const bear = 'https://munkycdev.bearblog.dev';

export const posts = [
  { title: 'Maintaining healthy distance', date: '2024-11-18', href: `${bear}/healthy-distance/` },
  { title: 'Who’s it all for?', date: '2024-09-09', href: `${bear}/whos-it-for/` },
  { title: 'Delivering and team commitments', date: '2024-07-24', href: `${bear}/delivering-and-team-commitments/` },
  { title: 'Operational key results', date: '2023-08-02', href: `${bear}/operational-key-results/` },
];

export const tools = [
  { title: 'Application health checklist', href: `${bear}/application-health-checklist/` },
  { title: 'Engineering manager competency map', href: `${bear}/em-competency-map/` },
  { title: 'Personal development framework', href: `${bear}/personal-development-framework/` },
  { title: 'Personal development, an opinionated approach', href: `${bear}/pdf-opinionated-approach/` },
  { title: 'Security champion brainstorm', href: `${bear}/security-champion-brainstorm/` },
];
