# munkyc.dev

My home page: a little about me, the things I'm building, and some writing. Built with [Astro](https://astro.build) as a plain static site.

## Run it locally

Needs Node 22.23.4 or later. In PowerShell:

```powershell
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # writes the finished site to .\dist
```

## Editing in the browser

The editor is at [munkyc.dev/admin](https://munkyc.dev/admin/). It's [Sveltia CMS](https://sveltiacms.app), and it can change articles, tools, the About page, the home page's words and the projects.

**Sign in** with a GitHub token. The editor links to the page that makes one. On that page:

1. Under **Repository access**, choose **Only select repositories**, then `portfolio`.
2. Keep the two permissions already filled in, **Contents** and **Pull requests**, both read and write. Add no others.
3. Give it an expiry date.

The token is kept unencrypted in the browser, so don't sign in on a shared computer. If it might have leaked, [delete it on GitHub](https://github.com/settings/personal-access-tokens).

**Change something:** Save opens a pull request, or adds to the one already open for that page. Publish merges it once **Site builds** passes, so keep the tab open until it says it's done. That needs **Allow auto-merge**, under Settings > General > Pull Requests on GitHub. Without it, wait for the check to pass before you press Publish.

An article with **Keep off the site** turned on stays off the site even after you publish it.

**Update the editor** now and then, for its fixes. The version is pinned, so nothing changes until you do:

```powershell
npm install --save-exact @sveltia/cms@latest
npm run build
```

## Writing an article as a file

```powershell
npm run new "My article title"
```

That creates `src/content/articles/my-article-title.md`. The file name becomes the address, here `/my-article-title/`. Put images beside it and link to them as `![What it shows](./picture.jpg)`.

- **Draft:** a new article starts with `draft: true`. `npm run dev` shows it with a Draft label, and the built site leaves it out of every page, list, feed and sitemap. This repo is public, though, so drafts can be read on GitHub.
- **Publish:** fill in `description` and `date` (such as `2027-01-15`) and set `draft: false`. The build stops with an explanation if either one is missing.
- **Unpublish:** set `draft: true` again.

## Saving your work from a computer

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
- `src/content/pages/`: the words on the home and About pages, and the projects
- `src/content.config.ts`: what each of those files must contain
- `src/admin/config.ts`: what the editor can change
- `src/pages/admin.astro`: the editor's page, and the limits on what it can load
- `src/pages/index.astro`: the home page's layout
- `src/styles/global.css`: colours, type and layout
- `src/assets/`: photos, screenshots and logo

## Photo credits

The two `hero-` photos are from Wikimedia Commons.

- `hero-road.jpg`: "Zigzagging mountain road (Unsplash)" by Blair Fraser, CC0
- `hero-forest.jpg`: Steve Redman, National Park Service, public domain
- `folium-window.webp`: Folium's own window. The photos in it are from the National Park Service, public domain
