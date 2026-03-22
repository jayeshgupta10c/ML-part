"use client";
import { cn } from "@/lib/utils";
import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from "react";

// ── Card ───────────────────────────────────────────────────────────────
interface CardProps {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
  padding?: "sm" | "md" | "lg" | "none";
}

const paddings = { sm: "p-4", md: "p-6", lg: "p-8", none: "" };

export function Card({ className, children, hover = true, padding = "md" }: CardProps) {
  return (
    <div className={cn(
      "bg-white rounded-2xl border border-cream-300 shadow-sm",
      hover && "transition-shadow duration-200 hover:shadow-md",
      paddings[padding],
      className
    )}>
      {children}
    </div>
  );
}

export function CardHeader({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("flex items-center justify-between mb-5", className)}>
      {children}
    </div>
  );
}

export function CardTitle({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <h3 className={cn("font-display text-lg font-semibold text-ink-800", className)}>
      {children}
    </h3>
  );
}

// ── Badge ──────────────────────────────────────────────────────────────
interface BadgeProps {
  variant?: "navy" | "green" | "amber" | "red" | "purple" | "neutral";
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}

const badgeVariants = {
  navy:    "bg-navy-50 text-navy-500 border-navy-200",
  green:   "bg-emerald-50 text-emerald-700 border-emerald-200",
  amber:   "bg-amber-50 text-amber-700 border-amber-200",
  red:     "bg-red-50 text-red-600 border-red-200",
  purple:  "bg-purple-50 text-purple-700 border-purple-200",
  neutral: "bg-cream-100 text-ink-500 border-cream-300",
};

export function Badge({ variant = "neutral", children, className, dot }: BadgeProps) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-2xs font-semibold border",
      "font-body",
      badgeVariants[variant],
      className
    )}>
      {dot && <span className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0",
        variant === "green" ? "bg-emerald-500" :
        variant === "red"   ? "bg-red-500" :
        variant === "amber" ? "bg-amber-500" : "bg-navy-500"
      )} />}
      {children}
    </span>
  );
}

// ── Input ──────────────────────────────────────────────────────────────
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
}

export function Input({ label, error, leftIcon, className, ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && <label className="hs-label">{label}</label>}
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400">
            {leftIcon}
          </div>
        )}
        <input
          className={cn(
            "hs-input",
            leftIcon && "pl-10",
            error && "border-red-300 focus:border-red-400 focus:ring-red-100",
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ── Textarea ───────────────────────────────────────────────────────────
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className, ...props }: TextareaProps) {
  return (
    <div className="w-full">
      {label && <label className="hs-label">{label}</label>}
      <textarea
        className={cn(
          "hs-input resize-none",
          error && "border-red-300",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ── Select ─────────────────────────────────────────────────────────────
interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}

export function Select({ label, options, className, ...props }: SelectProps) {
  return (
    <div className="w-full">
      {label && <label className="hs-label">{label}</label>}
      <select className={cn("hs-input cursor-pointer", className)} {...props}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

// ── Progress Bar ───────────────────────────────────────────────────────
interface ProgressProps {
  label?: string;
  value: number;
  color?: string;
  showValue?: boolean;
  className?: string;
  size?: "sm" | "md";
}

export function ProgressBar({ label, value, color = "#1e3a5f", showValue = true, className, size = "md" }: ProgressProps) {
  return (
    <div className={cn("mb-4", className)}>
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && <span className="text-sm font-medium text-ink-700">{label}</span>}
          {showValue && <span className="text-sm font-bold" style={{ color }}>{value}%</span>}
        </div>
      )}
      <div className={cn("bg-cream-200 rounded-full overflow-hidden", size === "sm" ? "h-1.5" : "h-2")}>
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
    </div>
  );
}

// ── Skeleton ───────────────────────────────────────────────────────────
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton", className)} style={{ height: "1rem" }} />;
}

export function SkeletonCard({ lines = 3 }: { lines?: number }) {
  return (
    <Card>
      <Skeleton className="w-1/3 mb-4" style={{ height: "1.25rem" }} />
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className={cn("mb-2", i === lines - 1 && "w-2/3")} />
      ))}
    </Card>
  );
}

// ── Avatar ─────────────────────────────────────────────────────────────
interface AvatarProps {
  name?: string;
  src?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const avatarSizes = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-xl", xl: "w-20 h-20 text-3xl" };

export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  const initials = name ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : "?";
  if (src) return <img src={src} alt={name} className={cn("rounded-full object-cover", avatarSizes[size], className)} />;
  return (
    <div className={cn(
      "rounded-full flex items-center justify-center font-display font-bold text-white flex-shrink-0",
      "bg-gradient-to-br from-navy-500 to-navy-700",
      avatarSizes[size],
      className
    )}>
      {initials}
    </div>
  );
}
