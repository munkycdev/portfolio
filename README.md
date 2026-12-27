# munkyc.dev

My home page: a little about me, the things I'm building, and some writing. Built with [Astro](https://astro.build) as a plain static site.

## Run it locally

Needs Node 22.23.4 or later. In PowerShell:

```powershell
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # writes the finished site to .\dist
```

## Writing an article

```powershell
npm run new "My article title"
```

That creates `src/content/articles/my-article-title.md`. The file name becomes the address, here `/my-article-title/`. Put images beside it and link to them as `![What it shows](./picture.jpg)`.

- **Draft:** a new article starts with `draft: true`. Commit and push it as often as you like. `npm run dev` shows it with a Draft label, and the built site leaves it out of every page, list, feed and sitemap. This repo is public, though, so drafts can be read on GitHub.
- **Publish:** fill in `description` and `date` (such as `2027-01-15`), set `draft: false`, then commit and push. The build stops with an explanation if either one is missing.
- **Unpublish:** set `draft: true` again.

## Where things are

- `src/content/articles/`: articles, published and draft
- `src/data/site.ts`: projects and tools, plus links to posts still on Bear Blog
- `src/pages/index.astro`: the home page itself
- `src/styles/global.css`: colours, type and layout
- `src/assets/`: photos, screenshots and logo

## Photo credits

Both photos are from Wikimedia Commons.

- `hero-road.jpg`: "Zigzagging mountain road (Unsplash)" by Blair Fraser, CC0
- `hero-forest.jpg`: Steve Redman, National Park Service, public domain
