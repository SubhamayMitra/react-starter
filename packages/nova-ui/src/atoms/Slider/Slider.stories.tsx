import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";

import Slider from "./Slider";

const meta: Meta<typeof Slider> = {
  title: "Atoms/Slider",
  component: Slider,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          'A restyled native `<input type="range">`, keeping its built-in ' +
          "keyboard, touch, and screen-reader support. Works controlled " +
          "(`value` + `onChange`) or uncontrolled (`defaultValue`), and " +
          "shares Input's label/error/helperText shape.",
      },
    },
  },
  argTypes: {
    min: { control: "number" },
    max: { control: "number" },
    step: { control: "number" },
    showValue: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Volume",
    defaultValue: 40,
  },
};

export default meta;
type Story = StoryObj<typeof Slider>;

export const Default: Story = {};

export const WithValue: Story = {
  args: { showValue: true },
};

export const FormattedValue: Story = {
  args: {
    showValue: true,
    formatValue: (value) => `${value}%`,
  },
};

export const CustomRange: Story = {
  args: {
    min: 20,
    max: 80,
    step: 10,
    defaultValue: 50,
    showValue: true,
  },
};

export const WithHelperText: Story = {
  args: {
    helperText: "Adjust playback volume",
  },
};

export const WithError: Story = {
  args: {
    error: "Volume must be below 80%",
    defaultValue: 90,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState(30);
    return (
      <Slider
        {...args}
        value={value}
        onChange={setValue}
        showValue
        formatValue={(v) => `${v}%`}
      />
    );
  },
};
