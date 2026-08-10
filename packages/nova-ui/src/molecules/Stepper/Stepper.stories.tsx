import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { fn } from "storybook/test";

import Stepper from "./Stepper";

const meta: Meta<typeof Stepper> = {
  title: "Molecules/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A numeric input paired with increment/decrement controls, built on the " +
          "Input and Button atoms. Stepper is presentational (value/onChange props) — " +
          "connect it to app state in a thin wrapper component in the consuming app.",
      },
    },
  },
  args: {
    value: 0,
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Stepper>;

export const Default: Story = {
  args: { label: "Quantity" },
};

export const WithBounds: Story = {
  args: { label: "Guests", value: 2, min: 1, max: 6 },
};

export const Interactive: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <Stepper {...args} value={value} onChange={setValue} />;
  },
};

export const Disabled: Story = {
  args: { label: "Quantity", disabled: true },
};
