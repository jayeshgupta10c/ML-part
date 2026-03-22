import type { Metadata } from "next";
import { Card, CardHeader, CardTitle, Badge, ProgressBar } from "@/components/ui";
import { MOCK_SKILLS } from "@/lib/mock-data";
// import { skillsApi } from "@/lib/api";  // TODO: replace mock

export const metadata: Metadata = { title: "Skill Gap" };

export default function SkillGapPage() {
  // TODO: const data = await skillsApi.gap("Software Engineer");
  const data = MOCK_SKILLS;

  const categories = [
    {
      key: "strong" as const,
      label: "💪 Strong Skills",
      badge: "green" as const,
      tagClass: "skill-strong",
      border: "border-emerald-200",
      bg: "bg-emerald-50",
      desc: "Well-represented in your resume and matching job requirements.",
    },
    {
      key: "weak" as const,
      label: "⚠️ Needs Work",
      badge: "amber" as const,
      tagClass: "skill-weak",
      border: "border-amber-200",
      bg: "bg-amber-50",
      desc: "Partially there — a couple of projects will push these into the strong category.",
    },
    {
      key: "missing" as const,
      label: "🔴 Missing Skills",
      badge: "red" as const,
      tagClass: "skill-missing",
      border: "border-red-200",
      bg: "bg-red-50",
      desc: "Required for your target roles. Dedicated learning recommended.",
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-ink-800 mb-1">Skill Gap Analysis</h2>
        <p className="text-sm text-ink-500">Exactly what you have, what needs work, and what's still missing for your target roles.</p>
      </div>

      {/* Category cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {categories.map((c) => (
          <div key={c.key} className={`bg-white border rounded-2xl p-6 ${c.border} shadow-sm`}>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display font-semibold text-ink-800">{c.label}</h3>
              <Badge variant={c.badge}>{data[c.key].length}</Badge>
            </div>
            <p className="text-xs text-ink-500 mb-4 leading-relaxed">{c.desc}</p>
            <div className="flex flex-wrap gap-2">
              {data[c.key].map((s) => (
                <span key={s} className={c.tagClass}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Proficiency levels */}
      <Card>
        <CardHeader>
          <CardTitle>Proficiency Levels</CardTitle>
          <button className="hs-btn-outline text-xs px-4 py-2">View Learning Roadmap →</button>
        </CardHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
          {data.proficiency.map((s) => (
            <ProgressBar key={s.name} label={s.name} value={s.value} color={s.color} />
          ))}
        </div>
      </Card>

      {/* Learning suggestions */}
      <Card>
        <CardHeader>
          <CardTitle>Recommended Learning Path</CardTitle>
          <Badge variant="navy">Personalised</Badge>
        </CardHeader>
        <div className="space-y-3">
          {[
            { skill: "Kubernetes", time: "~6 weeks", resource: "KodeKloud + CKA Certification", priority: "High" },
            { skill: "GraphQL", time: "~2 weeks", resource: "Apollo GraphQL Official Course", priority: "Medium" },
            { skill: "React Native", time: "~4 weeks", resource: "Expo Go + Build 2 apps", priority: "Medium" },
            { skill: "Machine Learning", time: "~12 weeks", resource: "fast.ai + Kaggle Competitions", priority: "Low" },
          ].map((r) => (
            <div key={r.skill} className="flex items-center gap-4 p-4 rounded-xl bg-cream-50 border border-cream-200 hover:border-navy-200 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-navy-gradient flex items-center justify-center text-white text-xs font-display font-bold flex-shrink-0">
                {r.skill.slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-sm font-semibold text-ink-800">{r.skill}</p>
                  <Badge variant={r.priority === "High" ? "red" : r.priority === "Medium" ? "amber" : "neutral"} className="text-2xs">
                    {r.priority}
                  </Badge>
                </div>
                <p className="text-xs text-ink-500">{r.resource}</p>
              </div>
              <p className="text-xs text-ink-400 font-semibold flex-shrink-0">{r.time}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
