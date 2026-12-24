# Prettier and ESLint across the Nx workspace

## Context and Problem Statement

The Nx workspace needs shared formatting and linting that work with TypeScript 7.1.2, React 19, ESM, and Tailwind CSS v4.

## Considered Options

- No shared formatter or linter
- Biome
- Prettier and ESLint with flat config at the workspace root

## Decision Outcome

Prettier 3.10.3 and ESLint 9.39.5 are configured at the repository root. ESLint uses flat config, `typescript-eslint`, `eslint-plugin-react`, and `eslint-plugin-react-hooks`. Prettier uses `prettier-plugin-tailwindcss` and points at `apps/brandonherr/src/styles.css`. Root scripts `pnpm lint`, `pnpm format`, and `pnpm format:check` run the matching Nx targets. Typecheck continues to use TypeScript 7.1.2. ESLint loads the TypeScript 6 compiler API through the workspace `typescript` alias `npm:@typescript/typescript6@6.0.2`, because `typescript-eslint` still requires that classic API. ESLint 9 is used because `eslint-plugin-react` 7.37.5 does not support ESLint 10.

## Consequences

- `pnpm lint` and `pnpm format:check` cover the whole workspace, including docs and config files
- Generated `routeTree.gen.ts`, lockfiles, and build output are ignored
- React 19 JSX uses the automatic runtime, so the React import rule stays off
- Type-aware ESLint rules are not enabled; parsing uses the TypeScript 6 API while `tsc` remains 7.1.2
