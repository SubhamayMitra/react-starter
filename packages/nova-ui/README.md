# NovaUI

A design-token-driven React component library, built with an [atomic design](https://atomicdesign.bradfrost.com/)
structure: small `atoms` compose into `molecules`, and so on.

## Usage

```bash
npm install nova-ui
```

```tsx
import { Button, Counter } from "nova-ui";
import "nova-ui/styles.css"; // once, at your app's entry point

function Example() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Button variant="primary" onClick={() => alert("clicked")}>
        Click me
      </Button>
      <Counter
        value={count}
        onIncrement={() => setCount((c) => c + 1)}
        onDecrement={() => setCount((c) => c - 1)}
      />
    </>
  );
}
```

`nova-ui/styles.css` includes both the design tokens (as CSS custom properties on `:root`) and
every component's compiled styles — import it once.

## Design principles

- **Presentational, not connected.** Components take props and callbacks; they don't reach into
  any particular state-management library. `Counter` is `value`/`onIncrement`/`onDecrement`, not
  a Redux-connected component — wire it up to whatever state the consuming app uses in a thin
  wrapper there.
- **Token-driven.** All styling reads from `src/tokens/` (colors, typography, spacing, borders,
  shadows, breakpoints, z-index) via the mixins in `src/mixins/`, not hardcoded values. Theming
  (e.g. dark mode) means overriding the CSS custom properties `theme.scss` emits — not editing
  component styles.

## Development

```bash
npm run storybook         # develop/preview components in isolation, localhost:6006
npm run build              # produce dist/ (ESM + CJS + .d.ts + styles.css) via tsup
npm test                   # unit tests
npm run typecheck
```

Component styles are authored as SCSS Modules (`*.module.scss`) — same authoring experience as
any CSS-Modules setup. The `build` step compiles them with real CSS Modules semantics (scoped
class names via `postcss-modules`, matching the shipped `styles.css`) using `esbuild-sass-plugin`,
independent of whatever bundler a consuming app uses.

## Consuming from within this monorepo

`apps/react-starter` depends on this package via npm workspaces (`"nova-ui": "^0.1.0"` resolving
to the local workspace copy). After changing a component here, run `npm run build -w nova-ui`
(or `npm run build --workspaces`) from the repo root so the app picks up the change — the app
imports the built `dist/`, not `src/`, directly.
