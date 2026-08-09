# React Starter

A batteries-included starter template for React + TypeScript applications. Clone it, rename it,
and start building — routing, state management, an HTTP layer, testing, and code-quality tooling
are already wired together and working.

## Table of contents

- [What's included](#whats-included)
- [Prerequisites](#prerequisites)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Environment variables](#environment-variables)
- [Routing](#routing)
- [State management (Redux Toolkit)](#state-management-redux-toolkit)
- [HTTP service layer (Axios)](#http-service-layer-axios)
- [Styling](#styling)
- [Testing](#testing)
- [Linting & formatting](#linting--formatting)
- [Git hooks & commit messages](#git-hooks--commit-messages)
- [Continuous integration](#continuous-integration)
- [Building for production](#building-for-production)
- [Troubleshooting](#troubleshooting)

## What's included

- **React 19** + **TypeScript**, bundled with **Webpack** (separate dev/prod configs)
- **React Router** (data router) with a shared `RootLayout`, a 404 page, and route-level error
  boundaries
- **Redux Toolkit** for state, with a custom middleware that centrally logs failed async actions
- **Axios**-based HTTP service layer with request/response interceptors (auth token attachment,
  401 handling, error normalization)
- **Jest + React Testing Library**, with **MSW** for mocking HTTP calls and 80% coverage
  thresholds enforced
- **ESLint + Prettier**, including `eslint-plugin-jsx-a11y` for accessibility linting
- **Husky + lint-staged + commitlint**: lint/typecheck run automatically before each commit, and
  commit messages must follow Conventional Commits
- **SCSS + CSS Modules** support
- **`.env` support** via `dotenv-webpack`, with typed `process.env` access
- A **GitHub Actions** workflow that lints, type-checks, tests, and builds on every push/PR

## Prerequisites

- **Node.js >= 20** (see `engines` in `package.json`)
- **npm** (ships with Node)

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Create your local environment file
cp .env.example .env
# edit .env and set API_BASE_URL (and any other variables you add) to your own values

# 3. Start the dev server
npm start
```

The dev server runs at **http://localhost:3000** and opens automatically, with hot reloading via
`webpack-dev-server`.

To confirm everything is working end to end:

```bash
npm run typecheck   # no TypeScript errors
npm run lint         # no ESLint errors
npm test             # full test suite, with coverage
npm run build        # production bundle in dist/
```

## Available scripts

| Script                   | What it does                                                      |
| ------------------------- | ------------------------------------------------------------------- |
| `npm start`                | Starts the Webpack dev server at `localhost:3000` with hot reload  |
| `npm run build`            | Builds an optimized production bundle into `dist/`                 |
| `npm test`                 | Runs the full test suite once, with coverage                       |
| `npm run test:watch`       | Runs tests in watch mode (re-runs on file changes)                 |
| `npm run test:coverage`    | Runs tests and prints a coverage report                            |
| `npm run test:ci`          | CI-friendly test run (`--ci`, coverage, no watch)                   |
| `npm run test:changed`     | Runs only tests related to files changed since the last commit     |
| `npm run lint`             | Lints everything under `src/`                                      |
| `npm run lint:fix`         | Lints `src/` and auto-fixes what it can                            |
| `npm run typecheck`        | Runs `tsc --noEmit` to check types without building                |

## Project structure

```
src/
  App.tsx                  Root component; renders the router
  index.tsx                 Entry point: StrictMode, Redux Provider, global styles
  routes/
    routes.tsx               Route tree definition (paths, layouts, pages, error boundaries)
    router.tsx                The createBrowserRouter() instance built from routes.tsx
  layouts/
    RootLayout.tsx            Shared page shell: header/nav + <Outlet /> for child routes
  pages/
    Home/                      Landing page
    NotFound/                  Rendered for unmatched routes (404)
    RouteError/                Rendered by React Router's errorElement on render/loader errors
  components/
    Button/, Counter/          Reusable UI components
  features/
    Counter/counterSlice.ts     Redux Toolkit slice, organized by feature
  store/
    index.ts                    configureStore() setup
    middleware/                  Custom Redux middleware (error logging)
  services/
    http/httpClient.ts           Shared Axios instance with interceptors
  test/
    setupTests.ts                 Jest setup: jest-dom, MSW server lifecycle
    polyfills.*.ts                 Node polyfills needed for React Router/MSW under jsdom
    __mocks__/handlers.ts          MSW request handlers used in tests
    __mocks__/server.ts            MSW node server built from the handlers
  styles/, style.css              Global styles
  global.d.ts                     Ambient module/type declarations (CSS modules, env vars)
```

Add new features by creating a folder under `features/` (Redux slice), `pages/` (route) and, if
it needs a route, adding an entry to `src/routes/routes.tsx`.

## Environment variables

1. Copy `.env.example` to `.env`.
2. Set values for the variables you need.

Variables are injected at build time by `dotenv-webpack` (see `webpack.dev.js` /
`webpack.prod.js`) and accessed in code via `process.env.VARIABLE_NAME`. `.env` is git-ignored;
`.env.example` documents what's required and is committed.

| Variable        | Used by                          | Description                             |
| ----------------- | ----------------------------------- | ------------------------------------------ |
| `API_BASE_URL`     | `src/services/http/httpClient.ts`   | Base URL the Axios client sends requests to |

To add a new variable:

1. Add it to `.env.example` (and your local `.env`).
2. Add it to the `NodeJS.ProcessEnv` interface in `src/global.d.ts` so it's typed.
3. Read it via `process.env.YOUR_VARIABLE`.

## Routing

Routing uses React Router's data router API.

- `src/routes/routes.tsx` — declares the route tree: a root path rendering `RootLayout`, with
  `Home` as the index route and a catch-all `*` route rendering `NotFound`. `errorElement` is set
  to `RouteError`, which catches render/loader errors for any route in the tree.
- `src/routes/router.tsx` — turns that route tree into a `createBrowserRouter()` instance.
- `src/layouts/RootLayout.tsx` — the persistent shell (header/nav) rendered around every page via
  `<Outlet />`.

To add a page: create a component under `src/pages/<Name>/`, then add it to the `children` array
in `src/routes/routes.tsx`.

## State management (Redux Toolkit)

- `src/store/index.ts` combines reducers with `configureStore` and appends
  `errorLoggerMiddleware`.
- `src/store/middleware/errorLoggerMiddleware.ts` logs any `createAsyncThunk` action that ends up
  rejected — a ready-made hook for wiring in toast notifications or error reporting later.
- `redux-thunk` (included by `getDefaultMiddleware()`) is the default async middleware, used by
  `createAsyncThunk`. Swapping to `redux-saga` is possible later but requires replacing the thunk
  middleware and rewriting async flows around sagas — not done here.
- Add new state by creating a slice under `src/features/<Feature>/`, exporting its reducer, and
  registering it in `store/index.ts`'s `reducer` map.

## HTTP service layer (Axios)

`src/services/http/httpClient.ts` exports a pre-configured Axios instance:

- **Request interceptor**: attaches `Authorization: Bearer <token>` from `localStorage`
  (key: `authToken`) when present.
- **Response interceptor**: normalizes errors to a consistent `{ message, status, data }` shape
  and clears the stored token on `401` responses.

Use it directly, or build feature-specific service modules on top of it, e.g.:

```ts
// src/services/user/user.service.ts
import { httpClient } from "@/services/http/httpClient";

export const getUser = (id: string) =>
  httpClient.get(`/users/${id}`).then((res) => res.data);
```

## Styling

- Global styles: `src/style.css` and `src/styles/global.scss`, both imported once in
  `src/index.tsx`.
- Component styles: SCSS Modules (`*.module.scss`), imported per component.

## Testing

- Tests live next to the code they cover (`Component.test.tsx`, `slice.test.ts`, etc.) and run
  with Jest + React Testing Library.
- **MSW** intercepts HTTP calls in tests; add/adjust handlers in
  `src/test/__mocks__/handlers.ts`. The server lifecycle (`listen`/`resetHandlers`/`close`) is
  wired up in `src/test/setupTests.ts`.
- Coverage thresholds (80% statements/branches/functions/lines) are enforced in `jest.config.js`
  — a run fails if coverage drops below that.
- `src/test/polyfills.*.ts` provide Node-side polyfills (`TextEncoder`, the Fetch API, etc.)
  that React Router and MSW need under Jest's jsdom environment. `npm test` runs with
  `--forceExit` since these polyfills (via `undici`) can leave an idle handle open after tests
  finish — this is expected and safe.

Run a single file: `npx jest path/to/File.test.tsx`.

## Linting & formatting

- ESLint config: `eslint.config.js` (flat config), covering TypeScript, React, React Hooks,
  accessibility (`jsx-a11y`), import order, and Prettier integration.
- Prettier config: `.prettierrc` / `.prettierignore`. ESLint defers all formatting decisions to
  Prettier (via `eslint-config-prettier` + `eslint-plugin-prettier`) — don't add stylistic rules
  (quotes, semicolons, etc.) to `eslint.config.js`; change `.prettierrc` instead.
- `.editorconfig` keeps basic whitespace conventions consistent across editors.

## Git hooks & commit messages

Configured via Husky:

- **pre-commit** (`.husky/pre-commit`): runs `lint-staged` (ESLint --fix + Prettier on staged
  files) and then a full `typecheck`.
- **commit-msg** (`.husky/commit-msg`): runs `commitlint` against your commit message.

Commit messages must follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<optional scope>): <description>

feat: add user profile page
fix(auth): handle expired refresh tokens
docs: update setup instructions
```

Common types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`. See
`commitlint.config.js` (extends `@commitlint/config-conventional`) for the full rule set.

## Continuous integration

`.github/workflows/ci.yml` runs on every push to `main` and every pull request: install → lint →
typecheck → test (with coverage) → build. All four must pass for the workflow to succeed.

## Building for production

```bash
npm run build
```

Outputs an optimized, minified bundle to `dist/` (JS/CSS minification, content-hashed filenames,
code splitting, source maps). Serve `dist/` with any static file server.

## Troubleshooting

- **`npm test` hangs or prints "A worker process has failed to exit gracefully"**: expected — see
  [Testing](#testing). The scripts already pass `--forceExit`; if you run `npx jest` directly,
  add `--forceExit` yourself.
- **Build succeeds but env vars are `undefined` at runtime**: confirm `.env` exists (copied from
  `.env.example`) and that the variable is also declared in `NodeJS.ProcessEnv` in
  `src/global.d.ts`.
- **A new npm dependency breaks `npm run typecheck` with a confusing generic-type error**: check
  for duplicate versions of a shared peer dependency with `npm ls <package>` — a split
  install (e.g. two versions of `redux`) can produce misleading TypeScript errors far from the
  actual cause.
