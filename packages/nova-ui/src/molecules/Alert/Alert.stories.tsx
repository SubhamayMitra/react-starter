import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { fn } from "storybook/test";

import Alert from "./Alert";

const meta: Meta<typeof Alert> = {
  title: "Molecules/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          'An inline status message with a `role="alert"` live region, a ' +
          "variant-matched default icon, and an optional title and dismiss " +
          "button. Pass `icon={false}` to omit the icon, or a node to " +
          "override it.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["info", "success", "warning", "danger"],
      description: "Visual style, backed by the semantic color tokens.",
    },
    title: { control: "text" },
    children: { control: "text" },
  },
  args: {
    children: "Your changes have been saved.",
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: { variant: "info" },
};

export const Success: Story = {
  args: { variant: "success", children: "Payment received successfully." },
};

export const Warning: Story = {
  args: {
    variant: "warning",
    children: "Your subscription expires in 3 days.",
  },
};

export const Danger: Story = {
  args: { variant: "danger", children: "Unable to save your changes." },
};

export const WithTitle: Story = {
  args: {
    variant: "warning",
    title: "Storage almost full",
    children: "You're using 92% of your available storage.",
  },
};

export const Dismissible: Story = {
  args: {
    variant: "info",
    title: "New feature available",
    children: "Check out the new dashboard layout.",
    onClose: fn(),
  },
};

export const WithoutIcon: Story = {
  args: {
    variant: "info",
    icon: false,
  },
};

export const AllVariants: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Alert {...args} variant="info">
        This is an informational message.
      </Alert>
      <Alert {...args} variant="success">
        This action was completed successfully.
      </Alert>
      <Alert {...args} variant="warning">
        This action might require your attention.
      </Alert>
      <Alert {...args} variant="danger">
        This action could not be completed.
      </Alert>
    </div>
  ),
};
