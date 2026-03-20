import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Shield, Lock, Users, Clock, Check } from "lucide-react";
import { KeevorLogo } from "../components/KeevorLogo";

const slides = [
  {
    emoji: "🔐",
    title: "Your Digital Legacy,\nSecured Forever",
    subtitle: "Store your most important digital assets — crypto wallets, passwords, legal documents, and personal messages — in a military-grade encrypted vault.",
    accent: "#3cbfb0",
    features: ["AES-256 client-side encryption", "Zero-knowledge architecture", "Military-grade security"],
  },
  {
    emoji: "🔑",
    title: "Zero-Knowledge\nEncryption",
    subtitle: "Your data is encrypted on your device before it ever reaches our servers. We literally cannot see your vault contents.",
    accent: "#5dd5c7",
    features: ["Encrypted before leaving your device", "PBKDF2 key derivation", "Server never sees raw data"],
  },
  {
    emoji: "👥",
    title: "Choose Your\nTrusted Contacts",
    subtitle: "Designate family members, lawyers, or trusted friends as beneficiaries. Control exactly what each person can access and when.",
    accent: "#3cbfb0",
    features: ["Up to 10 beneficiaries", "Granular access control", "2-of-3 verification rule"],
  },
  {
    emoji: "⏱",
    title: "Automated\nInheritance Triggers",
    subtitle: "Set inactivity timers or submit a verified death notification. Your vault is released at the right time — automatically and securely.",
    accent: "#5dd5c7",
    features: ["Inactivity detection system", "Death verification flow", "14-day grace period"],
  },
];

export function OnboardingPage() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const slide = slides[current];

  const next = () => {
    if (current < slides.length - 1) setCurrent(current + 1);
    else navigate("/signup");
  };

  return (
    <div className="min-h-screen bg-[#0d1b3e] flex">
      {/* Left: Visual panel */}
      <div className="hidden lg:flex flex-col w-[45%] bg-gradient-to-br from-[#060f22] to-[#1a3a6b] p-12 relative overflow-hidden">
        {/* Background circles */}
        <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full bg-[#3cbfb0]/5 pointer-events-none" />
        <div className="absolute bottom-[-50px] left-[-50px] w-[300px] h-[300px] rounded-full bg-[#2563a8]/10 pointer-events-none" />

        {/* Logo */}
        <div className="flex items-center gap-3 mb-auto">
          <KeevorLogo size={36} />
          <span className="text-white font-black text-xl">Keevora</span>
        </div>

        {/* Slide illustration */}
        <div className="flex-1 flex flex-col justify-center items-center text-center py-12">
          <div
            className="w-32 h-32 rounded-3xl flex items-center justify-center mb-8 shadow-2xl"
            style={{ background: `linear-gradient(135deg, ${slide.accent}25, ${slide.accent}10)`, border: `1px solid ${slide.accent}30` }}
          >
            <span className="text-6xl">{slide.emoji}</span>
          </div>

          <h2 className="text-white whitespace-pre-line mb-4" style={{ fontSize: "2rem", fontWeight: 800, lineHeight: 1.2 }}>
            {slide.title}
          </h2>
          <p className="text-[#8fa3be] text-base leading-relaxed max-w-sm mb-8">
            {slide.subtitle}
          </p>

          {/* Feature list */}
          <div className="flex flex-col gap-2.5 w-full max-w-xs">
            {slide.features.map((f) => (
              <div key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 bg-[#3cbfb0]/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check size={11} className="text-[#3cbfb0]" />
                </div>
                <span className="text-[#d0d8e4] text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Slide count */}
        <div className="flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="border-none cursor-pointer p-0"
              style={{
                width: i === current ? 24 : 8,
                height: 8,
                borderRadius: 4,
                background: i === current ? "#3cbfb0" : "rgba(255,255,255,0.2)",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      </div>

      {/* Right: Action panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-16">
        {/* Mobile logo */}
        <div className="flex items-center gap-3 mb-10 lg:hidden">
          <KeevorLogo size={32} />
          <span className="text-white font-black text-xl">Keevora</span>
        </div>

        {/* Mobile slide */}
        <div className="lg:hidden text-center mb-10">
          <span className="text-5xl mb-4 block">{slide.emoji}</span>
          <h2 className="text-white whitespace-pre-line mb-3" style={{ fontSize: "1.6rem", fontWeight: 800, lineHeight: 1.2 }}>
            {slide.title}
          </h2>
          <p className="text-[#8fa3be] text-sm leading-relaxed">{slide.subtitle}</p>
        </div>

        <div className="w-full max-w-md">
          <h3 className="text-white mb-2 hidden lg:block" style={{ fontSize: "1.75rem", fontWeight: 800 }}>
            Get started today
          </h3>
          <p className="text-[#8fa3be] text-sm mb-8 hidden lg:block">
            Protect your digital legacy in minutes. No credit card required.
          </p>

          {/* Feature cards (desktop only) */}
          <div className="hidden lg:grid grid-cols-2 gap-3 mb-8">
            {[
              { icon: "🔐", text: "AES-256 Encryption" },
              { icon: "👥", text: "Trusted Contacts" },
              { icon: "⏱", text: "Auto Triggers" },
              { icon: "📋", text: "Audit Trail" },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                <span className="text-lg">{icon}</span>
                <span className="text-[#d0d8e4] text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>

          <button
            onClick={next}
            className="w-full flex items-center justify-center gap-3 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white py-4 rounded-2xl font-bold text-base transition-all duration-200 shadow-xl shadow-[#3cbfb0]/30 cursor-pointer border-none mb-4"
          >
            {current === slides.length - 1 ? "Create My Free Vault" : "Continue"}
            <ArrowRight size={18} />
          </button>

          {/* Mobile dots */}
          <div className="flex justify-center gap-2 mb-4 lg:hidden">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="border-none cursor-pointer p-0"
                style={{
                  width: i === current ? 20 : 6,
                  height: 6,
                  borderRadius: 3,
                  background: i === current ? "#3cbfb0" : "rgba(255,255,255,0.2)",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>

          <p className="text-center text-[#8fa3be] text-sm">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/app")}
              className="text-[#3cbfb0] font-semibold bg-transparent border-none cursor-pointer hover:text-[#5dd5c7] transition-colors"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
