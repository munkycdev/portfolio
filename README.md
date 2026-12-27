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

- **Draft:** a new article starts with `draft: true`. `npm run dev` shows it with a Draft label, and the built site leaves it out of every page, list, feed and sitemap. This repo is public, though, so drafts can be read on GitHub.
- **Publish:** fill in `description` and `date` (such as `2027-01-15`) and set `draft: false`. The build stops with an explanation if either one is missing.
- **Unpublish:** set `draft: true` again.

## Saving your work

`main` only changes through a pull request, so start on a branch:

```powershell
git switch main
git pull
git switch -c my-article-title
```

Then save as often as you like:

```powershell
git add .
git commit -m "Draft: My article title"
git push -u origin HEAD
```

A draft can stay on its branch, or you can merge it to `main`, where it still won't show on the site.

## How it goes live

1. Open a pull request from your branch. GitHub offers a button for this after you push.
2. Wait for the **Site builds** check to pass.
3. Merge it. That publishes the site to GitHub Pages (`.github/workflows/deploy.yml`), and nothing else does.

## Where things are

- `src/content/articles/`: articles, published and draft
- `src/content/tools/`: tools for engineering leaders, which work the same way
- `src/data/site.ts`: the projects on the home page
- `src/pages/index.astro`: the home page itself
- `src/styles/global.css`: colours, type and layout
- `src/assets/`: photos, screenshots and logo

## Photo credits

Both photos are from Wikimedia Commons.

- `hero-road.jpg`: "Zigzagging mountain road (Unsplash)" by Blair Fraser, CC0
- `hero-forest.jpg`: Steve Redman, National Park Service, public domain
