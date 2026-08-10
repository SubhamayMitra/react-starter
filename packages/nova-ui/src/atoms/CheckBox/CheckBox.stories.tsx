import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { fn } from "storybook/test";

import CheckBox from "./CheckBox";

const meta: Meta<typeof CheckBox> = {
  title: "Atoms/CheckBox",
  component: CheckBox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    label: { control: "text" },
    error: { control: "text" },
    disabled: { control: "boolean" },
    indeterminate: { control: "boolean" },
  },
  args: {
    label: "Accept terms and conditions",
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof CheckBox>;

export const Default: Story = {};

export const Checked: Story = {
  args: { defaultChecked: true },
};

export const Indeterminate: Story = {
  args: { indeterminate: true, label: "Select all" },
};

export const WithError: Story = {
  args: { error: "You must accept the terms" },
};

export const Disabled: Story = {
  args: { disabled: true },
};
