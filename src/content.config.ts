import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '*.md' }),
  schema:
    z
      .object({
        title: z.string(),
        description: z.string().optional(),
        date: z.coerce.date().nullish(), // an empty `date:` is null, which coerce alone would read as 1970
        // An article is a draft until it says otherwise, so forgetting the flag can't publish it.
        draft: z.boolean().default(true),
      })
      .refine((a) => a.draft || (a.date && a.description), {
        message: 'A published article needs a date and a description.',
      }),
});

export const collections = { articles };
