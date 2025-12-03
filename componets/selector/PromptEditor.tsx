"use client";

import React, { useEffect, useState } from "react";
type Template = { id: string; title: string; prompt: string };

export const PromptEditor: React.FC<{
  initial?: string;
  onGenerate: (prompt: string) => void;
}> = ({ initial = "", onGenerate }) => {
  const [text, setText] = useState(initial);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("/apiResponce/templates")
      .then((r) => r.json())
      .then((data) => {
        console.log("Templates from API:", data);
        setTemplates(data);
      })
      .finally(() => setLoading(false));
  }, []);

  const saveTemplate = () => {
    const store = JSON.parse(localStorage.getItem("my_templates") || "[]");
    store.push({ id: `t_${Date.now()}`, title: "Custom", prompt: text });
    localStorage.setItem("my_templates", JSON.stringify(store));
    alert("Template saved to localStorage (demo)");
  };

  return (
    <div className="text-slate-900 dark:text-slate-100 center-section">
      <div className="btn-section">
        <label className="text-sm text-black dark:text-white">Templates</label>
        <select
          aria-label="load template"
          onChange={(e) => {
            const t = templates.find((t) => t.id === e.target.value);
            if (t) setText(t.prompt);
          }}
          className="select-section min-w-[180px] py-2 px-3 bg-white dark:bg-slate-800 border text-black dark:text-white border-gray-300 dark:border-slate-600 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 dark:focus:ring-offset-slate-900"
        >
          <option value="">Select</option>
          {templates.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
        <div className="flex-1" />
        <button
          className="bg-primary text-black dark:text-white px-4 py-2 rounded hover:bg-primary/90 transition"
          onClick={saveTemplate}
        >
          Save Template
        </button>
      </div>
      <textarea
        aria-label="prompt editor"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={8}
        className="w-full p-3 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-primary transition"
      />
      <div className="btn-section">
        <div className="ml-3">
          <button
            onClick={() => onGenerate(text)}
            disabled={!text.trim()}
            className="btn border border-gray-300 dark:border-slate-600 rounded bg-white dark:text-white dark:bg-slate-800 text-slate-900  hover:bg-gray-100 dark:hover:bg-slate-700 transition"
          >
            Generate
          </button>
        </div>
        <div></div>
        <div>
          <button
            onClick={() => {
              setText("");
            }}
            className="btn border border-gray-300 dark:border-slate-600 rounded bg-white dark:text-white dark:bg-slate-800 text-slate-900  hover:bg-gray-100 dark:hover:bg-slate-700 transition"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};
