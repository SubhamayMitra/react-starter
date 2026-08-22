import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";

import Button from "../../atoms/Button/Button";

import Card from "./Card";

const meta: Meta<typeof Card> = {
  title: "Molecules/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A surface for grouping related content, with optional media, " +
          "title/subtitle, and a footer actions row. `variant` switches " +
          "between an elevated (shadow) or outlined (border) surface, and " +
          "`padding` controls the title/subtitle/body spacing.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["elevated", "outlined"],
    },
    padding: {
      control: "select",
      options: ["none", "sm", "base", "lg"],
    },
    title: { control: "text" },
    subtitle: { control: "text" },
  },
  render: (args) => (
    <div style={{ width: 320 }}>
      <Card {...args} />
    </div>
  ),
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: "Starter plan",
    subtitle: "For individuals and small teams",
    children: "10 projects, 5GB storage, and community support.",
  },
};

export const Outlined: Story = {
  args: {
    variant: "outlined",
    title: "Starter plan",
    subtitle: "For individuals and small teams",
    children: "10 projects, 5GB storage, and community support.",
  },
};

export const WithActions: Story = {
  args: {
    title: "Pro plan",
    subtitle: "$19/month",
    children: "Unlimited projects, 100GB storage, and priority support.",
    actions: (
      <>
        <Button variant="secondary">Learn more</Button>
        <Button>Upgrade</Button>
      </>
    ),
  },
};

export const WithMedia: Story = {
  args: {
    media: (
      <img src="https://placehold.co/320x160" alt="" style={{ height: 160 }} />
    ),
    title: "Mountain retreat",
    subtitle: "Aspen, Colorado",
    children: "A quiet cabin surrounded by pine forest and hiking trails.",
    actions: <Button size="sm">Book now</Button>,
  },
};

export const NoPadding: Story = {
  args: {
    padding: "none",
    media: (
      <img src="https://placehold.co/320x160" alt="" style={{ height: 160 }} />
    ),
  },
};
