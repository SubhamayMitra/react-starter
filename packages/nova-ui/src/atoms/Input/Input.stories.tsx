import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { fn } from "storybook/test";

import Input from "./Input";

const meta: Meta<typeof Input> = {
  title: "Atoms/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    label: { control: "text" },
    error: { control: "text" },
    helperText: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Email",
    placeholder: "you@example.com",
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const WithHelperText: Story = {
  args: { helperText: "We'll never share your email." },
};

export const WithError: Story = {
  args: { error: "Email is required", defaultValue: "" },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "you@example.com" },
};
