// Everything on the home page that changes over time lives here.

export interface Link { label: string; href: string }

export interface Featured {
  name: string;
  tagline: string;
  description: string;
  links: Link[];
}

export const featured: Record<'nornis' | 'bibliotaph', Featured> = {
  nornis: {
    name: 'Nornis',
    tagline: 'A memory for your D&D world',
    description:
      'Give it session notes, handwritten pages and maps. It proposes the people, places and storylines it finds, and you decide what becomes canon.',
    links: [
      { label: 'nornis.munkyc.dev', href: 'https://nornis.munkyc.dev' },
      { label: 'Source', href: 'https://github.com/munkycdev/nornis' },
    ],
  },
  bibliotaph: {
    name: 'Bibliotaph',
    tagline: 'The right page in the RPG library you already own',
    description:
      'A free app that catalogues your PDFs, maps and handouts where they are, then searches every page of every book.',
    links: [
      { label: 'bibliotaph.munkyc.dev', href: 'https://bibliotaph.munkyc.dev' },
      { label: 'Source', href: 'https://github.com/munkycdev/bibliotaph' },
    ],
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
