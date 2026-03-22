"use client";
import { useState } from "react";
import { Download, Save } from "lucide-react";
import { Card, Input, Textarea, Badge } from "@/components/ui";
// import { builderApi } from "@/lib/api";  // TODO: replace mock

const DEFAULT: {
  name: string; title: string; email: string; phone: string;
  linkedin: string; summary: string; skills: string[];
} = {
  name: "Alex Johnson",
  title: "Software Engineer",
  email: "alex@email.com",
  phone: "+91 98765 43210",
  linkedin: "linkedin.com/in/alexjohnson",
  summary: "Results-driven Software Engineer with 5+ years building scalable web applications. Expert in React, Node.js, and cloud architecture. Delivered products used by 2M+ users.",
  skills: ["React", "TypeScript", "Node.js", "Python", "AWS", "Docker", "PostgreSQL", "GraphQL"],
};

export default function BuilderPage() {
  const [d, setD] = useState(DEFAULT);
  const set = (k: keyof typeof d) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setD((p) => ({ ...p, [k]: e.target.value }));

  const handleDownload = () => {
    // TODO: Call builderApi.generate(d) → get PDF URL → window.open(url)
    alert("In production: calls POST /api/v1/builder/generate and downloads a PDF.");
  };

  const handleSave = () => {
    // TODO: Call builderApi.save(d)
    alert("Draft saved! In production: calls POST /api/v1/builder/save");
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-ink-800 mb-1">Resume Builder</h2>
        <p className="text-sm text-ink-500">Live preview updates as you type. Download a polished ATS-optimised PDF.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Form */}
        <div className="space-y-4">
          <Card>
            <h3 className="font-display font-semibold text-ink-800 mb-4">Personal Information</h3>
            <div className="grid grid-cols-2 gap-3">
              <Input label="Full Name" value={d.name} onChange={set("name")} placeholder="Alex Johnson" />
              <Input label="Job Title" value={d.title} onChange={set("title")} placeholder="Software Engineer" />
              <Input label="Email" type="email" value={d.email} onChange={set("email")} placeholder="you@email.com" />
              <Input label="Phone" value={d.phone} onChange={set("phone")} placeholder="+91 98765 43210" />
            </div>
            <div className="mt-3">
              <Input label="LinkedIn / Portfolio" value={d.linkedin} onChange={set("linkedin")} placeholder="linkedin.com/in/you" />
            </div>
          </Card>

          <Card>
            <h3 className="font-display font-semibold text-ink-800 mb-4">Professional Summary</h3>
            <Textarea
              rows={4}
              value={d.summary}
              onChange={set("summary")}
              placeholder="Write a punchy 2–3 line summary of your experience and impact…"
            />
          </Card>

          <Card>
            <h3 className="font-display font-semibold text-ink-800 mb-3">Key Skills</h3>
            <p className="text-xs text-ink-400 mb-3">Comma-separated list of your top skills</p>
            <input
              className="hs-input"
              value={d.skills.join(", ")}
              onChange={(e) =>
                setD((p) => ({ ...p, skills: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) }))
              }
              placeholder="React, TypeScript, AWS, Docker…"
            />
            <div className="flex flex-wrap gap-2 mt-3">
              {d.skills.map((s) => (
                <Badge key={s} variant="navy">{s}</Badge>
              ))}
            </div>
          </Card>

          <div className="flex gap-3">
            <button onClick={handleSave} className="hs-btn-outline text-sm px-5 py-2.5 flex items-center gap-2">
              <Save size={14} /> Save Draft
            </button>
            <button onClick={handleDownload} className="hs-btn-green text-sm px-6 py-2.5 flex items-center gap-2">
              <Download size={14} /> Download PDF
            </button>
          </div>
        </div>

        {/* Live preview */}
        <div className="sticky top-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs text-ink-400 uppercase tracking-widest font-semibold">Live Preview</p>
            <div className="flex gap-2">
              <Badge variant="green">✓ ATS Optimised</Badge>
              <Badge variant="navy">94 / 100</Badge>
            </div>
          </div>

          {/* A4-ish resume card */}
          <div className="bg-white border border-cream-300 rounded-2xl p-8 shadow-md" style={{ fontFamily: "Georgia, serif", color: "#141217" }}>
            {/* Header */}
            <div className="mb-4">
              <h1 style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: "1.6rem", fontWeight: 700, marginBottom: "3px" }}>
                {d.name || "Your Name"}
              </h1>
              <p style={{ fontSize: ".9rem", color: "#5d5b5f", marginBottom: "8px" }}>{d.title}</p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", fontSize: ".72rem", color: "#9e9b94" }}>
                {d.email && <span>{d.email}</span>}
                {d.phone && <span>· {d.phone}</span>}
                {d.linkedin && <span>· {d.linkedin}</span>}
              </div>
            </div>

            <div style={{ height: "2px", background: "#1e3a5f", borderRadius: "2px", margin: "14px 0" }} />

            {/* Summary */}
            <div className="mb-4">
              <p style={{ fontSize: ".62rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".12em", color: "#1e3a5f", marginBottom: "6px" }}>
                Professional Summary
              </p>
              <p style={{ fontSize: ".78rem", lineHeight: 1.65, color: "#27252a" }}>{d.summary}</p>
            </div>

            <div style={{ height: "1px", background: "#ede6d8", margin: "12px 0" }} />

            {/* Experience */}
            <div className="mb-4">
              <p style={{ fontSize: ".62rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".12em", color: "#1e3a5f", marginBottom: "8px" }}>
                Experience
              </p>
              <div style={{ marginBottom: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "2px" }}>
                  <strong style={{ fontSize: ".82rem" }}>Senior Software Engineer</strong>
                  <span style={{ fontSize: ".7rem", color: "#9e9b94" }}>2022 – Present</span>
                </div>
                <p style={{ fontSize: ".74rem", color: "#7e7c80", marginBottom: "5px" }}>TechCorp Inc. · San Francisco, CA</p>
                <ul style={{ fontSize: ".72rem", paddingLeft: "16px", lineHeight: 1.75, color: "#403e42" }}>
                  <li>Led migration to microservices, reducing latency by 40%</li>
                  <li>Built analytics dashboard serving 2M+ daily active users</li>
                  <li>Mentored team of 4 junior engineers across 3 product lines</li>
                </ul>
              </div>
            </div>

            <div style={{ height: "1px", background: "#ede6d8", margin: "12px 0" }} />

            {/* Skills */}
            <div className="mb-4">
              <p style={{ fontSize: ".62rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".12em", color: "#1e3a5f", marginBottom: "8px" }}>
                Skills
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {d.skills.map((s) => (
                  <span key={s} style={{ fontSize: ".68rem", background: "#f5f1ea", padding: "2px 9px", borderRadius: "4px", color: "#403e42" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ height: "1px", background: "#ede6d8", margin: "12px 0" }} />

            {/* Education */}
            <div>
              <p style={{ fontSize: ".62rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".12em", color: "#1e3a5f", marginBottom: "6px" }}>
                Education
              </p>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <strong style={{ fontSize: ".82rem" }}>B.E. Computer Engineering</strong>
                  <p style={{ fontSize: ".74rem", color: "#7e7c80" }}>Mumbai University</p>
                </div>
                <span style={{ fontSize: ".7rem", color: "#9e9b94" }}>2019</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
