import type { Metadata } from "next";
import { CheckCircle2, AlertTriangle, ArrowUpRight } from "lucide-react";
import { Card, CardHeader, CardTitle, Badge, ProgressBar } from "@/components/ui";
import { ScoreRing } from "@/components/charts/ScoreRing";
import { KeywordChart } from "@/components/charts";
import { MOCK_ANALYSIS } from "@/lib/mock-data";
// import { analysisApi } from "@/lib/api";  // TODO: replace mock

export const metadata: Metadata = { title: "Resume Analysis" };

export default function AnalysisPage() {
  // TODO: Get resumeId from session/query and fetch real data
  // const data = await analysisApi.get(resumeId);
  const data = MOCK_ANALYSIS;

  const scoreColor = (v: number) => v >= 85 ? "#10b981" : v >= 70 ? "#f59e0b" : "#ef4444";

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-ink-800 mb-1">Resume Analysis</h2>
        <p className="text-sm text-ink-500">AI-powered intelligence across 340 data points.</p>
      </div>

      {/* Top row: ring + score breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-5">
        {/* Score ring */}
        <Card className="flex flex-col items-center text-center">
          <h3 className="font-display text-base font-semibold text-ink-800 mb-5">Overall Score</h3>
          <ScoreRing
            value={data.overall_score}
            size={160}
            color={scoreColor(data.overall_score)}
            sublabel="Based on 340 data points"
          />
          <div className="mt-5 w-full space-y-2.5">
            <Badge variant={data.overall_score >= 85 ? "green" : "amber"} className="text-sm px-4 py-1.5">
              {data.overall_score >= 85 ? "Excellent Match" : data.overall_score >= 70 ? "Good Match" : "Needs Work"}
            </Badge>
            <div className="grid grid-cols-2 gap-2 mt-3 w-full">
              {[
                { l: "ATS Score", v: data.ats_score },
                { l: "Keywords", v: data.keyword_match },
              ].map((s) => (
                <div key={s.l} className="bg-cream-50 rounded-xl p-3 border border-cream-200">
                  <div className="font-display text-xl font-bold text-navy-500">{s.v}%</div>
                  <div className="text-2xs text-ink-400 mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Score breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Score Breakdown</CardTitle>
            <button className="hs-btn-outline text-xs px-4 py-2">Download Report</button>
          </CardHeader>
          <div className="space-y-1">
            {data.score_breakdown.map((s) => (
              <ProgressBar key={s.label} label={s.label} value={s.value} color={s.color} />
            ))}
          </div>
          <div className="mt-4 p-4 bg-navy-50 rounded-xl border border-navy-100">
            <p className="text-sm text-navy-700 font-medium">
              💡 Your technical skills are your biggest strength. Close the Kubernetes gap to push your score to 95+.
            </p>
          </div>
        </Card>
      </div>

      {/* Strengths + Weaknesses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader>
            <CardTitle>Strengths</CardTitle>
            <Badge variant="green">{data.strengths.length} identified</Badge>
          </CardHeader>
          <div className="space-y-2">
            {data.strengths.map((s, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-ink-700 leading-snug">{s}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Areas to Improve</CardTitle>
            <Badge variant="amber">{data.weaknesses.length} found</Badge>
          </CardHeader>
          <div className="space-y-2">
            {data.weaknesses.map((w, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-amber-50 border border-amber-100">
                <AlertTriangle size={15} className="text-amber-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-ink-700 leading-snug">{w}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-cream-200">
            <button className="hs-btn-green text-sm px-5 py-2.5 w-full justify-center flex items-center gap-2">
              View Skill Gap Roadmap <ArrowUpRight size={14} />
            </button>
          </div>
        </Card>
      </div>

      {/* Keyword analysis */}
      <Card>
        <CardHeader>
          <CardTitle>ATS Keyword Analysis</CardTitle>
          <Badge variant="navy">vs Job Requirements</Badge>
        </CardHeader>
        <KeywordChart data={data.keywords} />
        <p className="text-xs text-ink-400 mt-3 text-center">
          Higher "Yours" bar = stronger keyword coverage for that role
        </p>
      </Card>
    </div>
  );
}
