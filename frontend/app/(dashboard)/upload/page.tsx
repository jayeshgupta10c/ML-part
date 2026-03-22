"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Upload, FileText, X, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui";
import { cn } from "@/lib/utils";
// import { resumeApi } from "@/lib/api";  // TODO: uncomment when backend ready

const TIPS = [
  { icon: "✅", text: "Use a single-column layout for best ATS compatibility" },
  { icon: "✅", text: "Include keywords directly from job descriptions you're targeting" },
  { icon: "✅", text: "Quantify every achievement with real numbers (%, $, time saved)" },
  { icon: "✅", text: "Keep it to 1–2 pages — recruiters spend avg 7 seconds on first read" },
  { icon: "⚠️", text: "Avoid tables, columns, headers/footers — ATS can't read them" },
  { icon: "⚠️", text: "Don't use images or logos — they confuse parsing engines" },
];

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File | null) => {
    if (!f) return;
    const allowed = [".pdf", ".docx", ".doc"];
    const ext = "." + f.name.split(".").pop()?.toLowerCase();
    if (!allowed.includes(ext)) {
      alert("Please upload a PDF, DOCX, or DOC file.");
      return;
    }
    if (f.size > 10 * 1024 * 1024) {
      alert("File size must be under 10 MB.");
      return;
    }
    setFile(f);
    setStatus("uploading");
    setProgress(0);

    // TODO: Replace mock progress with real API upload
    // resumeApi.upload(f, (pct) => setProgress(pct))
    //   .then(() => setStatus("done"))
    //   .catch(() => setStatus("error"));
    let p = 0;
    const t = setInterval(() => {
      p += Math.random() * 12;
      if (p >= 100) { p = 100; clearInterval(t); setStatus("done"); }
      setProgress(Math.min(p, 100));
    }, 150);
  };

  const reset = () => { setFile(null); setProgress(0); setStatus("idle"); };

  const sizeStr = file ? (file.size / 1024 / 1024).toFixed(2) + " MB" : "";

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-ink-800 mb-1">Upload Your Resume</h2>
        <p className="text-sm text-ink-500">We'll run a deep AI analysis in under 30 seconds.</p>
      </div>

      {/* Drop zone */}
      {status === "idle" && (
        <div
          className={cn(
            "border-2 border-dashed rounded-2xl py-16 px-8 text-center cursor-pointer transition-all duration-200",
            dragOver
              ? "border-navy-400 bg-navy-50"
              : "border-cream-300 bg-white hover:border-navy-300 hover:bg-cream-50"
          )}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
          onClick={() => inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.docx,.doc"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          />
          <div className={cn(
            "w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-colors",
            dragOver ? "bg-navy-100 text-navy-500" : "bg-cream-100 text-ink-400"
          )}>
            <Upload size={28} />
          </div>
          <h3 className="font-display text-xl font-semibold text-ink-700 mb-2">
            {dragOver ? "Drop it here!" : "Drag & drop your resume"}
          </h3>
          <p className="text-sm text-ink-400 mb-6">
            Supports <strong className="text-ink-600">PDF, DOCX, DOC</strong> · Maximum 10 MB
          </p>
          <button
            className="hs-btn-primary text-sm px-6 py-2.5"
            onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}
          >
            Browse files
          </button>
        </div>
      )}

      {/* File card */}
      {file && (
        <Card className="border-cream-300">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0">
              <FileText size={22} className="text-red-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-ink-800 truncate">{file.name}</p>
              <p className="text-xs text-ink-400 mt-0.5">
                {sizeStr} · {file.name.split(".").pop()?.toUpperCase()}
              </p>

              {status === "uploading" && (
                <div className="mt-3">
                  <div className="h-1.5 bg-cream-200 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-navy-gradient transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-2xs text-ink-400 mt-1.5">{Math.round(progress)}% — Uploading & parsing…</p>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3">
              {status === "uploading" && (
                <span className="text-xs font-semibold text-navy-500 bg-navy-50 px-3 py-1 rounded-full border border-navy-200">
                  Uploading…
                </span>
              )}
              {status === "done" && (
                <div className="flex items-center gap-1.5 text-emerald-600 text-sm font-semibold">
                  <CheckCircle2 size={16} />
                  Complete
                </div>
              )}
              {status === "error" && (
                <div className="flex items-center gap-1.5 text-red-500 text-sm font-semibold">
                  <AlertCircle size={16} />
                  Failed
                </div>
              )}
              <button
                onClick={reset}
                className="p-1.5 rounded-lg text-ink-400 hover:text-ink-700 hover:bg-cream-100 transition-all"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {status === "done" && (
            <div className="mt-5 pt-5 border-t border-cream-200 flex items-center gap-3">
              <button
                onClick={() => router.push("/analysis")}
                className="hs-btn-primary text-sm px-6 py-2.5 flex items-center gap-2"
              >
                Analyze with AI <ArrowRight size={15} />
              </button>
              <button onClick={reset} className="hs-btn-outline text-sm px-5 py-2.5">
                Upload different file
              </button>
            </div>
          )}
        </Card>
      )}

      {/* Tips */}
      <Card>
        <h3 className="font-display text-base font-semibold text-ink-800 mb-4">Tips for the best results</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {TIPS.map((t, i) => (
            <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-cream-50">
              <span className="text-sm flex-shrink-0 mt-0.5">{t.icon}</span>
              <span className="text-xs text-ink-600 leading-relaxed">{t.text}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
