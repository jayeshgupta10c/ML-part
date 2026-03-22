import type { Metadata } from "next";
import { Card, CardHeader, CardTitle, Badge, Avatar } from "@/components/ui";
import { GrowthChart } from "@/components/charts";
import { MOCK_USER, MOCK_ACHIEVEMENTS, MOCK_INSIGHTS } from "@/lib/mock-data";
// import { profileApi } from "@/lib/api";  // TODO: replace mock

export const metadata: Metadata = { title: "Profile & XP" };

const PROFILE_STATS = [
  { l: "Resumes Analysed", v: "8" },
  { l: "Jobs Applied",     v: "12" },
  { l: "Match Rate",       v: "76%" },
  { l: "Day Streak",       v: "14" },
  { l: "Skills Added",     v: "23" },
  { l: "Interviews",       v: "3" },
];

export default function ProfilePage() {
  // TODO: const user = await profileApi.get();
  const user = MOCK_USER;
  const xpPct = Math.round((user.xp / user.xp_next) * 100);
  const earned = MOCK_ACHIEVEMENTS.filter((a) => a.earned).length;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-ink-800 mb-1">Profile & Progress</h2>
        <p className="text-sm text-ink-500">Track your career journey, XP, and achievements.</p>
      </div>

      {/* Profile header */}
      <Card className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <Avatar name={user.name} size="xl" />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <h2 className="font-display text-2xl font-bold text-ink-800">{user.name}</h2>
            <Badge variant="purple">Level {user.level}</Badge>
            <Badge variant="green">✓ 92% Profile Complete</Badge>
          </div>
          <p className="text-sm text-ink-500 mb-0.5">{user.role}</p>
          <p className="text-xs text-ink-400 mb-4">Member since Jan 2025 · Mumbai, India · 🔥 {user.streak} day streak</p>

          {/* XP bar */}
          <div className="max-w-sm">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-ink-500">Level {user.level}</span>
              <span className="text-navy-500 font-bold">{user.xp.toLocaleString("en-IN")} / {user.xp_next.toLocaleString("en-IN")} XP</span>
            </div>
            <div className="h-2.5 bg-cream-200 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${xpPct}%`, background: "linear-gradient(90deg, #1e3a5f, #8b5cf6)" }}
              />
            </div>
            <p className="text-2xs text-ink-400 mt-1">{(user.xp_next - user.xp).toLocaleString("en-IN")} XP to Level {user.level + 1}</p>
          </div>
        </div>
        <button className="hs-btn-outline text-sm px-5 py-2.5 flex-shrink-0">Edit Profile</button>
      </Card>

      {/* Growth + Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader>
            <CardTitle>Skill Growth</CardTitle>
            <Badge variant="navy">7-month view</Badge>
          </CardHeader>
          <GrowthChart data={MOCK_INSIGHTS.growth} />
        </Card>

        <Card>
          <CardHeader><CardTitle>Career Stats</CardTitle></CardHeader>
          <div className="grid grid-cols-3 gap-3">
            {PROFILE_STATS.map((s) => (
              <div key={s.l} className="text-center bg-cream-50 rounded-xl border border-cream-200 p-4">
                <p className="font-display text-2xl font-bold text-navy-500 mb-1">{s.v}</p>
                <p className="text-2xs text-ink-400 leading-snug">{s.l}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle>🏆 Achievements</CardTitle>
          <Badge variant="navy">{earned} / {MOCK_ACHIEVEMENTS.length} earned</Badge>
        </CardHeader>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {MOCK_ACHIEVEMENTS.map((a) => (
            <div key={a.id} className={`rounded-2xl border p-4 text-center transition-all duration-200 ${
              a.earned
                ? "bg-white border-cream-300 hover:shadow-md hover:-translate-y-0.5"
                : "bg-cream-50 border-cream-200 opacity-40 grayscale"
            }`}>
              <div className="text-2xl mb-2">{a.icon}</div>
              <p className="text-xs font-semibold text-ink-800 mb-1 leading-tight">{a.name}</p>
              <p className="text-2xs text-ink-400 leading-snug">{a.desc}</p>
              <p className={`text-2xs font-bold mt-2 ${a.earned ? "text-emerald-600" : "text-ink-400"}`}>
                {a.earned ? "✓ Earned" : "🔒 Locked"}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Activity streak calendar */}
      <Card>
        <CardHeader>
          <CardTitle>🔥 Activity Streak</CardTitle>
          <Badge variant="amber">{user.streak} days</Badge>
        </CardHeader>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {Array.from({ length: 28 }).map((_, i) => {
            const active = i < 14 || [16, 18, 20, 22].includes(i);
            return (
              <div key={i} className={`w-7 h-7 rounded-lg transition-colors ${
                active ? "bg-navy-500" : "bg-cream-200 border border-cream-300"
              }`} title={`Day ${i + 1}: ${active ? "Active" : "Inactive"}`} />
            );
          })}
        </div>
        <p className="text-sm text-ink-500">
          You've been active for <strong className="text-navy-500">{user.streak} consecutive days</strong>. Keep the momentum going!
        </p>
      </Card>
    </div>
  );
}
