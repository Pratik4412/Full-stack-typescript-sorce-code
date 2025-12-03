import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { Slider } from "@/componets/common/Slider";

const meta: Meta<typeof Slider> = { title: "UI/Slider", component: Slider };
export default meta;
type Story = StoryObj<typeof Slider>;

export const Default: Story = {
  args: {
    value: 0.5,
    min: 0,
    max: 1,
    step: 0.01,
    onChange: (v: number) => console.log("value", v)
  }
};