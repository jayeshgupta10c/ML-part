"use client";
import { usePathname } from "next/navigation";
import { Bell, Search, Menu } from "lucide-react";
import { Avatar } from "@/components/ui";
import Link from "next/link";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Overview",
  "/upload":    "Upload Resume",
  "/analysis":  "Resume Analysis",
  "/jobs":      "Job Search",
  "/insights":  "Analytical Insights",
  "/skills":    "Skill Gap",
  "/builder":   "Resume Builder",
  "/profile":   "Profile & XP",
};

// Mock user — replace with real auth context
const MOCK_USER = { name: "Alex Johnson" };

interface TopbarProps {
  onMenuToggle?: () => void;
}

export function Topbar({ onMenuToggle }: TopbarProps) {
  const pathname = usePathname();
  const title = Object.entries(PAGE_TITLES).find(([k]) => pathname.startsWith(k))?.[1] ?? "HireSense AI";

  return (
    <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-cream-300 flex-shrink-0 sticky top-0 z-40">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="p-2 rounded-lg text-ink-400 hover:bg-cream-100 hover:text-ink-700 transition-colors md:hidden"
        >
          <Menu size={18} />
        </button>
        <div>
          <h1 className="font-display text-xl font-semibold text-ink-800 leading-tight">{title}</h1>
          <p className="text-2xs text-ink-400 font-body hidden sm:block">
            {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <button className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg border border-cream-300 bg-cream-50 text-ink-400 text-sm hover:border-navy-300 transition-all">
          <Search size={14} />
          <span className="text-xs font-body">Quick search…</span>
          <kbd className="text-2xs bg-cream-200 px-1.5 py-0.5 rounded font-mono">⌘K</kbd>
        </button>

        {/* Notifications */}
        <button className="relative p-2.5 rounded-xl text-ink-500 hover:bg-cream-100 transition-colors">
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white" />
        </button>

        {/* Avatar */}
        <Link href="/profile" className="flex items-center gap-2.5 pl-1 pr-3 py-1.5 rounded-xl hover:bg-cream-100 transition-colors">
          <Avatar name={MOCK_USER.name} size="sm" />
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-ink-700 font-body leading-none">{MOCK_USER.name}</p>
            <p className="text-2xs text-ink-400 font-body mt-0.5">Level 8 · 2,450 XP</p>
          </div>
        </Link>
      </div>
    </header>
  );
}
