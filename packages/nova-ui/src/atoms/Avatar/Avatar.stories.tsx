import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";

import Avatar from "./Avatar";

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
  args: { src: "https://i.pravatar.cc/150?img=12" },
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
