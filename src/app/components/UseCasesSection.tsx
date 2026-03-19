import { useState } from "react";
import { useNavigate } from "react-router";

const useCases = [
  {
    id: "parents",
    emoji: "👨‍👩‍👧‍👦",
    label: "Parents & Families",
    title: "Give Your Family the Gift of Clarity",
    description:
      "Store your will, financial accounts, insurance policies, and a family history archive. Write personal letters for milestones you might not be there for — graduations, weddings, a grandchild's birth.",
    benefits: [
      "Organized estate documents in one place",
      "Letters for future milestones",
      "Family photo and memory archives",
      "Clear instructions for loved ones",
    ],
    image: "https://images.unsplash.com/photo-1771323994315-afc8dea2ca6b?w=600&h=400&fit=crop",
    tag: "Most Popular",
  },
  {
    id: "professionals",
    emoji: "💼",
    label: "Professionals",
    title: "Secure Your Professional Legacy",
    description:
      "Store business continuity plans, client handover instructions, IP ownership documents, and partnership agreements. Ensure your business survives any disruption.",
    benefits: [
      "Business continuity documentation",
      "Client and vendor instructions",
      "IP and contract storage",
      "Key person insurance records",
    ],
    image: "https://images.unsplash.com/photo-1614064642261-3ccbfafa481b?w=600&h=400&fit=crop",
    tag: "Business",
  },
  {
    id: "crypto",
    emoji: "₿",
    label: "Crypto & Digital Assets",
    title: "Never Lose Your Digital Wealth",
    description:
      "Billions in cryptocurrency is lost every year due to inaccessible wallets. Store your seed phrases, hardware wallet instructions, and exchange credentials securely for your heirs.",
    benefits: [
      "Encrypted seed phrase storage",
      "Hardware wallet instructions",
      "Exchange account credentials",
      "NFT and digital asset records",
    ],
    image: "https://images.unsplash.com/photo-1679055245252-9764c74b9d09?w=600&h=400&fit=crop",
    tag: "Digital Assets",
  },
  {
    id: "attorneys",
    emoji: "⚖️",
    label: "Estate Attorneys",
    title: "A Better Client Experience",
    description:
      "Streamline your estate planning practice. Access client vaults (with permission), collaborate on documents, and ensure your clients' estates are always current and organized.",
    benefits: [
      "Client vault collaboration portal",
      "Document template library",
      "Automated client reminders",
      "Secure attorney-client channel",
    ],
    image: "https://images.unsplash.com/photo-1760462488320-ec9512f924bd?w=600&h=400&fit=crop",
    tag: "Professional",
  },
];

export function UseCasesSection() {
  const [active, setActive] = useState(0);
  const navigate = useNavigate();

  const current = useCases[active];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#1a3a6b]/10 border border-[#1a3a6b]/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-[#1a3a6b] text-sm font-semibold">Built for Everyone</span>
          </div>
          <h2 className="text-[#0d1b3e] mb-5" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800 }}>
            Whatever Your Legacy,<br />We've Got You Covered
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {useCases.map((uc, i) => (
            <button
              key={uc.id}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200 cursor-pointer border ${
                active === i
                  ? "bg-[#1a3a6b] text-white border-[#1a3a6b] shadow-lg"
                  : "bg-white text-[#8fa3be] border-[#d0d8e4] hover:border-[#1a3a6b] hover:text-[#1a3a6b]"
              }`}
            >
              <span>{uc.emoji}</span>
              {uc.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-full px-3 py-1 mb-4">
              <span className="text-[#3cbfb0] text-xs font-semibold">{current.tag}</span>
            </div>
            <h3 className="text-[#0d1b3e] mb-4" style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 800 }}>
              {current.title}
            </h3>
            <p className="text-[#8fa3be] text-base leading-relaxed mb-8">
              {current.description}
            </p>

            <div className="space-y-3 mb-8">
              {current.benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#3cbfb0]/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-[#3cbfb0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-[#0d1b3e] text-sm font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate("/onboarding")}
              className="inline-flex items-center gap-2 bg-[#1a3a6b] hover:bg-[#0d1b3e] text-white px-7 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer border-none shadow-lg"
            >
              Start with {current.label}
            </button>
          </div>

          {/* Right — Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl shadow-[#1a3a6b]/20">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-72 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b3e]/40 to-transparent rounded-2xl" />
            </div>
            {/* Overlay badge */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="text-2xl">{current.emoji}</div>
                <div>
                  <p className="text-[#0d1b3e] font-semibold text-sm">{current.label} use Keevora to:</p>
                  <p className="text-[#8fa3be] text-xs">{current.benefits[0]}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}