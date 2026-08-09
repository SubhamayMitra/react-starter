import React from "react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import type { Preview } from "@storybook/react-webpack5";

import { store } from "../src/store";
import "../src/styles/global.scss";

// Global decorators so any story (including future ones for RootLayout,
// NotFound, RouteError, or connected pages) gets working Redux + Router
// context for free, without repeating boilerplate per story.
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
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Provider store={store}>
          <Story />
        </Provider>
      </MemoryRouter>
    ),
  ],
};

export default preview;
