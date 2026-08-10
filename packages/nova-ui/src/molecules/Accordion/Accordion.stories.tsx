import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";

import Accordion from "./Accordion";

const meta: Meta<typeof Accordion> = {
  title: "Molecules/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    items: [
      {
        id: "shipping",
        title: "Shipping",
        content: "Orders ship within 2-3 business days.",
      },
      {
        id: "returns",
        title: "Returns",
        content: "Items can be returned within 30 days of delivery.",
      },
      {
        id: "support",
        title: "Support",
        content: "Contact support@example.com for help.",
        disabled: true,
      },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  render: (args) => (
    <div style={{ width: "24rem" }}>
      <Accordion {...args} />
    </div>
  ),
};

export const AllowMultiple: Story = {
  args: { allowMultiple: true, defaultOpenIds: ["shipping", "returns"] },
  render: (args) => (
    <div style={{ width: "24rem" }}>
      <Accordion {...args} />
    </div>
  ),
};
