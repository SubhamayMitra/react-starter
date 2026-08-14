import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { fn } from "storybook/test";

import Calendar from "./Calendar";

const meta: Meta<typeof Calendar> = {
  title: "Molecules/Calendar",
  component: Calendar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    disabled: { control: "boolean" },
  },
  args: {
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Calendar>;

export const Default: Story = {};

export const WithSelection: Story = {
  args: { defaultValue: new Date() },
};

export const WithMinMaxDate: Story = {
  args: {
    minDate: new Date(new Date().getFullYear(), new Date().getMonth(), 5),
    maxDate: new Date(new Date().getFullYear(), new Date().getMonth(), 25),
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: new Date() },
};

export const Controlled: Story = {
  render: (args) => {
    const ControlledCalendar = () => {
      const [value, setValue] = useState<Date | null>(new Date());
      return <Calendar {...args} value={value} onChange={setValue} />;
    };
    return <ControlledCalendar />;
  },
};
