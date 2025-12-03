import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { ChatBubble } from "@/componets/common/ChatBubble";

const meta: Meta<typeof ChatBubble> = {
  title: "UI/ChatBubble",
  component: ChatBubble,
};
export default meta;
type Story = StoryObj<typeof ChatBubble>;

export const AIMessage: Story = {
  args: { from: "ai", children: "This is an AI message." },
};
export const UserMessage: Story = {
  args: { from: "user", children: "This is a user message." },
};
