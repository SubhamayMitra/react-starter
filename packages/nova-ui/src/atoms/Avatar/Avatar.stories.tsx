import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";

import Avatar from "./Avatar";

// A small, self-authored animated avatar (blinking eyes via SMIL) encoded as
// a data URI, so the story doesn't depend on loading someone else's image
// from a third-party service.
const animatedAvatarSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="50" fill="#3182ce" />
  <ellipse cx="35" cy="45" rx="6" ry="6" fill="#ffffff">
    <animate
      attributeName="ry"
      values="6;6;1;6;6"
      keyTimes="0;0.85;0.9;0.95;1"
      dur="3s"
      repeatCount="indefinite"
    />
  </ellipse>
  <ellipse cx="65" cy="45" rx="6" ry="6" fill="#ffffff">
    <animate
      attributeName="ry"
      values="6;6;1;6;6"
      keyTimes="0;0.85;0.9;0.95;1"
      dur="3s"
      repeatCount="indefinite"
    />
  </ellipse>
  <path
    d="M32 62 Q50 80 68 62"
    stroke="#ffffff"
    stroke-width="6"
    fill="none"
    stroke-linecap="round"
  />
</svg>
`;

const animatedAvatarSrc = `data:image/svg+xml;utf8,${encodeURIComponent(animatedAvatarSvg)}`;

const meta: Meta<typeof Avatar> = {
  title: "Atoms/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "base", "lg"],
    },
  },
  args: {
    name: "John Doe",
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Image: Story = {
  args: { src: animatedAvatarSrc },
};

export const Initials: Story = {};

export const Placeholder: Story = {
  render: () => <Avatar />,
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      <Avatar {...args} size="sm" />
      <Avatar {...args} size="base" />
      <Avatar {...args} size="lg" />
    </div>
  ),
};
