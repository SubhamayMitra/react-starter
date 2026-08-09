import type { Preview } from "@storybook/react-webpack5";

import "../src/theme.scss";

// NovaUI's components are presentational (no Redux/Router dependency), so no
// global decorators are needed here. Add them if a future component needs
// context that can't be satisfied via props/args alone.
const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo",
    },
  },
};

export default preview;
