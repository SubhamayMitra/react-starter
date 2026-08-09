# React Starter Monorepo

An npm workspaces monorepo containing two independently buildable/deployable packages:

| Workspace                                    | What it is                                                          |
| ---------------------------------------------- | ----------------------------------------------------------------------- |
| [`apps/react-starter`](apps/react-starter/README.md) | The React + TypeScript web app (routing, Redux, HTTP layer, tests, CI) |
| [`packages/nova-ui`](packages/nova-ui/README.md)     | **NovaUI** — the design-token-driven component library the app consumes |

See each package's own README for the details specific to it. This root README covers the
monorepo mechanics: how the two fit together, and the commands that operate across both.

## Prerequisites

- **Node.js >= 20**
- **npm** (ships with Node) — this monorepo uses npm's built-in [workspaces](https://docs.npmjs.com/cli/v10/using-npm/workspaces),
  not Yarn/pnpm workspaces.

## Getting started

```bash
npm install
```

One `npm install` at the repo root installs dependencies for **both** workspaces into a single,
shared `node_modules` (npm workspaces hoists and symlinks — `nova-ui` inside
`apps/react-starter`'s dependency tree is a symlink to `packages/nova-ui`, not a copy). It also
builds NovaUI once automatically (via the root `prepare` script), since the app imports NovaUI's
**built** `dist/` output, not its source.

```bash
cd apps/react-starter
cp .env.example .env   # adjust values as needed
cd ../..
npm start                # dev server at http://localhost:3000
```

## How the two packages relate

- `apps/react-starter` depends on `nova-ui` as a normal package dependency (`"nova-ui": "^0.1.0"`
  in its `package.json`) — npm workspaces resolves that to the local `packages/nova-ui` instead of
  fetching from a registry, since the name and version are present locally.
- The app imports NovaUI the same way any external consumer would: `import { Button } from
  "nova-ui"` and `import "nova-ui/styles.css"` — never by reaching into `packages/nova-ui/src`
  directly. That's what makes NovaUI genuinely independently deployable: nothing about how the app
  consumes it assumes they live in the same repo.
- **If you change a NovaUI component, rebuild it** before the app will see the change:
  ```bash
  npm run build -w nova-ui
  ```
  (`npm start` in the app does *not* watch NovaUI's source. For active work on both at once, run
  `npm run dev -w nova-ui` in one terminal to rebuild NovaUI on change, alongside `npm start` in
  another.)
- NovaUI itself has zero dependency on the app, Redux, or React Router — it ships presentational
  components only. Where the app needs a connected version (e.g. `Counter` wired to Redux state),
  that connection lives in the app (`apps/react-starter/src/features/Counter/ConnectedCounter.tsx`),
  not in NovaUI.

## Commands that span both workspaces

| Command                     | What it does                                                          |
| ----------------------------- | -------------------------------------------------------------------------- |
| `npm install`                  | Installs deps for both workspaces; builds NovaUI once (via `prepare`)      |
| `npm start`                    | Starts the app's dev server (`apps/react-starter`)                         |
| `npm run build`                | Builds every workspace that has a `build` script (NovaUI, then the app)    |
| `npm test`                     | Runs every workspace's test suite                                          |
| `npm run test:ci`              | CI-friendly test run (coverage, no watch) for every workspace              |
| `npm run typecheck`            | Type-checks every workspace                                                |
| `npm run lint` / `lint:fix`     | Lints both workspaces' `src/` and `.storybook/` from one shared ESLint config |
| `npm run storybook`            | Starts NovaUI's Storybook at `localhost:6006`                              |
| `npm run build-storybook`      | Builds NovaUI's static Storybook site                                      |

To target a single workspace, use npm's `-w`/`--workspace` flag, e.g. `npm run build -w nova-ui`
or `npm test -w react-starter`, or `cd` into that workspace and run its scripts directly.

## Shared vs. per-package tooling

- **Shared at the root** (one config for the whole repo): ESLint (`eslint.config.js`), Prettier
  (`.prettierrc`), EditorConfig, TypeScript compiler + base config (`tsconfig.base.json`, extended
  by each package's own `tsconfig.json`), Husky + lint-staged + commitlint.
- **Per-package**: everything about *how* a package is built/tested/bundled — Webpack + Babel +
  Jest for the app, tsup + Storybook + Jest for NovaUI — since those are genuinely different
  (an app bundle vs. a publishable library aren't built the same way), and keeping them separate is
  what lets either package's build tooling change without touching the other.

## Git hooks & commit messages

Configured once at the root, via Husky, and apply repo-wide:

- **pre-commit** (`.husky/pre-commit`): `lint-staged` (ESLint --fix + Prettier on staged files),
  then `npm run typecheck` (both workspaces).
- **commit-msg** (`.husky/commit-msg`): enforces [Conventional Commits](https://www.conventionalcommits.org/)
  via commitlint (`commitlint.config.js`).

```
<type>(<optional scope>): <description>

feat: add user profile page
fix(auth): handle expired refresh tokens
docs(nova-ui): document the Counter component
```

## Continuous integration

`.github/workflows/ci.yml` runs on every push to `main` and every pull request: install (which
builds NovaUI) → lint → typecheck → test → build → build NovaUI's Storybook. All steps run across
both workspaces and must pass.

## Troubleshooting

- **The app fails to resolve `nova-ui` or its types**: NovaUI hasn't been built yet. Run
  `npm run build -w nova-ui` (this normally happens automatically on `npm install` via the root
  `prepare` script).
- **A new npm dependency breaks `npm run typecheck` with a confusing generic-type error**: check
  for duplicate versions of a shared dependency with `npm ls <package>` from the root — a split
  install (e.g. two versions of `redux`) can produce misleading TypeScript errors far from the
  actual cause. The root `overrides` field pins exactly this for `redux`.
