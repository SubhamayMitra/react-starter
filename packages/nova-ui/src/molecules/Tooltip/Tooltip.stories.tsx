import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";

import Button from "../../atoms/Button/Button";

import Tooltip from "./Tooltip";

const meta: Meta<typeof Tooltip> = {
  title: "Molecules/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A short hint shown on hover or keyboard focus of its trigger " +
          "child. Wrap a single element with it — the tooltip links to " +
          "that element via `aria-describedby` and never takes focus " +
          "itself. `delay` (ms) debounces the show so a quick mouse " +
          "pass-over doesn't flash it.",
      },
    },
  },
  argTypes: {
    placement: {
      control: "select",
      options: ["top", "bottom", "left", "right"],
    },
    content: { control: "text" },
    disabled: { control: "boolean" },
    delay: { control: "number" },
  },
  args: {
    content: "Saves your changes",
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button>Save</Button>
    </Tooltip>
  ),
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Top: Story = {
  args: { placement: "top" },
};

export const Bottom: Story = {
  args: { placement: "bottom" },
};

export const Left: Story = {
  args: { placement: "left" },
};

export const Right: Story = {
  args: { placement: "right" },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const OnIcon: Story = {
  render: (args) => (
    <Tooltip {...args}>
      <span
        role="img"
        aria-label="Information"
        style={{
          display: "inline-flex",
          width: 24,
          height: 24,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "var(--radius-full)",
          backgroundColor: "var(--color-bg-accent)",
          color: "var(--color-primary)",
          fontWeight: 700,
          cursor: "default",
        }}
      >
        i
      </span>
    </Tooltip>
  ),
};
