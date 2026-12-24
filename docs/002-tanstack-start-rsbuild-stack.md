# TanStack Start, Rsbuild, React 19, TypeScript 7.1.2, and Tailwind CSS v4

## Context and Problem Statement

The site was migrating off Gatsby 5 and needed a React stack that can prerender static pages, stay current with React 19, and remain ready for Module Federation 2.0.

## Considered Options

- Remain on Gatsby 5
- Next.js
- TanStack Start with Vite
- TanStack Start with Rsbuild, React 19, TypeScript 7.1.2, and Tailwind CSS v4

## Decision Outcome

`apps/brandonherr` uses TanStack Start (`@tanstack/react-start` 1.170.3) with Rsbuild (`@rsbuild/core` 2.3.10), React 19.3.1, and TypeScript 7.1.2. Styling uses Tailwind CSS v4 through `@rsbuild/plugin-tailwindcss`, without PostCSS or Autoprefixer. The router does not set a `basepath`, and Module Federation packages are not installed yet.

## Consequences

- File-based routes live under `apps/brandonherr/src/routes`
- Tailwind v4 is loaded from `@import "tailwindcss"` in `apps/brandonherr/src/styles.css`
- The Rsbuild and React 19 baseline can adopt Module Federation 2.0 later
- Typecheck runs `tsc --noEmit` with TypeScript 7.1.2 in `apps/brandonherr`
