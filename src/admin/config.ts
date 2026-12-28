import type { CmsConfig, EntryCollection, Field } from '@sveltia/cms';

// What the editor at /admin/ can change. The site's own rules for the same files are in src/content.config.ts.

const summary: Field = {
  name: 'summary',
  label: 'Summary for search engines',
  widget: 'text',
  hint: 'Shown in search results and link previews, not on the page.',
};

const entryFields: Field[] = [
  { name: 'title', label: 'Title', widget: 'string' },
  { name: 'description', label: 'Description', widget: 'text', required: false, hint: 'One sentence for lists and search results. Needed before it can go on the site.' },
  { name: 'date', label: 'Date', widget: 'datetime', type: 'date', format: 'YYYY-MM-DD', required: false, hint: 'Needed before it can go on the site.' },
  { name: 'draft', label: 'Keep off the site', widget: 'boolean', default: true, hint: 'While this is on, it stays off munkyc.dev, even after you press Publish. Drafts can still be read on GitHub, because the repository is public.' },
  { name: 'body', label: 'Text', widget: 'markdown', required: false },
];

const entries = (name: string, label: string, label_singular: string): EntryCollection => ({
  name,
  label,
  label_singular,
  folder: `src/content/${name}`,
  create: true,
  format: 'yaml-frontmatter',
  extension: 'md',
  slug: { template: '{{slug}}', editable: ['create'] },
  // Pictures go in a folder beside the text, where Astro can resize them.
  media_folder: 'images',
  public_folder: './images',
  summary: "{{title}}{{draft | ternary(' (off the site)', '')}}",
  sortable_fields: ['date', 'title'],
  fields: entryFields,
});

export const config: CmsConfig = {
  load_config_file: false,
  // Signing in takes a GitHub token only. The other way, OAuth, would go through Netlify.
  backend: { name: 'github', repo: 'munkycdev/portfolio', branch: 'main', auth_methods: ['token'], squash_merges: true },
  // Every save goes to a pull request, because main accepts nothing else. Publish merges it.
  publish_mode: 'preview',
  site_url: 'https://munkyc.dev',
  app_title: 'munkyc.dev editor',
  logo: { src: '/favicon.png' },
  media_folder: '/src/assets',
  public_folder: '/src/assets',
  media_libraries: { stock_assets: false, image_creation: false },
  slug: { encoding: 'ascii', clean_accents: true },
  output: { omit_empty_optional_fields: true },
  collections: [entries('articles', 'Articles', 'Article'), entries('tools', 'Tools', 'Tool')],
  singletons: [
    {
      name: 'home',
      label: 'Home page',
      file: 'src/content/pages/home.md',
      fields: [
        { name: 'greeting', label: 'Greeting', widget: 'string', hint: 'First line of the big heading.' },
        { name: 'headline', label: 'Headline', widget: 'string', hint: 'Second line of the big heading.' },
        { name: 'intro', label: 'Introduction', widget: 'text' },
        { name: 'aboutHeading', label: 'About heading', widget: 'string', hint: 'Heading of the dark section at the bottom.' },
        { name: 'body', label: 'About text', widget: 'markdown' },
        summary,
      ],
    },
    {
      name: 'about',
      label: 'About page',
      file: 'src/content/pages/about.md',
      fields: [
        { name: 'heading', label: 'Heading', widget: 'string' },
        { name: 'intro', label: 'Introduction', widget: 'text' },
        { name: 'body', label: 'Text', widget: 'markdown' },
        summary,
      ],
    },
    {
      name: 'projects',
      label: 'Projects',
      file: 'src/content/pages/projects.yml',
      fields: [
        {
          name: 'projects',
          label: 'Projects',
          label_singular: 'Project',
          widget: 'list',
          hint: 'Shown on the home page in this order. Drag to rearrange.',
          min: 1,
          collapsed: true,
          summary: '{{name}}',
          fields: [
            { name: 'name', label: 'Name', widget: 'string' },
            { name: 'tagline', label: 'Tagline', widget: 'string' },
            { name: 'description', label: 'Description', widget: 'text' },
            { name: 'app', label: 'App link', widget: 'string', type: 'url', required: false, pattern: ['^https://', 'Start the link with https://'], hint: 'Leave empty until visitors can open it.' },
            { name: 'source', label: 'Source link', widget: 'string', type: 'url', required: false, pattern: ['^https://', 'Start the link with https://'], hint: 'Leave empty while the repository is private.' },
            { name: 'picture', label: 'Picture', widget: 'image', choose_url: false, accept: 'image/jpeg,image/png,image/webp,image/avif', hint: 'About 16 by 10, at least 1200 pixels wide.' },
            { name: 'pictureAlt', label: 'Picture description', widget: 'string', hint: 'What the picture shows, for people who can’t see it.' },
          ],
        },
      ],
    },
  ],
};
