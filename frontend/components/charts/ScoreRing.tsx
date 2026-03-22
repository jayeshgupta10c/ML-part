"use client";
import { cn } from "@/lib/utils";

interface ScoreRingProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
  sublabel?: string;
  className?: string;
}

export function ScoreRing({
  value,
  size = 160,
  strokeWidth = 12,
  color = "#1e3a5f",
  label,
  sublabel,
  className,
}: ScoreRingProps) {
  const radius = (size / 2) - (strokeWidth / 2);
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / 100);

  return (
    <div className={cn("relative flex items-center justify-center flex-col", className)}>
      <svg width={size} height={size} style={{ position: "absolute", top: 0, left: 0, transform: "rotate(-90deg)" }}>
        {/* Track */}
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="#f5f1ea" strokeWidth={strokeWidth}
        />
        {/* Fill */}
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
      </svg>
      <div style={{ width: size, height: size }} className="flex flex-col items-center justify-center z-10">
        <span className="font-display font-bold text-ink-800" style={{ fontSize: size * 0.22 }}>
          {value}
        </span>
        <span className="text-ink-400 font-body" style={{ fontSize: size * 0.09 }}>/ 100</span>
        {label && <span className="font-body font-semibold text-ink-600 mt-1" style={{ fontSize: size * 0.09 }}>{label}</span>}
      </div>
      {sublabel && <p className="mt-2 text-xs text-ink-400 font-body text-center">{sublabel}</p>}
    </div>
  );
}

interface TraitRingProps {
  value: number;
  size?: number;
  color?: string;
}

export function TraitRing({ value, size = 90, color = "#1e3a5f" }: TraitRingProps) {
  const sw = 7;
  const radius = (size / 2) - (sw / 2);
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / 100);

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ position: "absolute", top: 0, left: 0, transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="#f5f1ea" strokeWidth={sw} />
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={color} strokeWidth={sw}
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1s ease" }} />
      </svg>
      <span className="font-display font-bold z-10" style={{ color, fontSize: size * 0.22 }}>{value}</span>
    </div>
  );
}
