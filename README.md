# brandonherr.com

Personal site for [Brandon Herr](https://brandonherr.com). Built with TanStack Start, Rsbuild, React 19, and Tailwind CSS. Pages are prerendered to static HTML and deployed from `dist/client`.

## Stack

- [TanStack Start](https://tanstack.com/start) (`@tanstack/react-start`) with file-based routes
- [Rsbuild](https://rsbuild.dev) as the bundler
- React 19
- MDX posts in `content/posts/*.mdx` via `@rsbuild/plugin-mdx`, `remark-frontmatter`, and `remark-mdx-frontmatter`
- Tailwind CSS 3
- Google Tag Manager (`GTM-KN4NKTPH`)

The app stays on Rsbuild and React 19 so it can adopt Module Federation 2.0 later. Federation packages are intentionally not installed yet, and the router does not set a `basepath`.

## Requirements

- Node.js 26.15.1 (`26.x` on Vercel). Use `.nvmrc` or `.node-version` to select it locally.

## Develop

```shell
npm install
npm run dev
```

The dev server runs at [http://localhost:3000](http://localhost:3000).

## Build

```shell
npm run build
npm run typecheck
```

`npm run build` prerenders `/`, `/posts`, and every published post into `dist/client`. Preview the static output with `npm run preview`.

Do not run `tsr generate` by hand. The Rsbuild plugin writes `src/routeTree.gen.ts` during `dev` and `build`. Use `npm run generate-routes` if you need to regenerate routes.

## Writing posts

Add an `.mdx` file under `content/posts/`. Frontmatter:

| Field | Type | Required |
| --- | --- | --- |
| `title` | string | yes |
| `slug` | string | no (defaults to the filename) |
| `date` | `YYYY-MM-DD` | yes |
| `updated` | `YYYY-MM-DD` | no |
| `summary` | string | yes |
| `tags` | string[] | yes |
| `draft` | boolean | yes |
| `featured` | boolean | no |

Posts with `draft: true` are omitted from production listings, routes, and prerendered HTML. `/posts` links to every published post so the prerender crawler can emit each `/posts/<slug>` page.

## Deploy

Vercel serves the static files in `dist/client`. `vercel.json` sets the framework preset to Other, enables clean URLs, and caches `/assets/*` immutably.

In the Vercel project settings, use Node.js 26.x and Framework Preset **Other**.

## Site metadata

- URL: `https://brandonherr.com`
- Title: Brandon Herr
