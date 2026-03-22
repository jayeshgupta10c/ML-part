"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowRight, Mail, Lock } from "lucide-react";
import { Input } from "@/components/ui";
import { cn } from "@/lib/utils";
// import { authApi } from "@/lib/api";  // TODO: uncomment when backend is ready

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // ── TODO: Replace mock with real API call ──────────────────────
      // const res = await authApi.login(email, password);
      // localStorage.setItem("hs_access_token", res.access_token);
      // localStorage.setItem("hs_user", JSON.stringify(res.user));
      // ──────────────────────────────────────────────────────────────
      await new Promise((r) => setTimeout(r, 800)); // remove when real
      router.push("/dashboard");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-ink-800 mb-2">Welcome back</h1>
        <p className="text-ink-500 text-sm">Sign in to your HireSense account to continue your career journey.</p>
      </div>

      {/* Social auth */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {[
          { icon: "🔵", label: "Google" },
          { icon: "⚫", label: "GitHub" },
        ].map((s) => (
          <button key={s.label} className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-cream-300 bg-white hover:border-navy-300 hover:bg-cream-50 text-sm font-semibold text-ink-700 transition-all">
            <span>{s.icon}</span> Continue with {s.label}
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 h-px bg-cream-300" />
        <span className="text-xs text-ink-400 font-body">or sign in with email</span>
        <div className="flex-1 h-px bg-cream-300" />
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email address"
          type="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          leftIcon={<Mail size={15} />}
          required
          autoComplete="email"
        />

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="hs-label">Password</label>
            <a href="#" className="text-xs text-navy-500 hover:text-navy-700 font-semibold transition-colors">Forgot password?</a>
          </div>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400">
              <Lock size={15} />
            </div>
            <input
              type={showPw ? "text" : "password"}
              className="hs-input pl-10 pr-10"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
            <button type="button" onClick={() => setShowPw((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600 transition-colors">
              {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>

        {error && (
          <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className={cn(
            "w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-semibold text-sm transition-all",
            "bg-navy-500 text-white hover:bg-navy-600 shadow-navy",
            "disabled:opacity-60 disabled:cursor-not-allowed"
          )}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Signing in…
            </span>
          ) : (
            <>Sign in <ArrowRight size={16} /></>
          )}
        </button>
      </form>

      <p className="text-center text-sm text-ink-500 mt-6">
        Don't have an account?{" "}
        <Link href="/signup" className="text-navy-500 font-semibold hover:text-navy-700 transition-colors">
          Create one free
        </Link>
      </p>
    </div>
  );
}
