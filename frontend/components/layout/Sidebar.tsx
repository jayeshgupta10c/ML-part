"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui";
import {
  LayoutDashboard, Upload, FileSearch, Briefcase,
  BarChart3, Wrench, FileText, Trophy,
  ChevronLeft, ChevronRight, LogOut, Settings
} from "lucide-react";

interface NavItem {
  id: string;
  href: string;
  icon: React.ReactNode;
  label: string;
  badge?: string;
}

interface NavSection {
  section: string;
  items: NavItem[];
}

const NAV: NavSection[] = [
  {
    section: "Main",
    items: [
      { id: "dashboard", href: "/dashboard",  icon: <LayoutDashboard size={17} />, label: "Overview" },
      { id: "upload",    href: "/upload",     icon: <Upload size={17} />,          label: "Upload Resume" },
      { id: "analysis",  href: "/analysis",   icon: <FileSearch size={17} />,      label: "Analysis",  badge: "New" },
      { id: "jobs",      href: "/jobs",        icon: <Briefcase size={17} />,       label: "Job Search" },
    ],
  },
  {
    section: "Insights",
    items: [
      { id: "insights", href: "/insights", icon: <BarChart3 size={17} />, label: "Analytics" },
      { id: "skills",   href: "/skills",   icon: <Wrench size={17} />,    label: "Skill Gap"  },
    ],
  },
  {
    section: "Tools",
    items: [
      { id: "builder", href: "/builder", icon: <FileText size={17} />, label: "Resume Builder" },
      { id: "profile", href: "/profile", icon: <Trophy size={17} />,   label: "Profile & XP"  },
    ],
  },
];

// Mock user — replace with real auth context
const MOCK_USER = { name: "Alex Johnson", role: "Software Engineer" };

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "relative flex flex-col h-screen bg-white border-r border-cream-300",
        "transition-all duration-300 ease-in-out flex-shrink-0",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Logo */}
      <div className={cn(
        "flex items-center gap-3 h-16 border-b border-cream-300 flex-shrink-0",
        collapsed ? "px-4 justify-center" : "px-5"
      )}>
        <div className="w-8 h-8 rounded-lg bg-navy-gradient flex items-center justify-center flex-shrink-0 shadow-navy">
          <span className="font-display font-bold text-white text-sm">H</span>
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <span className="font-display font-bold text-navy-500 text-base leading-tight block">HireSense</span>
            <span className="text-2xs text-ink-400 font-body tracking-wide">Career Intelligence</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-0.5">
        {NAV.map((group) => (
          <div key={group.section} className="mb-1">
            {!collapsed && (
              <p className="px-3 py-2 text-2xs font-bold uppercase tracking-widest text-ink-400 font-body">
                {group.section}
              </p>
            )}
            {collapsed && <div className="h-px bg-cream-200 mx-2 my-2" />}
            {group.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium",
                    "transition-all duration-150 select-none group",
                    collapsed ? "justify-center" : "",
                    active
                      ? "bg-navy-50 text-navy-500 font-semibold shadow-sm"
                      : "text-ink-500 hover:bg-cream-100 hover:text-ink-800"
                  )}
                  style={active ? { boxShadow: "inset 3px 0 0 #1e3a5f" } : {}}
                >
                  <span className={cn(
                    "flex-shrink-0 transition-transform duration-150",
                    !active && "group-hover:scale-110"
                  )}>
                    {item.icon}
                  </span>
                  {!collapsed && (
                    <span className="flex-1 truncate font-body">{item.label}</span>
                  )}
                  {!collapsed && item.badge && (
                    <span className="bg-emerald-500 text-white text-2xs font-bold px-1.5 py-0.5 rounded-full flex-shrink-0">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom: User + Collapse */}
      <div className="border-t border-cream-300 px-2 py-3 space-y-1">
        <Link href="/profile" className={cn(
          "flex items-center gap-3 px-3 py-2.5 rounded-xl",
          "transition-all duration-150 hover:bg-cream-100",
          collapsed && "justify-center"
        )}>
          <Avatar name={MOCK_USER.name} size="sm" />
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink-800 truncate font-body">{MOCK_USER.name}</p>
              <p className="text-2xs text-ink-400 truncate font-body">{MOCK_USER.role}</p>
            </div>
          )}
        </Link>
        {!collapsed && (
          <Link href="/login" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-ink-400 hover:text-red-500 hover:bg-red-50 text-sm transition-all duration-150">
            <LogOut size={14} />
            <span className="font-body">Sign out</span>
          </Link>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className={cn(
          "absolute -right-3 top-20 w-6 h-6 rounded-full bg-white border border-cream-300",
          "flex items-center justify-center shadow-sm",
          "hover:border-navy-300 hover:text-navy-500 transition-all duration-150",
          "text-ink-400 z-10"
        )}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
}
