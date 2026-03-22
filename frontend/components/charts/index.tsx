"use client";
import {
  BarChart, Bar, LineChart, Line,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer,
} from "recharts";

// ── Shared tooltip ─────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-cream-300 rounded-xl px-4 py-3 shadow-lg text-xs font-body">
      <p className="font-semibold text-ink-700 mb-1.5">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.color }} className="mb-0.5">
          {p.dataKey}: <span className="font-bold">{p.value}</span>
        </p>
      ))}
    </div>
  );
}

// ── Activity Bar Chart ─────────────────────────────────────────────────
interface ActivityChartProps {
  data: { d: string; applications: number; views: number }[];
}
export function ActivityChart({ data }: ActivityChartProps) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} barGap={4} barCategoryGap="35%">
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,58,95,0.05)" vertical={false} />
        <XAxis dataKey="d" tick={{ fill: "#9e9b94", fontSize: 11, fontFamily: "Plus Jakarta Sans" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: "#9e9b94", fontSize: 11, fontFamily: "Plus Jakarta Sans" }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(30,58,95,0.03)" }} />
        <Legend wrapperStyle={{ fontSize: 11, fontFamily: "Plus Jakarta Sans" }} />
        <Bar dataKey="applications" name="Applications" fill="#1e3a5f" radius={[5, 5, 0, 0]} />
        <Bar dataKey="views" name="Views" fill="rgba(16,185,129,0.35)" radius={[5, 5, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// ── Radar Chart ────────────────────────────────────────────────────────
interface RadarChartProps {
  data: { trait: string; you: number; industry: number }[];
}
export function TraitRadarChart({ data }: RadarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <RadarChart data={data}>
        <PolarGrid stroke="rgba(30,58,95,0.08)" />
        <PolarAngleAxis dataKey="trait" tick={{ fill: "#7e7c80", fontSize: 11, fontFamily: "Plus Jakarta Sans" }} />
        <Radar name="You" dataKey="you" stroke="#1e3a5f" fill="#1e3a5f" fillOpacity={0.15} strokeWidth={2} dot={{ r: 3, fill: "#1e3a5f" }} />
        <Radar name="Industry" dataKey="industry" stroke="#10b981" fill="#10b981" fillOpacity={0.08} strokeWidth={2} strokeDasharray="4 4" />
        <Legend wrapperStyle={{ fontSize: 11, fontFamily: "Plus Jakarta Sans" }} />
        <Tooltip contentStyle={{ background: "#fff", border: "1px solid #ede6d8", borderRadius: 12, fontSize: 12, fontFamily: "Plus Jakarta Sans" }} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

// ── Line Chart (Growth) ────────────────────────────────────────────────
interface GrowthChartProps {
  data: { month: string; technical: number; soft_skills: number }[];
}
export function GrowthChart({ data }: GrowthChartProps) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,58,95,0.05)" vertical={false} />
        <XAxis dataKey="month" tick={{ fill: "#9e9b94", fontSize: 11, fontFamily: "Plus Jakarta Sans" }} axisLine={false} tickLine={false} />
        <YAxis domain={[50, 100]} tick={{ fill: "#9e9b94", fontSize: 11, fontFamily: "Plus Jakarta Sans" }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ background: "#fff", border: "1px solid #ede6d8", borderRadius: 12, fontSize: 12, fontFamily: "Plus Jakarta Sans" }} />
        <Legend wrapperStyle={{ fontSize: 11, fontFamily: "Plus Jakarta Sans" }} />
        <Line type="monotone" dataKey="technical" name="Technical" stroke="#1e3a5f" strokeWidth={2.5} dot={{ r: 3.5, fill: "#1e3a5f" }} />
        <Line type="monotone" dataKey="soft_skills" name="Soft Skills" stroke="#10b981" strokeWidth={2.5} strokeDasharray="6 3" dot={{ r: 3.5, fill: "#10b981" }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

// ── Horizontal Keyword Bar Chart ───────────────────────────────────────
interface KeywordChartProps {
  data: { keyword: string; yours: number; needed: number }[];
}
export function KeywordChart({ data }: KeywordChartProps) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} layout="vertical" barGap={3} barCategoryGap="25%">
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,58,95,0.05)" horizontal={false} />
        <XAxis type="number" domain={[0, 100]} tick={{ fill: "#9e9b94", fontSize: 11, fontFamily: "Plus Jakarta Sans" }} axisLine={false} tickLine={false} />
        <YAxis type="category" dataKey="keyword" tick={{ fill: "#5d5b5f", fontSize: 11, fontFamily: "Plus Jakarta Sans" }} axisLine={false} tickLine={false} width={80} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize: 11, fontFamily: "Plus Jakarta Sans" }} />
        <Bar dataKey="yours" name="Yours" fill="#1e3a5f" radius={[0, 5, 5, 0]} />
        <Bar dataKey="needed" name="Required" fill="rgba(16,185,129,0.3)" radius={[0, 5, 5, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// ── Benchmark Bar Chart ─────────────────────────────────────────────────
interface BenchmarkChartProps {
  data: { name: string; you: number; top10: number }[];
}
export function BenchmarkChart({ data }: BenchmarkChartProps) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} barGap={3} barCategoryGap="35%">
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,58,95,0.05)" vertical={false} />
        <XAxis dataKey="name" tick={{ fill: "#9e9b94", fontSize: 11, fontFamily: "Plus Jakarta Sans" }} axisLine={false} tickLine={false} />
        <YAxis domain={[0, 100]} tick={{ fill: "#9e9b94", fontSize: 11, fontFamily: "Plus Jakarta Sans" }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize: 11, fontFamily: "Plus Jakarta Sans" }} />
        <Bar dataKey="you" name="You" fill="#1e3a5f" radius={[5, 5, 0, 0]} />
        <Bar dataKey="top10" name="Top 10%" fill="rgba(16,185,129,0.35)" radius={[5, 5, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
