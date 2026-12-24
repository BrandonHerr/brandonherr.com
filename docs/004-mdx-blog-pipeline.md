# MDX blog pipeline with frontmatter and draft filtering

## Context and Problem Statement

The site needs a small blog whose posts are authored as files, expose typed frontmatter, and generate static `/posts/$slug` pages.

## Considered Options

- Keep posts in a CMS
- Compile Markdown with a separate content pipeline
- Load MDX through `@rsbuild/plugin-mdx`, `remark-frontmatter`, `remark-mdx-frontmatter`, and `import.meta.glob`

## Decision Outcome

Posts live in `apps/brandonherr/content/posts/*.{md,mdx}`. Rsbuild compiles them with `@rsbuild/plugin-mdx`, `remark-frontmatter`, and `remark-mdx-frontmatter`. `apps/brandonherr/src/lib/posts.ts` loads every post with `import.meta.glob(..., { eager: true })`, normalizes frontmatter, and filters `draft: true` posts out of production listings, routes, and prerendered HTML. The inaugural post is `user-first.mdx` at `/posts/user-first`.

## Consequences

- Adding a published `.mdx` file is enough for it to appear on `/posts` and be crawled during prerender
- Drafts remain visible in development and omitted from production
- Unknown slugs return the not-found page
- Frontmatter fields are `title`, `slug`, `date`, `updated`, `summary`, `tags`, `draft`, and `featured`
