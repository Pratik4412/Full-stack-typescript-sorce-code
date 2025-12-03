import React from "react";

type Props = {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (v: number) => void;
  ariaLabel?: string;
};

export const Slider: React.FC<Props> = ({
  value,
  min = 0,
  max = 1,
  step = 0.01,
  onChange,
  ariaLabel,
}) => {
  return (
    <input
      aria-label={ariaLabel || "slider"}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full accent-primary"
    />
  );
};
