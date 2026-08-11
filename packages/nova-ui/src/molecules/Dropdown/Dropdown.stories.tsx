import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { fn } from "storybook/test";

import Dropdown from "./Dropdown";
import type { DropdownOption } from "./Dropdown";

const fruitOptions: DropdownOption[] = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "durian", label: "Durian", disabled: true },
  { value: "elderberry", label: "Elderberry" },
];

const meta: Meta<typeof Dropdown> = {
  title: "Molecules/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    error: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    options: fruitOptions,
    label: "Favorite fruit",
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Dropdown>;

export const Default: Story = {};

export const WithSelection: Story = {
  args: { defaultValue: "banana" },
};

export const WithError: Story = {
  args: { error: "Please choose a fruit" },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Controlled: Story = {
  render: (args) => {
    const ControlledDropdown = () => {
      const [value, setValue] = useState<string | null>("cherry");
      return <Dropdown {...args} value={value} onChange={setValue} />;
    };
    return <ControlledDropdown />;
  },
};
