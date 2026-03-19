import { Shield, ArrowRight, Play, CheckCircle } from "lucide-react";
import { KeevorLogo } from "./KeevorLogo";
import { useNavigate } from "react-router";

const highlights = [
  "AES-256 Military-Grade Encryption",
  "Trusted by 50,000+ families",
  "Zero-knowledge architecture",
];

export function HeroSection() {
  const navigate = useNavigate();
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1b3e] via-[#1a3a6b] to-[#0d2a3e]" />
      {/* Decorative orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#3cbfb0]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-[#2563a8]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1a3a6b]/20 rounded-full blur-3xl pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(#3cbfb0 1px, transparent 1px), linear-gradient(90deg, #3cbfb0 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#3cbfb0]/15 border border-[#3cbfb0]/30 rounded-full px-4 py-1.5 mb-8">
              <Shield size={14} className="text-[#3cbfb0]" />
              <span className="text-[#3cbfb0] text-sm font-medium">Your Digital Legacy, Secured</span>
            </div>

            <h1 className="text-white mb-6" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 800, lineHeight: 1.1 }}>
              Keep What
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3cbfb0] to-[#5dd5c7]">
                Matters.
              </span>
              <br />
              Forever.
            </h1>

            <p className="text-[#8fa3be] text-lg leading-relaxed mb-8 max-w-lg">
              Keevora is the most trusted digital legacy vault. Store your most important
              documents, passwords, memories, and messages — securely encrypted and
              accessible only to those you choose.
            </p>

            {/* Highlights */}
            <div className="flex flex-col gap-2.5 mb-10">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle size={16} className="text-[#3cbfb0] flex-shrink-0" />
                  <span className="text-[#d0d8e4] text-sm">{item}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate("/onboarding")}
                className="flex items-center justify-center gap-2 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 shadow-xl shadow-[#3cbfb0]/25 cursor-pointer border-none"
              >
                Start Free Trial
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => handleScroll("#how-it-works")}
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 cursor-pointer"
              >
                <Play size={16} className="text-[#3cbfb0]" />
                See How It Works
              </button>
            </div>

            {/* Social proof */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1579171817110-e4aa2d543305?w=40&h=40&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1760462488320-ec9512f924bd?w=40&h=40&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1771323994315-afc8dea2ca6b?w=40&h=40&fit=crop&crop=face",
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="User"
                    className="w-8 h-8 rounded-full border-2 border-[#0d1b3e] object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 text-[#3cbfb0]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[#8fa3be] text-xs mt-0.5">Trusted by 50,000+ families worldwide</p>
              </div>
            </div>
          </div>

          {/* Right — Visual */}
          <div className="hidden lg:flex justify-center items-center relative">
            {/* Main card */}
            <div className="relative bg-gradient-to-br from-[#1a3a6b]/80 to-[#0d1b3e]/90 backdrop-blur-sm border border-white/10 rounded-2xl p-8 w-full max-w-md shadow-2xl">
              {/* Top bar */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <KeevorLogo size={32} />
                  <div>
                    <p className="text-white font-semibold text-sm">My Digital Vault</p>
                    <p className="text-[#3cbfb0] text-xs">All items encrypted</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 bg-[#3cbfb0]/20 rounded-full px-3 py-1">
                  <div className="w-1.5 h-1.5 bg-[#3cbfb0] rounded-full animate-pulse" />
                  <span className="text-[#3cbfb0] text-xs font-medium">Protected</span>
                </div>
              </div>

              {/* Vault items */}
              {[
                { icon: "📄", label: "Will & Testament", date: "Updated Mar 2026", color: "bg-blue-500/20 text-blue-300" },
                { icon: "🔑", label: "Password Vault", date: "42 entries secure", color: "bg-teal-500/20 text-teal-300" },
                { icon: "💌", label: "Letters to Loved Ones", date: "6 messages sealed", color: "bg-purple-500/20 text-purple-300" },
                { icon: "📸", label: "Family Memories", date: "348 photos stored", color: "bg-amber-500/20 text-amber-300" },
                { icon: "🏦", label: "Financial Records", date: "Bank & investments", color: "bg-green-500/20 text-green-300" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors mb-2 cursor-pointer"
                >
                  <div className={`w-9 h-9 rounded-lg ${item.color} flex items-center justify-center text-base`}>
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{item.label}</p>
                    <p className="text-[#8fa3be] text-xs">{item.date}</p>
                  </div>
                  <div className="text-[#3cbfb0]">
                    <Shield size={14} />
                  </div>
                </div>
              ))}

              {/* Bottom stats */}
              <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-3 gap-4">
                {[
                  { val: "256-bit", label: "Encryption" },
                  { val: "2 FAs", label: "Security" },
                  { val: "3 Keys", label: "Trusted" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-[#3cbfb0] font-bold text-sm">{stat.val}</p>
                    <p className="text-[#8fa3be] text-xs">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-[#3cbfb0] text-white rounded-xl px-4 py-2 shadow-lg shadow-[#3cbfb0]/30">
              <p className="text-xs font-bold">Safe Today.</p>
              <p className="text-xs">Accessible Tomorrow.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 30C240 60 480 0 720 30C960 60 1200 0 1440 30V60H0V30Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}