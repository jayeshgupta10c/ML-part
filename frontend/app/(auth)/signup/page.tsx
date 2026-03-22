"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { Input, Select } from "@/components/ui";
import { cn } from "@/lib/utils";
// import { authApi } from "@/lib/api";  // TODO: uncomment when backend ready

const ROLE_OPTIONS = [
  { value: "job_seeker",   label: "Job Seeker" },
  { value: "recruiter",    label: "Recruiter / HR" },
  { value: "career_coach", label: "Career Coach" },
  { value: "student",      label: "Student" },
];

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "", role: "job_seeker" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // ── TODO: Replace mock with real API call ──────────────────────
      // const res = await authApi.signup({
      //   first_name: form.firstName,
      //   last_name: form.lastName,
      //   email: form.email,
      //   password: form.password,
      //   role: form.role,
      // });
      // localStorage.setItem("hs_access_token", res.access_token);
      // localStorage.setItem("hs_user", JSON.stringify(res.user));
      // ──────────────────────────────────────────────────────────────
      await new Promise((r) => setTimeout(r, 900)); // remove when real
      router.push("/upload"); // Send new users straight to upload
    } catch (err: any) {
      setError(err?.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-ink-800 mb-2">Create your account</h1>
        <p className="text-ink-500 text-sm">Start analyzing your career potential — completely free.</p>
      </div>

      {/* Social */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {[{ icon: "🔵", label: "Google" }, { icon: "⚫", label: "GitHub" }].map((s) => (
          <button key={s.label} className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-cream-300 bg-white hover:border-navy-300 hover:bg-cream-50 text-sm font-semibold text-ink-700 transition-all">
            <span>{s.icon}</span> {s.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 h-px bg-cream-300" />
        <span className="text-xs text-ink-400">or register with email</span>
        <div className="flex-1 h-px bg-cream-300" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Input label="First name" placeholder="Alex" value={form.firstName} onChange={set("firstName")} required />
          <Input label="Last name" placeholder="Johnson" value={form.lastName} onChange={set("lastName")} required />
        </div>

        <Input
          label="Email address"
          type="email"
          placeholder="you@company.com"
          value={form.email}
          onChange={set("email")}
          required
          autoComplete="email"
        />

        <div>
          <label className="hs-label">Password</label>
          <div className="relative">
            <input
              type={showPw ? "text" : "password"}
              className="hs-input pr-10"
              placeholder="Minimum 8 characters"
              value={form.password}
              onChange={set("password")}
              minLength={8}
              required
            />
            <button type="button" onClick={() => setShowPw((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600 transition-colors">
              {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>

        <Select
          label="I am a"
          value={form.role}
          onChange={set("role")}
          options={ROLE_OPTIONS}
        />

        {error && (
          <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">{error}</div>
        )}

        <button
          type="submit"
          disabled={loading}
          className={cn(
            "w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-semibold text-sm transition-all mt-2",
            "bg-navy-500 text-white hover:bg-navy-600 shadow-navy",
            "disabled:opacity-60 disabled:cursor-not-allowed"
          )}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Creating account…
            </span>
          ) : (
            <>Create account <ArrowRight size={16} /></>
          )}
        </button>

        <p className="text-2xs text-ink-400 text-center">
          By signing up you agree to our{" "}
          <a href="#" className="text-navy-500 hover:underline">Terms of Service</a> and{" "}
          <a href="#" className="text-navy-500 hover:underline">Privacy Policy</a>.
        </p>
      </form>

      <p className="text-center text-sm text-ink-500 mt-5">
        Already have an account?{" "}
        <Link href="/login" className="text-navy-500 font-semibold hover:text-navy-700 transition-colors">Sign in</Link>
      </p>
    </div>
  );
}
