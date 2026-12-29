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
| `src/data/site.ts` | Business details, navigation, main call to action, form and booking settings, draft switch |
| `src/data/content.ts` | Marketing copy: services, process, industries, FAQ |
| `src/data/trust.ts` | Trust and policy pages: titles, dates, and the list of what is not published yet |
| `src/pages/` | One file per page |
| `src/layouts/`, `src/components/` | Shared page structure |
| `src/styles/tokens.css` | Design tokens: brand colours, colour roles, typefaces, weights, type scale |
| `src/styles/global.css` | Shared styles built from the tokens: type styles, buttons, links, forms |
| `public/` | Files copied as they are: icons, `robots.txt`, `_headers` |

## Design system

Change colours and type in `src/styles/tokens.css` only. Tailwind's default palette is removed, so classes such as `bg-blue-500` do not exist.

- **Colours:** components use role names (`bg-surface`, `text-heading`, `text-supporting`, `border-line`, `bg-action`), not brand names. Add `class="inverse"` to a section to make it dark; the roles inside it adjust.
- **Coral:** only for calls to action and active states. Put jet text on it, never white, and do not use it for text on white. Both fail contrast.
- **Type:** Space Grotesk for headings and navigation, Inter for everything else. Use `type-hero`, `type-page`, `type-section`, `type-subsection`, `type-lead`, `type-caption` and `type-nav`.
- **Glass:** use `glass` or `glass-dark` only for things that float over artwork, such as menus, controls and tile panels. Keep ordinary text on solid backgrounds.
- **3D bottle:** `src/scripts/bottle.ts` draws it with Three.js over the hero ads. It loads after the page, only on desktop-size screens with a mouse. Phones, data saver, reduced motion and computers without graphics acceleration keep the drawn bottle. Shape, materials and the light for each version are at the top of that file.
- **Motion:** `VariationStage` and `Loupe` use JavaScript springs that can be redirected mid-movement. Everything else is CSS in `src/styles/motion.css`: add `data-plays` to an element and its animation runs once when it scrolls into view. Every animation ends on the static design and is off for reduced motion.

The favicon, touch icon, share image and `theme-color` tag cannot read the tokens. Update them by hand if the palette changes.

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

## Unpublished pages

Astro skips pages whose file name starts with `_`. `_work.astro` and `_terms.astro` in `src/pages/` still contain placeholders. To publish one, replace its placeholders, remove the `_`, and link it in `src/data/site.ts`.

## Price list

The prices are in `prices` in `src/data/content.ts`, in US dollars. `recurringTerms` sets the commitment, monthly assets and monthly spend needed for the lowest prices. Both appear on `/pricing/` and in `/llms.txt`.

## Contact page

The contact page shows the `email` from `src/data/site.ts`. If `email`, `bookingUrl` and `inquiryEndpoint` are all empty, the booking buttons and contact links are hidden.

To use the inquiry form instead, set `inquiryEndpoint` once something can receive the messages. A Cloudflare Pages Function with an email provider is one option. Before launch, add spam protection, such as Cloudflare Turnstile, and update the privacy notice and cookie page.

The email is also in `public/.well-known/security.txt`. That file expires on 1 December 2027: before then, check that the mailbox is still monitored and set a new date less than a year ahead.

## Videos

Put files in `public/videos/` and pass `src` and `poster` to `<VideoSlot>`. Cloudflare Pages limits each file to 25 MiB, so compress previews or host longer videos elsewhere. Another host must be added to `media-src` in `public/_headers`.

## Trust pages

- **Dates:** change `updated` in `src/data/trust.ts` only after rereading the whole page against how things work today. For the accessibility page, repeat the tests first.
- **Not published yet:** when you publish something on the `notPublished` list, remove it from the list in the same change.
- **Licenses:** versions, copyright notices and texts are read from `node_modules` on every build. If you add a package that sends code or files to the browser, add it to `included` in `src/data/licenses.ts`.
- **Cookies:** the page says there are no cookies or trackers. Keep Cloudflare Web Analytics off, and update the page and the privacy notice before adding any tracker or embed.
- **AI tools:** `/llms.txt` is generated from the same data as the pages.

## Claims

Publish performance figures, client names and testimonials only when they can be backed up with project data.
