import React from "react";

export const ChatBubble: React.FC<{ from: "user" | "ai"; children: React.ReactNode }> = ({ from, children }) => {
  const base = "max-w-prose px-4 py-2 rounded-lg mb-3";
  return (
    <div className={from === "user" ? base + " bg-indigo-100 self-end" : base + " bg-slate-100"}>
      <div>{children}</div>
    </div>
  );
};