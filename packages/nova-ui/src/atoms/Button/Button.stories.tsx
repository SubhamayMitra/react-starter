import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { fn } from "storybook/test";

import Button from "./Button";

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path
      d="M5 12h14M13 6l6 6-6 6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path
      d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "danger"],
      description: "Visual style, backed by the semantic color tokens.",
    },
    size: {
      control: "select",
      options: ["sm", "base", "lg"],
      description: "Size, backed by the spacing and typography tokens.",
    },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    children: "Button",
    onClick: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { variant: "primary" },
};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Danger: Story = {
  args: { variant: "danger", children: "Delete" },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    variant: "secondary",
  },
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="base">
        Base
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </div>
  ),
};

export const WithStartIcon: Story = {
  args: { children: "Add item", startIcon: <PlusIcon /> },
};

export const WithEndIcon: Story = {
  args: { children: "Continue", endIcon: <ArrowRightIcon /> },
};

export const IconOnly: Story = {
  args: {
    children: undefined,
    "aria-label": "Delete",
    startIcon: <TrashIcon />,
    variant: "secondary",
  },
  parameters: {
    docs: {
      description: {
        story:
          "When there is no visible label, an `aria-label` is required " +
          "(enforced at the type level) so the button still has an " +
          "accessible name.",
      },
    },
  },
};

export const Loading: Story = {
  args: { children: "Saving...", loading: true },
};

export const LoadingIconOnly: Story = {
  args: {
    children: undefined,
    "aria-label": "Delete",
    startIcon: <TrashIcon />,
    variant: "secondary",
    loading: true,
  },
};
