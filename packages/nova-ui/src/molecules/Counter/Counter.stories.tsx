import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { fn } from "storybook/test";

import Counter from "./Counter";

const meta: Meta<typeof Counter> = {
  title: "Molecules/Counter",
  component: Counter,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Combines the Button atom with local state. Counter itself is presentational " +
          "(value/onIncrement/onDecrement props) — connect it to app state (Redux, etc.) " +
          "in a thin wrapper component in the consuming app.",
      },
    },
  },
  args: {
    value: 0,
    onIncrement: fn(),
    onDecrement: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Counter>;

export const Default: Story = {};

export const Interactive: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return (
      <Counter
        {...args}
        value={value}
        onIncrement={() => setValue((v) => v + 1)}
        onDecrement={() => setValue((v) => v - 1)}
      />
    );
  },
};
