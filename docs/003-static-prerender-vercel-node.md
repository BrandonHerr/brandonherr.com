# Static prerendering on Vercel with Node 26.15.1

## Context and Problem Statement

The site is a personal brochure and blog. It needs static HTML for `/`, `/posts`, and published posts, deployed on Vercel without a Node server runtime.

## Considered Options

- Server-render on each request
- Client-only SPA hosting
- TanStack Start prerendering to static files, served by Vercel on Node 26.x

## Decision Outcome

TanStack Start prerendering is enabled with link crawling. `pnpm build` writes static assets to `apps/brandonherr/dist/client`. Root `vercel.json` sets `framework` to `null`, builds with `pnpm nx build brandonherr`, publishes `apps/brandonherr/dist/client`, enables clean URLs, and caches `/assets/*` immutably. Local development pins Node 26.15.1 in `.nvmrc` and `.node-version`. Root `package.json` engines are `26.x` so Vercel uses its 26.x runtime.

## Consequences

- Production deploys are static files, including `/`, `/posts/`, and `/posts/user-first/`
- Clean URLs serve those pages without `.html` suffixes
- Builds must run on Node 26.x
- Draft posts stay out of the prerendered production output
