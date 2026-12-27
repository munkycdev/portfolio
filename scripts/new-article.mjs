// npm run new "My title" creates src/content/articles/my-title.md as a draft.
import { writeFile } from 'node:fs/promises';

const title = process.argv.slice(2).join(' ').trim();
const slug = title.normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!slug) {
  console.error('Give the article a title: npm run new "My title"');
  process.exit(1);
}

const file = `src/content/articles/${slug}.md`;
const text = `---
title: ${JSON.stringify(title)}
description: ""
date:
draft: true
---

Start writing here.
`;
try {
  await writeFile(file, text, { flag: 'wx' }); // never overwrites an article
} catch (e) {
  if (e.code !== 'EEXIST') throw e;
  console.error(`${file} already exists.`);
  process.exit(1);
}
console.log(`Created ${file}\nPreview it at http://localhost:4321/${slug}/ while npm run dev is running.`);
