import { UserPlus, FolderLock, Users, HeartHandshake } from "lucide-react";
import { useNavigate } from "react-router";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Vault",
    description:
      "Sign up in minutes and set up your secure, zero-knowledge encrypted digital vault. No technical knowledge needed.",
    detail: "Takes just 5 minutes to get started",
  },
  {
    number: "02",
    icon: FolderLock,
    title: "Store What Matters",
    description:
      "Upload documents, add passwords, write letters, and upload memories. Organize everything into categories with our guided checklist.",
    detail: "Import from Google Drive, Dropbox & more",
  },
  {
    number: "03",
    icon: Users,
    title: "Designate Trusted People",
    description:
      "Add trusted beneficiaries and set exactly what each person can access and when — with our granular permission system.",
    detail: "Up to 10 trustees on premium plans",
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "Secure Peace of Mind",
    description:
      "Your vault sits secure, ready for when it's needed. Automatic check-ins ensure everything stays current and accessible.",
    detail: "Your legacy, delivered when it matters",
  },
];

export function HowItWorks() {
  const navigate = useNavigate();
  return (
    <section id="how-it-works" className="py-24 bg-[#f0f4fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#1a3a6b]/10 border border-[#1a3a6b]/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-[#1a3a6b] text-sm font-semibold">Simple Process</span>
          </div>
          <h2 className="text-[#0d1b3e] mb-5" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800 }}>
            Up and Running in Minutes
          </h2>
          <p className="text-[#8fa3be] text-lg leading-relaxed">
            Getting started with Keevora is simple. Follow these four steps to protect your
            digital legacy today.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#3cbfb0] via-[#2563a8] to-[#3cbfb0] opacity-30" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative flex flex-col items-center text-center group">
                  {/* Number badge */}
                  <div className="relative mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1a3a6b] to-[#2563a8] flex items-center justify-center shadow-lg shadow-[#1a3a6b]/20 group-hover:scale-110 transition-transform duration-300 relative z-10">
                      <Icon size={24} className="text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#3cbfb0] rounded-full flex items-center justify-center z-20">
                      <span className="text-white text-[10px] font-bold">{index + 1}</span>
                    </div>
                  </div>

                  {/* Step number label */}
                  <span className="text-[#3cbfb0] text-xs font-bold tracking-widest uppercase mb-2">
                    Step {step.number}
                  </span>

                  <h3 className="text-[#0d1b3e] mb-3" style={{ fontSize: "1.05rem", fontWeight: 700 }}>
                    {step.title}
                  </h3>
                  <p className="text-[#8fa3be] text-sm leading-relaxed mb-3">
                    {step.description}
                  </p>
                  <div className="flex items-center gap-1.5 bg-[#3cbfb0]/10 rounded-full px-3 py-1">
                    <div className="w-1.5 h-1.5 bg-[#3cbfb0] rounded-full" />
                    <span className="text-[#3cbfb0] text-xs font-medium">{step.detail}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <button
            onClick={() => navigate("/onboarding")}
            className="inline-flex items-center gap-2 bg-[#1a3a6b] hover:bg-[#0d1b3e] text-white px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 shadow-lg cursor-pointer border-none"
          >
            Start Protecting Your Legacy
          </button>
          <p className="text-[#8fa3be] text-sm mt-3">No credit card required · Free forever plan available</p>
        </div>
      </div>
    </section>
  );
}