import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";

import Avatar from "../Avatar/Avatar";

import Badge from "./Badge";

const BellIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    width={24}
    height={24}
  >
    <path
      d="M6 8a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 12 6 8Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M10 19a2 2 0 0 0 4 0" strokeLinecap="round" />
  </svg>
);

const meta: Meta<typeof Badge> = {
  title: "Atoms/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "With no `children`, renders as a standalone label/tag. With " +
          "`children`, wraps them and anchors itself to a corner as a small " +
          "indicator — e.g. a notification count over an icon.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "primary",
        "secondary",
        "success",
        "danger",
        "warning",
      ],
      description: "Visual style, backed by the semantic color tokens.",
    },
    size: {
      control: "select",
      options: ["sm", "base", "lg"],
    },
    placement: {
      control: "select",
      options: ["top-right", "top-left", "bottom-right", "bottom-left"],
      description: "Corner the badge attaches to when it wraps a child.",
    },
    content: { control: "text" },
    dot: { control: "boolean" },
    invisible: { control: "boolean" },
    max: { control: "number" },
  },
  args: {
    content: "New",
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Label: Story = {
  args: { content: "New", variant: "primary" },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "0.75rem" }}>
      <Badge content="Default" />
      <Badge content="Primary" variant="primary" />
      <Badge content="Secondary" variant="secondary" />
      <Badge content="Success" variant="success" />
      <Badge content="Danger" variant="danger" />
      <Badge content="Warning" variant="warning" />
    </div>
  ),
};

export const Count: Story = {
  args: { content: 8, variant: "danger" },
};

export const CappedCount: Story = {
  args: { content: 128, max: 99, variant: "danger" },
};

export const Dot: Story = {
  args: { dot: true, variant: "success" },
};

export const AnchoredCount: Story = {
  render: () => (
    <Badge content={4} variant="danger">
      <span style={{ display: "inline-flex", padding: 4 }}>
        <BellIcon />
      </span>
    </Badge>
  ),
};

export const AnchoredDot: Story = {
  render: () => (
    <Badge dot variant="success" placement="bottom-right">
      <Avatar name="Jane Doe" />
    </Badge>
  ),
};

export const Placements: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem" }}>
      {(["top-right", "top-left", "bottom-right", "bottom-left"] as const).map(
        (placement) => (
          <Badge
            key={placement}
            content={2}
            variant="primary"
            placement={placement}
          >
            <span
              style={{
                display: "inline-block",
                width: 40,
                height: 40,
                background: "var(--color-border)",
                borderRadius: "var(--radius-base)",
              }}
            />
          </Badge>
        ),
      )}
    </div>
  ),
};

export const Invisible: Story = {
  render: () => (
    <Badge content={0} invisible variant="danger">
      <span style={{ display: "inline-flex", padding: 4 }}>
        <BellIcon />
      </span>
    </Badge>
  ),
};
