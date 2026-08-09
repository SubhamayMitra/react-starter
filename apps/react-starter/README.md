# React Starter (app)

The React + TypeScript web app. Part of the [react-starter-monorepo](../../README.md) — see the
root README for how this relates to [`nova-ui`](../../packages/nova-ui/README.md), the component
library this app consumes.

## Table of contents

- [What's included](#whats-included)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Environment variables](#environment-variables)
- [Routing](#routing)
- [State management (Redux Toolkit)](#state-management-redux-toolkit)
- [HTTP service layer (Axios)](#http-service-layer-axios)
- [UI components](#ui-components)
- [Testing](#testing)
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
- **`.env` support** via `dotenv-webpack`, with typed `process.env` access
- UI built from **[NovaUI](../../packages/nova-ui/README.md)**, the sibling component-library
  workspace — not app-local components

Linting, formatting, git hooks, and CI are configured once at the [monorepo root](../../README.md),
not per-app.

## Getting started

From the **repo root** (not this directory): `npm install` — this installs deps for this app and
builds NovaUI, which the app depends on. Then:

```bash
cp .env.example .env   # from this directory; adjust values as needed
cd ../..                 # back to repo root
npm start                 # or: npm start -w react-starter
```

The dev server runs at **http://localhost:3000** and opens automatically, with hot reloading via
`webpack-dev-server`.

## Available scripts

Run these from this directory, or from the repo root with `-w react-starter`.

| Script                   | What it does                                                      |
| ------------------------- | ------------------------------------------------------------------- |
| `npm start`                | Starts the Webpack dev server at `localhost:3000` with hot reload  |
| `npm run build`            | Builds an optimized production bundle into `dist/`                 |
| `npm test`                 | Runs the full test suite once, with coverage                       |
| `npm run test:watch`       | Runs tests in watch mode (re-runs on file changes)                 |
| `npm run test:coverage`    | Runs tests and prints a coverage report                            |
| `npm run test:ci`          | CI-friendly test run (`--ci`, coverage, no watch)                   |
| `npm run test:changed`     | Runs only tests related to files changed since the last commit     |
| `npm run typecheck`        | Runs `tsc --noEmit` to check types without building                |

## Project structure

```
src/
  App.tsx                  Root component; renders the router
  index.tsx                 Entry point: StrictMode, Redux Provider, NovaUI + global styles
  routes/
    routes.tsx               Route tree definition (paths, layouts, pages, error boundaries)
    router.tsx                The createBrowserRouter() instance built from routes.tsx
  layouts/
    RootLayout.tsx            Shared page shell: header/nav + <Outlet /> for child routes
  pages/
    Home/                      Landing page
    NotFound/                  Rendered for unmatched routes (404)
    RouteError/                Rendered by React Router's errorElement on render/loader errors
  features/
    Counter/
      counterSlice.ts           Redux Toolkit slice
      ConnectedCounter.tsx       Wires NovaUI's presentational Counter to this slice
  store/
    index.ts                    configureStore() setup
    middleware/                  Custom Redux middleware (error logging)
  services/
    http/httpClient.ts           Shared Axios instance with interceptors
  styles/
    global.scss                  Base styles; pulls in NovaUI's tokens/mixins (see below)
  test/
    setupTests.ts                 Jest setup: jest-dom, MSW server lifecycle
    polyfills.*.ts                 Node polyfills needed for React Router/MSW under jsdom
    __mocks__/handlers.ts          MSW request handlers used in tests
    __mocks__/server.ts            MSW node server built from the handlers
  global.d.ts                    Ambient module/type declarations (CSS modules, env vars)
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

To add a new variable: add it to `.env.example` (and your local `.env`), add it to the
`NodeJS.ProcessEnv` interface in `src/global.d.ts` so it's typed, and read it via
`process.env.YOUR_VARIABLE`.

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
- **NovaUI components are presentational** — they don't know about Redux. Where a NovaUI
  component needs app state, write a thin connected wrapper in the relevant `features/` folder
  (see `ConnectedCounter.tsx`) rather than reaching into NovaUI to add a `useSelector` call.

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

## UI components

All reusable UI (`Button`, `Counter`, ...) comes from the **[NovaUI](../../packages/nova-ui/README.md)**
workspace, imported like any other package:

```tsx
import { Button } from "nova-ui";
```

`nova-ui/styles.css` (design tokens + component styles) is imported once, in `src/index.tsx`.
This app's own `src/styles/global.scss` pulls in NovaUI's tokens/mixins for its own page-level
styling (layout, page backgrounds, etc.) via:

```scss
@use "nova-ui/src/tokens" as tokens;
@use "nova-ui/src/mixins" as mixins;
```

(Resolved via `sassOptions.loadPaths` in `src/utils/loaders/styles.js`, pointing at the
monorepo's `node_modules`, where npm workspaces symlinks `nova-ui`.)

This app has no component library of its own — if you're building something reusable rather than
page-specific, it likely belongs in NovaUI, not here.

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

## Building for production

```bash
npm run build
```

Outputs an optimized, minified bundle to `dist/` (JS/CSS minification, content-hashed filenames,
code splitting, source maps). Serve `dist/` with any static file server.

## Troubleshooting

- **`Cannot find module 'nova-ui'` or its types**: NovaUI hasn't been built. From the repo root,
  run `npm run build -w nova-ui`.
- **`npm test` hangs or prints "A worker process has failed to exit gracefully"**: expected — see
  [Testing](#testing). The scripts already pass `--forceExit`; if you run `npx jest` directly,
  add `--forceExit` yourself.
- **Build succeeds but env vars are `undefined` at runtime**: confirm `.env` exists (copied from
  `.env.example`) and that the variable is also declared in `NodeJS.ProcessEnv` in
  `src/global.d.ts`.
