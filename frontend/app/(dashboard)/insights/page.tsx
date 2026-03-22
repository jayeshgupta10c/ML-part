import type { Metadata } from "next";
import { Card, CardHeader, CardTitle, Badge } from "@/components/ui";
import { TraitRing } from "@/components/charts/ScoreRing";
import { TraitRadarChart, BenchmarkChart, GrowthChart } from "@/components/charts";
import { MOCK_INSIGHTS } from "@/lib/mock-data";
// import { insightsApi } from "@/lib/api";  // TODO: replace mock

export const metadata: Metadata = { title: "Analytical Insights" };

export default function InsightsPage() {
  // TODO: const data = await insightsApi.get();
  const data = MOCK_INSIGHTS;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-ink-800 mb-1">Analytical Insights</h2>
        <p className="text-sm text-ink-500">Deep personality and professional trait analysis from your resume and activity.</p>
      </div>

      {/* Trait rings grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {data.traits.map((t) => (
          <div key={t.name} className="bg-white border border-cream-300 rounded-2xl p-5 text-center hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex justify-center mb-3">
              <TraitRing value={t.value} size={88} color={t.color} />
            </div>
            <p className="font-display font-semibold text-ink-800 text-sm">
              {t.icon} {t.name}
            </p>
            <p className="text-2xs text-ink-400 mt-1 leading-snug">{t.description}</p>
          </div>
        ))}
      </div>

      {/* Radar + Benchmark */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader>
            <CardTitle>Trait Radar</CardTitle>
            <Badge variant="purple">vs Industry Average</Badge>
          </CardHeader>
          <TraitRadarChart data={data.radar} />
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Industry Benchmarks</CardTitle>
            <Badge variant="navy">Top 10% Target</Badge>
          </CardHeader>
          <BenchmarkChart data={data.benchmark} />
        </Card>
      </div>

      {/* Growth chart */}
      <Card>
        <CardHeader>
          <CardTitle>Skill Growth Over Time</CardTitle>
          <Badge variant="green">7-month view</Badge>
        </CardHeader>
        <GrowthChart data={data.growth} />
        <p className="text-xs text-ink-400 mt-3 text-center">
          Based on your resume activity, skill tests, and job matches over time
        </p>
      </Card>

      {/* Insight callouts */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: "🏆", title: "Biggest Strength", desc: "Your teamwork score of 91 is in the top 15% of candidates in your field.", color: "bg-emerald-50 border-emerald-200" },
          { icon: "🎯", title: "Focus Area", desc: "Boost your creativity score from 74 to 85+ by adding side projects and open-source contributions.", color: "bg-amber-50 border-amber-200" },
          { icon: "📈", title: "Rising Fast", desc: "Your technical score jumped 32 points over 7 months. You're on the right trajectory.", color: "bg-navy-50 border-navy-200" },
        ].map((c) => (
          <div key={c.title} className={`rounded-2xl border p-5 ${c.color}`}>
            <p className="text-2xl mb-3">{c.icon}</p>
            <h4 className="font-display font-semibold text-ink-800 mb-2 text-base">{c.title}</h4>
            <p className="text-sm text-ink-600 leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
