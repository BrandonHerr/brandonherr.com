# brandonherr.com

Personal site for [Brandon Herr](https://brandonherr.com). This repository is an Nx + pnpm monorepo. The site lives in `apps/brandonherr` and is built with TanStack Start, Rsbuild, React 19, and Tailwind CSS. Pages are prerendered to static HTML and deployed from `apps/brandonherr/dist/client`.

## Layout

```
apps/brandonherr/     Personal site
docs/                 Architecture decision records
nx.json               Nx task runner config
pnpm-workspace.yaml   pnpm workspace (`apps/*`)
```

## Stack

- [Nx](https://nx.dev) 24.2.1
- [TanStack Start](https://tanstack.com/start) (`@tanstack/react-start`) with file-based routes
- [Rsbuild](https://rsbuild.dev) as the bundler
- React 19
- MDX posts in `apps/brandonherr/content/posts/*.mdx` via `@rsbuild/plugin-mdx`, `remark-frontmatter`, and `remark-mdx-frontmatter`
- Tailwind CSS 4 via `@rsbuild/plugin-tailwindcss`
- TypeScript 7.1.2
- pnpm
- Prettier and ESLint
- Google Tag Manager (`GTM-KN4NKTPH`)

The app stays on Rsbuild and React 19 so it can adopt Module Federation 2.0 later. Federation packages are intentionally not installed yet, and the router does not set a `basepath`.

Architecture decisions are recorded in [`docs/`](./docs/README.md).

## Requirements

- Node.js 26.15.1 (`26.x` on Vercel). Use `.nvmrc` or `.node-version` to select it locally.
- pnpm 12.30.1, via Corepack (`corepack enable`) or a matching pnpm install

## Develop

```shell
pnpm install
pnpm dev
```

The dev server runs at [http://localhost:3000](http://localhost:3000).

## Build

```shell
pnpm build
pnpm typecheck
pnpm lint
pnpm format:check
```

These root scripts delegate to Nx (`pnpm nx build brandonherr`, `pnpm nx typecheck brandonherr`, `pnpm nx lint brandonherr`, and `pnpm nx format-check brandonherr`). `pnpm build` prerenders `/`, `/posts`, and every published post into `apps/brandonherr/dist/client`. Preview the static output with `pnpm preview`. Format the workspace with `pnpm format`.

Do not run `tsr generate` by hand. The Rsbuild plugin writes `apps/brandonherr/src/routeTree.gen.ts` during `dev` and `build`. Use `pnpm generate-routes` if you need to regenerate routes.

## Writing posts

Add an `.mdx` file under `apps/brandonherr/content/posts/`. Frontmatter:

| Field      | Type         | Required                      |
| ---------- | ------------ | ----------------------------- |
| `title`    | string       | yes                           |
| `slug`     | string       | no (defaults to the filename) |
| `date`     | `YYYY-MM-DD` | yes                           |
| `updated`  | `YYYY-MM-DD` | no                            |
| `summary`  | string       | yes                           |
| `tags`     | string[]     | yes                           |
| `draft`    | boolean      | yes                           |
| `featured` | boolean      | no                            |

Posts with `draft: true` are omitted from production listings, routes, and prerendered HTML. `/posts` links to every published post so the prerender crawler can emit each `/posts/<slug>` page.

## Deploy

Vercel serves the static files in `apps/brandonherr/dist/client`. `vercel.json` installs with `pnpm install`, builds with `pnpm nx build brandonherr`, sets the framework preset to Other, enables clean URLs, and caches `/assets/*` immutably.

In the Vercel project settings, use Node.js 26.x and Framework Preset **Other**.

## Site metadata

- URL: `https://brandonherr.com`
- Title: Brandon Herr
