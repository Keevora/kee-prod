import { ArrowRight, Shield } from "lucide-react";
import { KeevorLogo } from "./KeevorLogo";
import { useNavigate } from "react-router";

export function CTASection() {
  const navigate = useNavigate();
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 bg-gradient-to-br from-[#0d1b3e] via-[#1a3a6b] to-[#0d2a3e] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#3cbfb0]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#2563a8]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-[#3cbfb0]/20 rounded-full blur-xl" />
            <KeevorLogo size={70} />
          </div>
        </div>

        <div className="inline-flex items-center gap-2 bg-[#3cbfb0]/15 border border-[#3cbfb0]/30 rounded-full px-4 py-1.5 mb-6">
          <Shield size={14} className="text-[#3cbfb0]" />
          <span className="text-[#3cbfb0] text-sm font-semibold">Start for Free Today</span>
        </div>

        <h2 className="text-white mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 800, lineHeight: 1.15 }}>
          Your Legacy Deserves{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3cbfb0] to-[#5dd5c7]">
            More Than a Filing Cabinet
          </span>
        </h2>

        <p className="text-[#8fa3be] text-lg leading-relaxed max-w-2xl mx-auto mb-10">
          Join 50,000+ families who've taken control of their digital legacy with Keevora.
          Start free, upgrade when you're ready, and rest easy knowing your loved ones are protected.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <button
            onClick={() => navigate("/onboarding")}
            className="flex items-center justify-center gap-2 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white px-10 py-4 rounded-xl font-semibold text-base transition-all duration-200 shadow-xl shadow-[#3cbfb0]/25 cursor-pointer border-none"
          >
            Start Free — No Credit Card
            <ArrowRight size={18} />
          </button>
          <button
            onClick={() => handleScroll("#features")}
            className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 px-10 py-4 rounded-xl font-semibold text-base transition-all duration-200 cursor-pointer"
          >
            Explore All Features
          </button>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-[#8fa3be] text-sm">
          {[
            "✓ Free forever plan",
            "✓ 14-day trial on paid plans",
            "✓ Cancel anytime",
            "✓ SOC 2 Certified",
            "✓ GDPR Compliant",
          ].map((item) => (
            <span key={item} className="flex items-center gap-1">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}