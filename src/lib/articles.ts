import { getCollection } from 'astro:content';
import { posts } from '../data/site';

// Addresses that belong to other pages. An article can't take one.
const reserved = ['404', 'about', 'assets', 'blog', 'tools'];

/** Every article the site may show, newest first. Drafts are included only by `npm run dev`. */
export async function getArticles() {
  const all = await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.draft);
  for (const { id } of all) {
    if (reserved.includes(id)) throw new Error(`src/content/articles/${id}.md needs another file name: /${id}/ is already used.`);
  }
  // An undated draft is the newest thing there is.
  return all.sort((a, b) => (b.data.date?.getTime() ?? Infinity) - (a.data.date?.getTime() ?? Infinity) || a.id.localeCompare(b.id));
}

export interface ListItem { title: string; href: string; date?: Date | null; draft: boolean; description?: string }

/** Articles on this site together with the posts that still live on Bear Blog. */
export async function getWriting(): Promise<ListItem[]> {
  const here = (await getArticles()).map(({ id, data }) => ({ ...data, href: `/${id}/` }));
  const there = posts.map((p) => ({ title: p.title, href: p.href, date: new Date(p.date), draft: false }));
  return [...here, ...there].sort((a, b) => (b.date?.getTime() ?? Infinity) - (a.date?.getTime() ?? Infinity) || 0);
}

const day = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
export const formatDate = (date: Date) => day.format(date);
