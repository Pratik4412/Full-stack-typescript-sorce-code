"use client";
import React, { useState } from "react";
import { ChatOutput } from "@/componets/selector/ChatOutput";
import { ModelSelector } from "@/componets/selector/ModelSelector";
import { ParametersPanel } from "@/componets/selector/ParametersPanel";
import { PromptEditor } from "@/componets/selector/PromptEditor";
import { ThemeToggle } from "@/componets/selector/ThemeToggle";

export default function Page() {
  const [model, setModel] = useState("gpt-3.5");
  const [params, setParams] = useState({ temperature: 0.7, maxTokens: 400 });
  const [activePrompt, setActivePrompt] = useState<string>("");
  return (
    <main className="p-6 grid grid-cols-1 lg:grid-cols-[320px_1fr_360px] gap-6 min-h-screen">
      <aside className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Models</h2>
          <ThemeToggle />
        </div>
        <ModelSelector value={model} onChange={setModel} />
        <div>
          <h3 className="text-sm font-medium mb-2">Session</h3>
          <div className="text-xs text-gray-500">Selected: {model}</div>
        </div>
      </aside>

      <section className="bg-white dark:bg-slate-800  rounded p-4 outputlext">
        <PromptEditor onGenerate={(prompt) => setActivePrompt(prompt)} />

        <div className="mt-4 h-96">
          <ChatOutput prompt={activePrompt} model={model} params={params} />
        </div>
      </section>

      <aside>
        <ParametersPanel
          temperature={params.temperature}
          maxTokens={params.maxTokens}
          onChange={(p) => setParams(p)}
        />
        <div className="mt-4 p-3 border rounded">
          <h4 className="font-semibold mb-2">Quick actions</h4>
          <button className="w-full p-2 rounded bg-primary text-black dark:text-white">
            Reset Session
          </button>
        </div>
      </aside>
    </main>
  );
}
