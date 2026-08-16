import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { fn } from "storybook/test";

import Fab from "./Fab";

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
  </svg>
);

const NavigateIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path
      d="M12 2 4 22l8-4 8 4-8-20Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const meta: Meta<typeof Fab> = {
  title: "Atoms/Fab",
  component: Fab,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["circular", "extended"],
      description: "Shape of the FAB, matching MUI's Fab `variant` prop.",
    },
    color: {
      control: "select",
      options: [
        "default",
        "inherit",
        "primary",
        "secondary",
        "success",
        "danger",
        "warning",
      ],
      description:
        "Matches MUI's Fab `color` prop (\"danger\" stands in for MUI's " +
        '"error" to match this library\'s existing semantic-color naming).',
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "Matches MUI's Fab `size` prop.",
    },
    disabled: { control: "boolean" },
  },
  args: {
    icon: <PlusIcon />,
    "aria-label": "Add",
    onClick: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Fab>;

export const Circular: Story = {
  args: { variant: "circular" },
};

export const Extended: Story = {
  args: { variant: "extended", icon: <NavigateIcon />, children: "Navigate" },
};

export const Colors: Story = {
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
      <Fab {...args} color="default" />
      <Fab {...args} color="primary" />
      <Fab {...args} color="secondary" />
      <Fab {...args} color="success" />
      <Fab {...args} color="danger" />
      <Fab {...args} color="warning" />
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
      <Fab {...args} size="small" />
      <Fab {...args} size="medium" />
      <Fab {...args} size="large" />
    </div>
  ),
};

export const ExtendedSizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
      <Fab {...args} variant="extended" size="small" icon={<NavigateIcon />}>
        Navigate
      </Fab>
      <Fab {...args} variant="extended" size="medium" icon={<NavigateIcon />}>
        Navigate
      </Fab>
      <Fab {...args} variant="extended" size="large" icon={<NavigateIcon />}>
        Navigate
      </Fab>
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const ExtendedWithoutIcon: Story = {
  args: { variant: "extended", icon: undefined, children: "Create" },
};
