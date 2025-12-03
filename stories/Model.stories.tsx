import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { Modal } from "@/componets/common/Modal";

const meta: Meta<typeof Modal> = { title: "UI/Modal", component: Modal };
export default meta;
type Story = StoryObj<typeof Modal>;

export const Open: Story = {
  args: {
    open: true,
    title: "Demo Modal",
    children: <div>Modal content goes here</div>,
    onClose: () => console.log("close"),
  },
};
