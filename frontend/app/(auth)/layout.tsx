import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cream-100 flex">
      {/* Left panel - branding */}
      <div className="hidden lg:flex lg:w-[45%] bg-navy-gradient flex-col justify-between p-12 relative overflow-hidden">
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-grid bg-grid-md opacity-10 pointer-events-none" />
        {/* Glow */}
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500 rounded-full opacity-10 blur-3xl" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-green">
            <span className="font-display font-bold text-white text-lg">H</span>
          </div>
          <span className="font-display font-bold text-white text-xl">HireSense AI</span>
        </div>

        {/* Quote */}
        <div className="relative z-10">
          <blockquote className="font-display text-2xl font-medium text-white leading-snug mb-6">
            "The right tool at the right moment can unlock a career entirely."
          </blockquote>
          <p className="text-navy-300 text-sm">
            Join 50,000+ professionals who use HireSense to land better roles, faster.
          </p>

          {/* Feature list */}
          <div className="mt-10 space-y-4">
            {[
              "AI-powered resume scoring & analysis",
              "Smart job matching against 10,000+ roles",
              "Personalised skill gap roadmap",
              "ATS-optimised resume builder",
            ].map((f) => (
              <div key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
                <span className="text-navy-200 text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom avatars */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex -space-x-2">
            {["AJ", "PS", "RM", "SI"].map((i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-navy-400 border-2 border-navy-500 flex items-center justify-center text-xs font-display font-bold text-white">
                {i}
              </div>
            ))}
          </div>
          <p className="text-navy-300 text-xs">+49,000 professionals onboard</p>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-navy-gradient flex items-center justify-center">
              <span className="font-display font-bold text-white text-sm">H</span>
            </div>
            <span className="font-display font-bold text-navy-500 text-lg">HireSense AI</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
