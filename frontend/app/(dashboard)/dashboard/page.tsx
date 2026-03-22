import type { Metadata } from "next";
import { TrendingUp, Briefcase, FileCheck, Star, ArrowUpRight, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, Badge, ProgressBar } from "@/components/ui";
import { ActivityChart } from "@/components/charts";
import { MOCK_STATS, MOCK_ACTIVITY, MOCK_ANALYSIS } from "@/lib/mock-data";
import { getGreeting, timeAgo } from "@/lib/utils";
// import { dashboardApi } from "@/lib/api";  // TODO: replace mock data

export const metadata: Metadata = { title: "Overview" };

const ACTIVITY_DATA = [
  { d: "Mon", applications: 2, views: 5 },
  { d: "Tue", applications: 4, views: 8 },
  { d: "Wed", applications: 3, views: 6 },
  { d: "Thu", applications: 6, views: 10 },
  { d: "Fri", applications: 4, views: 7 },
  { d: "Sat", applications: 1, views: 3 },
  { d: "Sun", applications: 2, views: 4 },
];

const STAT_CARDS = [
  { label: "Match Score",   value: "87%",   change: "+4% this week",     icon: <TrendingUp size={18} />,  color: "text-navy-500",    bg: "bg-navy-50"    },
  { label: "Applications",  value: "12",    change: "+3 this week",       icon: <Briefcase size={18} />,   color: "text-emerald-600", bg: "bg-emerald-50" },
  { label: "ATS Score",     value: "94",    change: "+8 pts improved",    icon: <FileCheck size={18} />,   color: "text-amber-600",   bg: "bg-amber-50"   },
  { label: "Career XP",     value: "2,450", change: "Level 8 · 550 to go",icon: <Star size={18} />,        color: "text-purple-600",  bg: "bg-purple-50"  },
];

const TOP_ROLES = [
  { title: "Senior Frontend Engineer", company: "Stripe",  match: 94, color: "text-emerald-600" },
  { title: "Full Stack Developer",     company: "Notion",  match: 87, color: "text-navy-500"    },
  { title: "Software Engineer III",    company: "Google",  match: 79, color: "text-amber-600"   },
  { title: "React Developer",          company: "Linear",  match: 72, color: "text-red-500"     },
];

const ACTIVITY_TYPE_COLORS: Record<string, string> = {
  analysis:    "bg-navy-500",
  application: "bg-emerald-500",
  skill:       "bg-amber-500",
  score:       "bg-purple-500",
  view:        "bg-ink-300",
};

export default function DashboardPage() {
  // TODO: Replace with server-side data fetch
  // const stats = await dashboardApi.stats();
  // const activity = await dashboardApi.activity();
  // const topRoles = await dashboardApi.topRoles();

  const greeting = getGreeting();

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h2 className="font-display text-2xl font-bold text-ink-800 mb-1">
          {greeting}, Alex 👋
        </h2>
        <p className="text-sm text-ink-500">Here's where your career stands today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STAT_CARDS.map((s) => (
          <div key={s.label} className="bg-white border border-cream-300 rounded-2xl p-5 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-2xs text-ink-400 uppercase tracking-widest font-semibold mb-1">{s.label}</p>
                <p className={`font-display text-3xl font-bold ${s.color}`}>{s.value}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl ${s.bg} ${s.color} flex items-center justify-center flex-shrink-0`}>
                {s.icon}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <ArrowUpRight size={12} className="text-emerald-500" />
              <span className="text-xs text-emerald-600 font-medium">{s.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader>
            <CardTitle>Application Activity</CardTitle>
            <Badge variant="green" dot>Live</Badge>
          </CardHeader>
          <ActivityChart data={ACTIVITY_DATA} />
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <button className="text-xs text-navy-500 hover:text-navy-700 font-semibold transition-colors">View all</button>
          </CardHeader>
          <div className="space-y-1">
            {MOCK_ACTIVITY.map((a) => (
              <div key={a.id} className="flex items-start gap-3 px-2 py-2.5 rounded-xl hover:bg-cream-50 transition-colors cursor-default group">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${ACTIVITY_TYPE_COLORS[a.type] || "bg-ink-300"}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-ink-700 truncate">{a.text}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Clock size={10} className="text-ink-400" />
                    <span className="text-2xs text-ink-400">{timeAgo(a.time)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Score breakdown + Top roles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader>
            <CardTitle>Score Breakdown</CardTitle>
            <Badge variant="navy">87 / 100</Badge>
          </CardHeader>
          <div className="space-y-1">
            {MOCK_ANALYSIS.score_breakdown.map((s) => (
              <ProgressBar key={s.label} label={s.label} value={s.value} color={s.color} />
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Matched Roles</CardTitle>
            <a href="/jobs" className="text-xs text-navy-500 hover:text-navy-700 font-semibold transition-colors flex items-center gap-1">
              See all <ArrowUpRight size={11} />
            </a>
          </CardHeader>
          <div className="space-y-2.5">
            {TOP_ROLES.map((r, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-cream-50 hover:bg-cream-100 transition-colors cursor-pointer group">
                <div className="w-8 h-8 rounded-lg bg-navy-gradient flex items-center justify-center text-white text-xs font-display font-bold flex-shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-ink-800 truncate">{r.title}</p>
                  <p className="text-xs text-ink-400">{r.company}</p>
                </div>
                <span className={`font-display text-lg font-bold ${r.color}`}>{r.match}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
