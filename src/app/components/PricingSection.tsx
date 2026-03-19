import { Check, Zap, Shield, Crown } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

const plans = [
  {
    name: "Starter",
    icon: Shield,
    description: "Perfect for individuals getting started with digital legacy planning.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    color: "from-[#1a3a6b] to-[#2563a8]",
    cta: "Get Started Free",
    ctaStyle: "border-2 border-[#1a3a6b] text-[#1a3a6b] hover:bg-[#1a3a6b] hover:text-white",
    features: [
      "1 GB secure storage",
      "Up to 3 trusted beneficiaries",
      "Basic document vault",
      "2 legacy messages",
      "Email support",
      "Mobile app access",
    ],
    missing: ["Timed release / dead switch", "Financial records vault", "Password manager", "Priority support"],
  },
  {
    name: "Guardian",
    icon: Zap,
    description: "For families who want comprehensive legacy protection and peace of mind.",
    monthlyPrice: 12,
    yearlyPrice: 8,
    popular: true,
    color: "from-[#2563a8] to-[#3cbfb0]",
    cta: "Start 14-Day Free Trial",
    ctaStyle: "bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white shadow-xl shadow-[#3cbfb0]/25",
    features: [
      "25 GB secure storage",
      "Up to 10 trusted beneficiaries",
      "Full document vault",
      "Unlimited legacy messages",
      "Password & credentials manager",
      "Financial records vault",
      "Timed release & dead switch",
      "Priority email & chat support",
      "Multi-device sync",
      "Estate planning templates",
    ],
    missing: [],
  },
  {
    name: "Legacy Pro",
    icon: Crown,
    description: "For professionals, estate attorneys, and high-net-worth individuals.",
    monthlyPrice: 29,
    yearlyPrice: 19,
    color: "from-[#0d1b3e] to-[#1a3a6b]",
    cta: "Start 14-Day Free Trial",
    ctaStyle: "border-2 border-[#0d1b3e] text-[#0d1b3e] hover:bg-[#0d1b3e] hover:text-white",
    features: [
      "Unlimited storage",
      "Unlimited beneficiaries",
      "All Guardian features",
      "White-glove onboarding",
      "Dedicated account manager",
      "Legal document templates",
      "Attorney collaboration portal",
      "Custom branding options",
      "API access",
      "SLA-backed uptime guarantee",
      "24/7 phone support",
    ],
    missing: [],
  },
];

export function PricingSection() {
  const [yearly, setYearly] = useState(true);
  const navigate = useNavigate();

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-[#3cbfb0] text-sm font-semibold">Simple, Transparent Pricing</span>
          </div>
          <h2 className="text-[#0d1b3e] mb-5" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800 }}>
            Protect What Matters at Every Budget
          </h2>
          <p className="text-[#8fa3be] text-lg leading-relaxed">
            Start free and upgrade when you're ready. No hidden fees, no contracts.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-medium ${!yearly ? "text-[#0d1b3e]" : "text-[#8fa3be]"}`}>Monthly</span>
            <button
              onClick={() => setYearly(!yearly)}
              className={`relative w-14 h-7 rounded-full transition-colors duration-300 border-none cursor-pointer ${yearly ? "bg-[#3cbfb0]" : "bg-[#d0d8e4]"}`}
            >
              <div
                className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform duration-300 ${yearly ? "translate-x-7" : "translate-x-0.5"}`}
              />
            </button>
            <span className={`text-sm font-medium ${yearly ? "text-[#0d1b3e]" : "text-[#8fa3be]"}`}>
              Yearly
              <span className="ml-2 bg-[#3cbfb0]/15 text-[#3cbfb0] text-xs font-semibold px-2 py-0.5 rounded-full">Save 33%</span>
            </span>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;
            return (
              <div
                key={plan.name}
                className={`relative rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                  plan.popular
                    ? "border-[#3cbfb0] shadow-xl shadow-[#3cbfb0]/15 scale-[1.02]"
                    : "border-[#d0d8e4]/60 shadow-lg hover:shadow-[#1a3a6b]/10"
                }`}
              >
                {plan.popular && (
                  <div className="bg-gradient-to-r from-[#2563a8] to-[#3cbfb0] text-white text-xs font-bold text-center py-2 tracking-widest uppercase">
                    ⭐ Most Popular
                  </div>
                )}

                <div className="p-8">
                  {/* Plan header */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon size={22} className="text-white" />
                  </div>

                  <h3 className="text-[#0d1b3e] mb-1" style={{ fontSize: "1.25rem", fontWeight: 800 }}>
                    {plan.name}
                  </h3>
                  <p className="text-[#8fa3be] text-sm mb-6">{plan.description}</p>

                  {/* Price */}
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-[#0d1b3e]" style={{ fontSize: "2.5rem", fontWeight: 800, lineHeight: 1 }}>
                      ${price}
                    </span>
                    <span className="text-[#8fa3be] text-sm">/mo</span>
                  </div>
                  {yearly && price > 0 && (
                    <p className="text-[#8fa3be] text-xs mb-6">
                      Billed ${price * 12}/year · Save ${(plan.monthlyPrice - price) * 12}/year
                    </p>
                  )}
                  {price === 0 && <p className="text-[#8fa3be] text-xs mb-6">Free forever</p>}
                  {!yearly && price > 0 && <p className="text-[#8fa3be] text-xs mb-6">Billed monthly</p>}

                  {/* CTA */}
                  <button
                    className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer mb-6 ${plan.ctaStyle}`}
                    onClick={() => navigate("/onboarding")}
                  >
                    {plan.cta}
                  </button>

                  {/* Divider */}
                  <div className="border-t border-[#d0d8e4]/60 mb-5" />

                  {/* Features */}
                  <div className="space-y-2.5">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2.5">
                        <Check size={15} className="text-[#3cbfb0] flex-shrink-0 mt-0.5" />
                        <span className="text-[#0d1b3e] text-sm">{feature}</span>
                      </div>
                    ))}
                    {plan.missing.map((feature) => (
                      <div key={feature} className="flex items-start gap-2.5 opacity-40">
                        <svg className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-[#8fa3be]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-[#8fa3be] text-sm line-through">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-[#8fa3be] text-sm mt-8">
          All plans include a 14-day free trial. Cancel anytime. No credit card required for Starter.
        </p>
      </div>
    </section>
  );
}