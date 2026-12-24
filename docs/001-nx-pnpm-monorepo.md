# Nx 24.x and pnpm workspace with an apps layout

## Context and Problem Statement

The personal site needed a repository layout that can grow beyond a single package, with a consistent task runner, lockfile, and install story for local development and Vercel.

## Considered Options

- Keep a single-package repository at the root
- npm or Yarn workspaces without Nx
- Nx 24.x with a pnpm workspace and applications under `apps/`

## Decision Outcome

The repository is an Nx 24.2.1 workspace managed by pnpm 12.30.1. `pnpm-workspace.yaml` includes `apps/*`. The site lives in `apps/brandonherr`. Root scripts such as `pnpm build` and `pnpm typecheck` delegate to Nx targets on the `brandonherr` project.

## Consequences

- Application code, Rsbuild config, and site content are isolated under `apps/brandonherr`
- Vercel installs from the monorepo root with `pnpm install` and builds with `pnpm nx build brandonherr`
- Additional apps or packages can be added under the same workspace later
- Nx caches `build`, `typecheck`, `lint`, and `format-check` outputs
