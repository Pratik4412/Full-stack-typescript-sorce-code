"use client";
import React, { useEffect, useState } from "react";
type Model = { id: string; name: string; maxTokens: number };

export const ModelSelector: React.FC<{
  value: string;
  onChange: (id: string) => void;
}> = ({ value, onChange }) => {
  const [models, setModels] = useState<Model[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetch("/apiResponce/models")
      .then((r) => r.json())
      .then((data) => mounted && setModels(data))
      .catch(() => mounted && setErr("Failed to load models"))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <div aria-live="polite">Loading models...</div>;
  if (err) return <div role="alert">{err}</div>;

  return (
    <select
      aria-label="Select model"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="p-2  bg-white dark:bg-slate-800 border text-black dark:text-white border-gray-300 dark:border-slate-600 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 dark:focus:ring-offset-slate-900"
    >
      {models.map((m) => (
        <option key={m.id} value={m.id}>
          {m.name}
        </option>
      ))}
    </select>
  );
};
