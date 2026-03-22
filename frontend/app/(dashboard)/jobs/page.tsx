"use client";
import { useState } from "react";
import { Search, MapPin, Clock, DollarSign, Bookmark, ArrowRight } from "lucide-react";
import { Card, Badge, ProgressBar } from "@/components/ui";
import { MOCK_JOBS } from "@/lib/mock-data";
import { cn, matchBadgeClass } from "@/lib/utils";
import type { Job } from "@/types";
// import { jobsApi } from "@/lib/api";  // TODO: replace mock

const FILTERS = ["All", "Remote", "Full-time", "Senior", "Mid"];

export default function JobsPage() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery]   = useState("");
  const [selected, setSel]  = useState<Job | null>(null);

  // TODO: Replace with real API jobs
  const jobs = MOCK_JOBS;

  const filtered = jobs.filter((j) => {
    const mf = filter === "All" || j.location.includes(filter) || j.type.includes(filter) || j.level.includes(filter);
    const mq = !query || j.title.toLowerCase().includes(query.toLowerCase()) || j.company.toLowerCase().includes(query.toLowerCase());
    return mf && mq;
  });

  // TODO: Call jobsApi.apply(id) on apply click
  const handleApply = (job: Job) => {
    alert(`Applied to ${job.title} at ${job.company}!\n\nIn production this calls POST /api/v1/jobs/${job.id}/apply`);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-ink-800 mb-1">Job Search</h2>
        <p className="text-sm text-ink-500">Roles matched to your profile. Click any listing for your AI fit analysis.</p>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
          <input
            className="hs-input pl-10"
            placeholder="Search job title or company…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select className="hs-input w-auto min-w-[140px]">
          <option>All Levels</option>
          <option>Entry</option>
          <option>Mid</option>
          <option>Senior</option>
        </select>
        <select className="hs-input w-auto min-w-[150px]">
          <option>All Locations</option>
          <option>Remote</option>
          <option>On-site</option>
        </select>
      </div>

      <div className="flex gap-2 flex-wrap">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-150",
              filter === f
                ? "bg-navy-500 text-white border-navy-500 shadow-navy"
                : "bg-white text-ink-500 border-cream-300 hover:border-navy-300 hover:text-navy-500"
            )}>
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-5 items-start">
        {/* Job list */}
        <div>
          <p className="text-xs text-ink-400 font-semibold mb-3">{filtered.length} roles found</p>
          <div className="space-y-2.5">
            {filtered.map((job) => (
              <div
                key={job.id}
                onClick={() => setSel(job)}
                className={cn(
                  "bg-white border rounded-2xl p-4 cursor-pointer transition-all duration-150",
                  "flex items-start gap-4",
                  selected?.id === job.id
                    ? "border-navy-500 shadow-navy ring-1 ring-navy-500/20"
                    : "border-cream-300 hover:border-navy-200 hover:shadow-md"
                )}
              >
                <div className="w-12 h-12 rounded-xl border border-cream-200 bg-cream-50 flex items-center justify-center text-2xl flex-shrink-0">
                  {job.company_logo}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display font-semibold text-ink-800 text-sm leading-snug">{job.title}</h3>
                      <p className="text-xs text-ink-500 mt-0.5">{job.company}</p>
                    </div>
                    <span className={cn("hs-badge text-xs flex-shrink-0 mt-0.5", matchBadgeClass(job.match_score))}>
                      {job.match_score}% match
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-2 flex-wrap">
                    <span className="flex items-center gap-1 text-2xs text-ink-400"><MapPin size={10} />{job.location}</span>
                    <span className="flex items-center gap-1 text-2xs text-ink-400"><Clock size={10} />{job.type}</span>
                    <span className="flex items-center gap-1 text-2xs text-ink-400"><DollarSign size={10} />{job.salary_range}</span>
                  </div>
                  <div className="flex gap-1.5 mt-2.5 flex-wrap">
                    {job.tags.map((t) => (
                      <span key={t} className="px-2.5 py-0.5 rounded-full bg-cream-100 border border-cream-200 text-2xs text-ink-500 font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {!filtered.length && (
              <div className="text-center py-16 text-ink-400">
                <Search size={32} className="mx-auto mb-3 opacity-40" />
                <p className="font-display text-base font-semibold">No jobs found</p>
                <p className="text-sm mt-1">Try adjusting your filters or search term</p>
              </div>
            )}
          </div>
        </div>

        {/* Detail panel */}
        <div className="sticky top-6">
          <Card>
            {!selected ? (
              <div className="py-14 text-center text-ink-400">
                <div className="text-4xl mb-3">💼</div>
                <p className="font-display font-semibold text-base text-ink-600">Select a role</p>
                <p className="text-sm mt-1 text-ink-400">Click any listing to see your AI fit analysis</p>
              </div>
            ) : (
              <>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-14 h-14 rounded-xl border border-cream-200 bg-cream-50 flex items-center justify-center text-3xl flex-shrink-0">
                    {selected.company_logo}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-ink-800 leading-snug">{selected.title}</h3>
                    <p className="text-sm text-ink-500 mt-0.5">{selected.company} · {selected.location}</p>
                  </div>
                </div>

                <div className={cn("hs-badge text-base px-4 py-2 mb-4", matchBadgeClass(selected.match_score))}>
                  {selected.match_score}% match with your profile
                </div>

                <p className="text-sm text-ink-600 leading-relaxed mb-5">{selected.description}</p>

                <div className="mb-4">
                  <p className="hs-label mb-2.5">Required Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.tags.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full bg-navy-50 text-navy-500 border border-navy-200 text-xs font-semibold">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <p className="hs-label mb-2.5">Your Fit Breakdown</p>
                  {selected.fit_breakdown.map((b) => (
                    <ProgressBar key={b.label} label={b.label} value={b.value} color="#1e3a5f" size="sm" />
                  ))}
                </div>

                <div className="bg-cream-50 rounded-xl p-4 border border-cream-200 mb-4">
                  <p className="text-2xs text-ink-400 mb-1 font-semibold uppercase tracking-widest">Compensation</p>
                  <p className="font-display font-bold text-ink-800 text-lg">{selected.salary_range}</p>
                  <p className="text-xs text-ink-400 mt-0.5">{selected.level} · {selected.type}</p>
                </div>

                <div className="flex gap-2.5">
                  <button
                    onClick={() => handleApply(selected)}
                    className="hs-btn-green flex-1 text-sm py-2.5 flex items-center justify-center gap-2"
                  >
                    Apply now <ArrowRight size={14} />
                  </button>
                  <button className="hs-btn-outline px-3.5 py-2.5">
                    <Bookmark size={15} />
                  </button>
                </div>
              </>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
