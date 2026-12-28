import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Entry = CollectionEntry<'articles'> | CollectionEntry<'tools'>;

// Addresses that belong to other pages. An article or tool can't take one.
const reserved = ['404', 'about', 'admin', 'assets', 'blog', 'tools'];

// Drafts are included only by `npm run dev`.
const visible = ({ data }: Entry) => import.meta.env.DEV || !data.draft;

/** Articles the site may show, newest first. An undated draft counts as newest. */
export async function getArticles() {
  const time = (e: Entry) => e.data.date?.getTime() ?? Number.MAX_SAFE_INTEGER;
  return (await getCollection('articles', visible)).sort((a, b) => time(b) - time(a) || a.id.localeCompare(b.id));
}

/** Tools the site may show, by title. */
export async function getTools() {
  return (await getCollection('tools', visible)).sort((a, b) => a.data.title.localeCompare(b.data.title));
}

/** The words of a page that has a file of its own in src/content/pages. */
export async function getPage<C extends 'home' | 'about' | 'projects'>(name: C) {
  const page = await getEntry(name, name);
  if (!page) throw new Error(`src/content/pages has no ${name} file.`);
  return page;
}

/** Everything that gets a page of its own at /file-name/. */
export async function getEntries(): Promise<Entry[]> {
  const all = [...(await getArticles()), ...(await getTools())];
  const used = new Set(reserved);
  for (const { id, filePath } of all) {
    if (used.has(id)) throw new Error(`${filePath} needs another file name: /${id}/ is already used.`);
    used.add(id);
  }
  return all;
}

const day = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
export const formatDate = (date: Date) => day.format(date);
