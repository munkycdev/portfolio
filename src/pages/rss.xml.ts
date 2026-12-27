import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArticles } from '../lib/articles';

export async function GET({ site }: APIContext) {
  // Drafts stay out of the feed even in local preview.
  const articles = (await getArticles()).filter((a) => !a.data.draft);
  return rss({
    title: 'MunkyC',
    description: 'Dave’s articles about leading engineering teams.',
    site: site!,
    items: articles.map(({ id, data }) => ({ title: data.title, description: data.description, pubDate: data.date ?? undefined, link: `/${id}/` })),
  });
}
