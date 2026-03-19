import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Shield, Lock, Users, Clock, ChevronLeft } from "lucide-react";
import { KeevorLogo } from "../components/KeevorLogo";

const slides = [
  {
    icon: Shield,
    emoji: "🔐",
    title: "Your Digital Legacy,\nSecured Forever",
    subtitle:
      "Store your most important digital assets — crypto wallets, passwords, legal documents, and personal messages — in a military-grade encrypted vault.",
    color: "from-[#0d1b3e] to-[#1a3a6b]",
    accent: "#3cbfb0",
  },
  {
    icon: Lock,
    emoji: "🔑",
    title: "Zero-Knowledge\nEncryption",
    subtitle:
      "Your data is encrypted on your device before it ever reaches our servers. We literally cannot see your vault contents. Only you — and those you choose — can.",
    color: "from-[#1a3a6b] to-[#2563a8]",
    accent: "#5dd5c7",
  },
  {
    icon: Users,
    emoji: "👥",
    title: "Choose Your\nTrusted Contacts",
    subtitle:
      "Designate family members, lawyers, or trusted friends as beneficiaries. Control exactly what each person can access and when they receive it.",
    color: "from-[#0d2a3e] to-[#1a3a6b]",
    accent: "#3cbfb0",
  },
  {
    icon: Clock,
    emoji: "⏱",
    title: "Automated\nInheritance Triggers",
    subtitle:
      "Set inactivity timers or submit a verified death notification. Your vault is released to the right people at the right time — automatically and securely.",
    color: "from-[#0d1b3e] to-[#0d2a3e]",
    accent: "#5dd5c7",
  },
];

export function OnboardingPage() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const slide = slides[current];
  const Icon = slide.icon;

  const next = () => {
    if (current < slides.length - 1) setCurrent(current + 1);
    else navigate("/signup");
  };

  const skip = () => navigate("/signup");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0d1b3e] px-4">
      {/* Mobile-first container */}
      <div className="w-full max-w-sm mx-auto flex flex-col min-h-screen">
        {/* Top bar */}
        <div className="flex items-center justify-between pt-12 pb-8 px-2">
          <div className="flex items-center gap-2">
            <KeevorLogo size={28} />
            <span className="text-white font-bold text-base">Keevora</span>
          </div>
          <button
            onClick={skip}
            className="text-[#8fa3be] text-sm font-medium bg-transparent border-none cursor-pointer hover:text-white transition-colors"
          >
            Skip
          </button>
        </div>

        {/* Slide content */}
        <div className="flex-1 flex flex-col items-center justify-center text-center px-2 pb-8">
          {/* Icon circle */}
          <div
            className="w-28 h-28 rounded-3xl flex items-center justify-center mb-8 shadow-2xl"
            style={{ background: `linear-gradient(135deg, ${slide.accent}30, ${slide.accent}10)`, border: `1px solid ${slide.accent}30` }}
          >
            <span className="text-5xl">{slide.emoji}</span>
          </div>

          <h1
            className="text-white mb-4 whitespace-pre-line"
            style={{ fontSize: "1.85rem", fontWeight: 800, lineHeight: 1.25 }}
          >
            {slide.title}
          </h1>

          <p className="text-[#8fa3be] text-base leading-relaxed max-w-xs">
            {slide.subtitle}
          </p>
        </div>

        {/* Bottom */}
        <div className="pb-12 px-2">
          {/* Dots */}
          <div className="flex justify-center gap-2 mb-8">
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

          {/* Next button */}
          <button
            onClick={next}
            className="w-full flex items-center justify-center gap-3 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white py-4 rounded-2xl font-semibold text-base transition-all duration-200 shadow-xl shadow-[#3cbfb0]/30 cursor-pointer border-none"
          >
            {current === slides.length - 1 ? "Get Started" : "Next"}
            <ArrowRight size={18} />
          </button>

          {current === slides.length - 1 && (
            <p className="text-center text-[#8fa3be] text-sm mt-4">
              Already have an account?{" "}
              <button
                onClick={() => navigate("/app")}
                className="text-[#3cbfb0] font-semibold bg-transparent border-none cursor-pointer"
              >
                Sign In
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
