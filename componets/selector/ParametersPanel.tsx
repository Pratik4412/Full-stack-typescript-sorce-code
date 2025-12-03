"use client";
import React, { useState } from "react";
import { Slider } from "../common/Slider";

export const ParametersPanel: React.FC<{
  temperature: number;
  maxTokens: number;
  onChange: (p: { temperature: number; maxTokens: number }) => void;
}> = ({ temperature, maxTokens, onChange }) => {
  return (
    <div className="p-3 border rounded-md space-y-3">
      <div>
        <label className="text-sm block mb-1">Temperature: {temperature}</label>
        <Slider
          ariaLabel="temperature"
          min={0}
          max={1}
          step={0.01}
          value={temperature}
          onChange={(v) => onChange({ temperature: v, maxTokens })}
        />
      </div>
      <div>
        <label className="text-sm block mb-1">Max Tokens: {maxTokens}</label>
        <input
          aria-label="max tokens"
          type="range"
          min={50}
          max={4000}
          step={10}
          value={maxTokens}
          onChange={(e) =>
            onChange({ temperature, maxTokens: Number(e.target.value) })
          }
          className="w-full"
        />
      </div>
    </div>
  );
};
