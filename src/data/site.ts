// The projects on the home page, in the order they appear.

export interface Project {
  name: string;
  tagline: string;
  description: string;
  /** Where the app itself lives. Leave it out until visitors can open it. */
  app?: string;
  /** The code. Leave it out while the repository is private. */
  source?: string;
  /** A picture from src/assets, about 16 by 10. */
  art: { image: string; alt: string };
}

export const projects: Project[] = [
  {
    name: 'Nornis',
    tagline: 'A memory for your D&D world',
    description:
      'Give it session notes, handwritten pages and maps. It proposes the people, places and storylines it finds, and you decide what becomes canon.',
    app: 'https://nornis.munkyc.dev',
    source: 'https://github.com/munkycdev/nornis',
    art: { image: 'nornis.jpg', alt: 'Painting of a lighthouse on a cliff at sunset' },
  },
  {
    name: 'Bibliotaph',
    tagline: 'The right page in the RPG library you already own',
    description:
      'A free app that catalogues your PDFs, maps and handouts where they are, then searches every page of every book.',
    app: 'https://bibliotaph.munkyc.dev',
    source: 'https://github.com/munkycdev/bibliotaph',
    art: { image: 'bibliotaph.png', alt: 'Bibliotaph’s library, a grid of illustrated book covers' },
  },
  {
    name: 'Aster',
    tagline: 'A private dashboard for the car you own',
    description: 'It gathers what a connected car reports, shows what it means, and only ever reads.',
    app: 'https://aster.munkyc.dev',
    art: { image: 'aster.webp', alt: 'Aster’s sample dashboard: a white car above cards for its security and health' },
  },
  {
    name: 'Miséva',
    tagline: 'Good company in the kitchen',
    description:
      'Keep the recipes you love, bring a whole meal together, and get a nudge at the right moment so every dish is ready at once.',
    app: 'https://miseva.munkyc.dev',
    art: { image: 'miseva.webp', alt: 'Pasta being finished with herbs on a sunlit kitchen table' },
  },
  {
    name: 'Folium',
    tagline: 'For photo collections bigger than your Mac',
    description: 'A Mac photo catalog. Its first rule: never delete a photo.',
    source: 'https://github.com/munkycdev/folium',
    art: { image: 'folium.webp', alt: 'A wall of landscape pictures, hills at different times of day' },
  },
  {
    name: 'Velum',
    tagline: 'A calm place to think',
    description: 'Conversations and journals become a wiki that shows its evidence.',
    source: 'https://github.com/munkycdev/velum',
    art: { image: 'velum.webp', alt: 'A page in Velum’s wiki about a kitchen garden, with links to the journal entries behind each claim' },
  },
  {
    name: 'Athenor',
    tagline: 'For people who make dice',
    description: 'Software that dice makers can run under their own brand.',
    app: 'https://athenor.munkyc.dev',
    art: { image: 'athenor.webp', alt: 'A dark blue twenty-sided die with cream numbers, flecked like a night sky' },
  },
  {
    name: 'Apture',
    tagline: 'Coursework help for students with ADHD',
    description: 'Helps them stay on top of their work where the Canvas learning system falls short.',
    source: 'https://github.com/munkycdev/apture',
    art: { image: 'apture.webp', alt: 'Apture’s logo, a camera shutter made of six green leaves' },
  },
];
