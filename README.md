# my-website

Website for [themaros.com](https://themaros.com). A static site built with Astro, TypeScript and Tailwind CSS, hosted on Cloudflare Pages.

## Local development

Requires the Node version in `.nvmrc`.

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start a live-updating site at `http://localhost:4321` |
| `npm run check` | Check types |
| `npm run build` | Check types, then build the production site into `dist/` |
| `npm run preview` | Serve the built site locally (without the `_headers` rules) |

## Where things are

| Path | Contents |
| --- | --- |
| `src/data/site.ts` | Business name, navigation, services, contact details, draft switch |
| `src/pages/` | One file per page |
| `src/layouts/`, `src/components/` | Shared page structure |
| `src/styles/global.css` | Colours, type sizes and shared styles |
| `public/` | Files copied as they are: icons, `robots.txt`, `_headers` |

## Placeholder content

Text in `[square brackets]` is a placeholder. Find what is left with:

```sh
git grep -nE "\[[A-Z][^]]+\]|\[what" -- src
```

While `isDraft` is `true` in `src/data/site.ts`, every page shows a draft notice and asks search engines not to index it. Set it to `false` when the content is ready.

## Deployment

Cloudflare Pages builds from GitHub. The Pages project must use these settings **before** this code is merged to `main`:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Build output directory | `dist` |

Only `dist/` should be published. If the output directory is left as the repository root, the site will not load and source files, including this one, will be public.

## Contact form

There is no form yet, because a static site needs a service to receive messages. A Cloudflare Pages Function with an email provider is one option.
