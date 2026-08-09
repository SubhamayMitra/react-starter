import type { Meta, StoryObj } from "@storybook/react-webpack5";

import Counter from "./Counter";

const meta: Meta<typeof Counter> = {
  title: "Molecules/Counter",
  component: Counter,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    // Counter reads/dispatches against the real Redux store, provided
    // globally in .storybook/preview.tsx — no per-story setup needed.
    docs: {
      description: {
        component:
          "Combines the Button atom with Redux state (`counterSlice`) to demonstrate a molecule composed from a lower-level atom plus app state.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Counter>;

export const Default: Story = {};
