"use client";
import React, { useEffect, useState } from "react";

type Props = {
  prompt: string;
  model: string;
  params: {
    temperature: number;
    maxTokens: number;
  };
};

export const ChatOutput: React.FC<Props> = ({ prompt, model, params }) => {
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const jsonData = {
    model,
    params,
    prompt,
    response: output,
  };

  useEffect(() => {
    if (!prompt) return;

    setTimeout(() => {
      setOutput(
        `Model: ${model}
Temperature: ${params.temperature}
Max Tokens: ${params.maxTokens}

Response:
${prompt}`
      );

      setLoading(false);
    }, 800);
  }, [prompt, model, params]);

  // ✅ COPY JSON
  const handleCopyJSON = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(jsonData, null, 2));
      alert("JSON copied to clipboard!");
    } catch (err) {
      alert("Failed to copy JSON");
    }
  };

  // ✅ DOWNLOAD JSON
  const handleDownloadJSON = () => {
    const blob = new Blob([JSON.stringify(jsonData, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "chat-output.json";
    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full w-full p-3 border rounded bg-slate-50 dark:bg-slate-900 overflow-auto">
      <div className="copy-btn">
        <button
          onClick={handleCopyJSON}
          disabled={!output || loading}
          className="px-3 py-1 text-xs rounded bg-blue-600 text-white disabled:opacity-40"
        >
          Copy-json
        </button>

        <button
          onClick={handleDownloadJSON}
          disabled={!output || loading}
          className="px-3 py-1 text-xs rounded bg-green-600 text-white disabled:opacity-40"
        >
          Download-json
        </button>
      </div>

      <div className="flex-1 overflow-auto">
        {loading ? (
          <div className="text-sm text-gray-500">Generating...</div>
        ) : output ? (
          <pre className="text-sm whitespace-pre-wrap break-all">
            {JSON.stringify(jsonData, null, 2)}
          </pre>
        ) : (
          <div className="text-sm text-gray-400">No output yet</div>
        )}
      </div>
    </div>
  );
};
