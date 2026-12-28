import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The editor at /admin/ writes these files too: when a field changes here, change src/admin/config.ts.

// A field left empty counts as missing.
const optional = <T extends z.ZodType>(type: T) => z.preprocess((v) => (v === '' || v === null ? undefined : v), type.optional());
const text = z.string().trim().min(1);

const schema = z
  .object({
    title: text,
    description: optional(z.string()),
    date: optional(z.coerce.date()),
    // Everything is a draft until it says otherwise, so forgetting the flag can't publish it.
    draft: z.boolean().default(true),
  })
  .refine((a) => a.draft || (a.date && a.description), {
    message: 'Anything published needs a date and a description.',
  });

const project = z.object({
  name: text,
  tagline: text,
  description: text,
  /** Where the app itself lives. Leave it out until visitors can open it. */
  app: optional(z.url({ protocol: /^https$/ })),
  /** The code. Leave it out while the repository is private. */
  source: optional(z.url({ protocol: /^https$/ })),
  /** A picture in /src/assets, about 16 by 10. */
  picture: text,
  pictureAlt: text,
});
export type Project = z.infer<typeof project>;

const page = (pattern: string) => glob({ base: './src/content/pages', pattern });

export const collections = {
  articles: defineCollection({ loader: glob({ base: './src/content/articles', pattern: '*.md' }), schema }),
  tools: defineCollection({ loader: glob({ base: './src/content/tools', pattern: '*.md' }), schema }),
  home: defineCollection({
    loader: page('home.md'),
    schema: z.object({ greeting: text, headline: text, intro: text, aboutHeading: text, summary: text }),
  }),
  about: defineCollection({ loader: page('about.md'), schema: z.object({ heading: text, intro: text, summary: text }) }),
  projects: defineCollection({ loader: page('projects.yml'), schema: z.object({ projects: z.array(project).min(1) }) }),
};
