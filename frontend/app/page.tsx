// app/page.tsx
// The root URL "/" renders this page directly.
// The (landing) route group folder exists only for layout isolation — 
// the actual landing content lives here to avoid circular imports.

import Link from "next/link";
import { ArrowRight, CheckCircle2, Zap, Target, BarChart3, Wrench, FileText, Trophy } from "lucide-react";

export default function HomePage() {
  const features = [
    { icon: <Zap size={22} />, title: "AI Resume Analysis", desc: "Deep semantic scoring against ATS systems. Real feedback, not generic suggestions.", color: "text-navy-500", bg: "bg-navy-50" },
    { icon: <Target size={22} />, title: "Job Match Scoring", desc: "Instant match percentages against live listings — know your fit before you apply.", color: "text-emerald-600", bg: "bg-emerald-50" },
    { icon: <BarChart3 size={22} />, title: "Analytical Insights", desc: "Visual breakdowns of confidence, communication, creativity and teamwork traits.", color: "text-amber-600", bg: "bg-amber-50" },
    { icon: <Wrench size={22} />, title: "Skill Gap Detection", desc: "Pinpoint exactly what's missing and get a personalised learning roadmap.", color: "text-purple-600", bg: "bg-purple-50" },
    { icon: <FileText size={22} />, title: "AI Resume Builder", desc: "Build ATS-optimised resumes with smart suggestions tailored to each role.", color: "text-navy-500", bg: "bg-navy-50" },
    { icon: <Trophy size={22} />, title: "Gamified Progress", desc: "Earn XP, unlock badges, and watch your career profile grow over time.", color: "text-emerald-600", bg: "bg-emerald-50" },
  ];

  const steps = [
    { n: "01", title: "Upload your resume", desc: "Drop your PDF or DOCX. Our AI parses every section and builds your complete profile in seconds." },
    { n: "02", title: "Get your AI report", desc: "We compare you against top roles, ATS filters, and real hiring patterns — generating a full intelligence report." },
    { n: "03", title: "Land the interview", desc: "Apply smarter: targeted insights, a polished resume, and a clear action plan tailored to your goals." },
  ];

  const stats = [
    { v: "50K+", l: "Professionals" },
    { v: "94%",  l: "Match Accuracy" },
    { v: "2.3×", l: "More Interviews" },
    { v: "<30s", l: "Analysis Time" },
  ];

  const testimonials = [
    { name: "Priya Sharma",  role: "Product Manager, Zomato",  quote: "HireSense showed me exactly why I wasn't getting callbacks. Fixed two skill gaps and got three interviews in a week.", av: "PS" },
    { name: "Rahul Mehta",   role: "SWE, Stripe",              quote: "The ATS score feature is insane. I went from 62% to 94% compatibility just by following the suggestions.", av: "RM" },
    { name: "Sneha Iyer",    role: "Data Analyst, Flipkart",   quote: "Finally a career tool that doesn't feel generic. The trait analysis actually told me something meaningful.", av: "SI" },
  ];

  return (
    <div className="min-h-screen bg-cream-100 font-body">

      {/* ── Nav ── */}
      <nav className="sticky top-0 z-50 glass border-b border-cream-300">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-navy-gradient flex items-center justify-center shadow-navy">
              <span className="font-display font-bold text-white text-sm">H</span>
            </div>
            <span className="font-display font-bold text-navy-500 text-lg">HireSense</span>
          </div>
          <div className="hidden md:flex items-center gap-1">
            {["Features", "How it Works", "Pricing"].map((l) => (
              <button key={l} className="px-4 py-2 rounded-lg text-sm text-ink-500 hover:text-ink-800 hover:bg-cream-200 transition-all font-medium font-body">
                {l}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-semibold text-ink-600 hover:text-navy-500 transition-colors px-4 py-2 font-body">
              Sign in
            </Link>
            <Link href="/signup" className="hs-btn-primary text-sm rounded-xl flex items-center gap-2">
              Get started free <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-20 pb-24 bg-grid bg-grid-md">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-30 blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none bg-navy-100" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-40 blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none bg-emerald-50" />
        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 text-sm font-semibold mb-8 font-body">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse-slow" />
            AI-Powered Career Intelligence
          </div>
          <h1 className="font-display font-bold text-ink-800 leading-tight mb-6 max-w-4xl mx-auto" style={{ fontSize: "clamp(2.2rem, 6vw, 4.2rem)" }}>
            Your career,{" "}
            <em className="not-italic text-navy-500">decoded</em> by AI.
            <br />
            <span className="text-emerald-600">Land the role</span> you deserve.
          </h1>
          <p className="text-lg text-ink-500 max-w-xl mx-auto mb-10 leading-relaxed font-body">
            HireSense analyses your resume against real job listings, surfaces skill gaps, scores your fit, and guides every next step — intelligently.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
            <Link href="/signup" className="hs-btn-primary px-8 py-4 text-base rounded-2xl flex items-center gap-2.5 justify-center shadow-navy">
              Analyse my resume free <ArrowRight size={18} />
            </Link>
            <Link href="/login" className="hs-btn-outline px-8 py-4 text-base rounded-2xl justify-center">
              View live demo
            </Link>
          </div>
          <p className="text-xs text-ink-400 font-body mb-14">No credit card required · Results in under 30 seconds</p>

          {/* Preview card */}
          <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-cream-300 shadow-xl p-4">
            <div className="flex items-center gap-2 mb-4">
              {["#ef4444","#f59e0b","#22c55e"].map(c=><div key={c} className="w-3 h-3 rounded-full" style={{background:c}}/>)}
              <div className="flex-1 mx-3 h-6 rounded-md bg-cream-100 flex items-center px-3">
                <span className="text-ink-400" style={{fontSize:"0.65rem"}}>app.hiresense.ai/dashboard</span>
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"160px 1fr",gap:"12px",height:"280px",textAlign:"left"}}>
              <div className="bg-cream-50 rounded-xl p-3 flex flex-col gap-1">
                <div className="flex items-center gap-2 mb-3 px-1">
                  <div className="w-6 h-6 rounded-md bg-navy-500 flex items-center justify-center">
                    <span className="text-white font-display font-bold" style={{fontSize:"0.7rem"}}>H</span>
                  </div>
                  <span className="font-display font-bold text-navy-500" style={{fontSize:"0.75rem"}}>HireSense</span>
                </div>
                {["📊 Overview","📤 Resume","🎯 Analysis","💼 Jobs","📈 Insights","🔧 Skills"].map((item,i)=>(
                  <div key={item} className={`px-2.5 py-1.5 rounded-lg font-body font-medium flex items-center gap-1.5 ${i===0?"bg-navy-50 text-navy-500":"text-ink-400"}`} style={{fontSize:"0.7rem"}}>{item}</div>
                ))}
              </div>
              <div className="flex flex-col gap-2.5">
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"8px"}}>
                  {[["87%","Match Score","#1e3a5f"],["12","Applied","#10b981"],["94","ATS Score","#f59e0b"]].map(([v,l,c])=>(
                    <div key={l} className="bg-white border border-cream-200 rounded-xl p-3">
                      <div className="font-display font-bold text-xl" style={{color:c}}>{v}</div>
                      <div className="text-ink-400 font-body mt-0.5" style={{fontSize:"0.65rem"}}>{l}</div>
                    </div>
                  ))}
                </div>
                <div className="flex-1 bg-white border border-cream-200 rounded-xl p-3 flex items-end gap-1.5 overflow-hidden">
                  {[40,62,52,80,66,92,75].map((h,i)=>(
                    <div key={i} className="flex-1 flex flex-col gap-1 items-center">
                      <div className="w-full rounded-t" style={{height:`${h}%`,background:"#1e3a5f",opacity:0.8}}/>
                      <div className="w-full rounded-t" style={{height:`${h*0.45}%`,background:"rgba(16,185,129,0.4)"}}/>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="border-y border-cream-300 bg-white py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(s=>(
            <div key={s.l} className="text-center">
              <div className="font-display text-4xl font-bold text-navy-500 mb-1">{s.v}</div>
              <div className="text-sm text-ink-500 font-body">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-50 border border-navy-200 text-navy-500 text-sm font-semibold mb-5 font-body">Core Features</span>
            <h2 className="font-display text-4xl font-bold text-ink-800 mb-4">Everything to land your dream role</h2>
            <p className="text-ink-500 max-w-xl mx-auto text-base leading-relaxed font-body">A complete career intelligence toolkit — built for serious job seekers who want results, not noise.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(f=>(
              <div key={f.title} className="bg-white rounded-2xl border border-cream-300 p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                <div className={`w-11 h-11 rounded-xl ${f.bg} ${f.color} flex items-center justify-center mb-4`}>{f.icon}</div>
                <h3 className="font-display text-lg font-semibold text-ink-800 mb-2">{f.title}</h3>
                <p className="text-sm text-ink-500 leading-relaxed font-body">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-24 bg-navy-500">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-emerald-300 text-sm font-semibold mb-5 font-body">How it Works</span>
            <h2 className="font-display text-4xl font-bold text-white mb-4">Three steps to your next opportunity</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map(s=>(
              <div key={s.n} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-5">
                  <span className="font-display text-xl font-bold text-emerald-400">{s.n}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-white mb-3">{s.title}</h3>
                <p className="text-sm text-navy-200 leading-relaxed font-body">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-ink-800 mb-4">Real people. Real results.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(t=>(
              <div key={t.name} className="bg-cream-50 border border-cream-300 rounded-2xl p-6">
                <p className="text-ink-700 leading-relaxed mb-5 text-sm font-display italic">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-navy-500 flex items-center justify-center text-white font-display font-bold text-sm">{t.av}</div>
                  <div>
                    <p className="text-sm font-semibold text-ink-800 font-body">{t.name}</p>
                    <p className="text-xs text-ink-400 font-body">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-cream-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-navy-500 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-grid bg-grid-md pointer-events-none" />
            <div className="relative z-10">
              <h2 className="font-display font-bold text-white mb-5" style={{fontSize:"clamp(1.5rem,3vw,2.5rem)"}}>Ready to transform your job search?</h2>
              <p className="text-navy-200 text-base mb-10 max-w-md mx-auto font-body">Join 50,000+ professionals who&apos;ve landed better roles with HireSense AI.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/signup" className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-8 py-4 rounded-2xl transition-all text-base shadow-green font-body">
                  Start for free <ArrowRight size={18} />
                </Link>
                <Link href="/login" className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-8 py-4 rounded-2xl transition-all text-base font-body">
                  View demo
                </Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8 flex-wrap">
                {["No credit card needed","Setup in 2 minutes","Cancel anytime"].map(t=>(
                  <div key={t} className="flex items-center gap-2 text-navy-200 text-sm font-body">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-navy-800 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-emerald-500 flex items-center justify-center">
              <span className="font-display font-bold text-white text-xs">H</span>
            </div>
            <span className="font-display font-bold text-white">HireSense AI</span>
          </div>
          <p className="text-navy-400 text-sm font-body">&copy; 2025 HireSense AI. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {["Privacy","Terms","Contact"].map(l=>(
              <a key={l} href="#" className="text-navy-400 hover:text-white text-sm transition-colors font-body">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
