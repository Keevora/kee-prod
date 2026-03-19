import {
  Lock,
  FileText,
  Users,
  Clock,
  MessageSquareHeart,
  Image,
  CreditCard,
  Key,
  Bell,
  Globe,
  Shield,
  Cloud,
} from "lucide-react";

const features = [
  {
    icon: Lock,
    title: "Encrypted Document Vault",
    description:
      "Store wills, deeds, insurance policies, passports and more in a military-grade encrypted vault only you control.",
    color: "from-[#1a3a6b] to-[#2563a8]",
    tag: "Core",
  },
  {
    icon: MessageSquareHeart,
    title: "Legacy Messages",
    description:
      "Write heartfelt letters, video messages, and time-capsule notes to be delivered to loved ones at the right moment.",
    color: "from-[#2563a8] to-[#3cbfb0]",
    tag: "Unique",
  },
  {
    icon: Users,
    title: "Trusted Beneficiaries",
    description:
      "Designate trusted individuals with customizable access levels. Control who sees what and when.",
    color: "from-[#3cbfb0] to-[#5dd5c7]",
    tag: "Security",
  },
  {
    icon: Clock,
    title: "Timed Release & Dead Switch",
    description:
      "Set automatic release timers or inactivity triggers to ensure your vault is accessed when needed most.",
    color: "from-[#1a3a6b] to-[#3cbfb0]",
    tag: "Automation",
  },
  {
    icon: Key,
    title: "Password & Credentials Manager",
    description:
      "Securely store all digital accounts, subscriptions, and credentials for seamless handover.",
    color: "from-[#2563a8] to-[#1a3a6b]",
    tag: "Vault",
  },
  {
    icon: Image,
    title: "Memory Gallery",
    description:
      "Preserve precious photos, videos, and audio recordings organized into shareable memory collections.",
    color: "from-[#3cbfb0] to-[#2563a8]",
    tag: "Memory",
  },
  {
    icon: CreditCard,
    title: "Financial Records",
    description:
      "Catalog bank accounts, investments, crypto wallets, and insurance policies with notes for executors.",
    color: "from-[#1a3a6b] to-[#2563a8]",
    tag: "Finance",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description:
      "Automated check-ins, renewal reminders, and emergency alerts keep your vault current and your family informed.",
    color: "from-[#2563a8] to-[#3cbfb0]",
    tag: "Smart",
  },
  {
    icon: Globe,
    title: "Multi-Device Access",
    description:
      "Access your vault from any device — web, iOS, or Android — with seamless sync and offline access.",
    color: "from-[#3cbfb0] to-[#1a3a6b]",
    tag: "Access",
  },
  {
    icon: Shield,
    title: "Zero-Knowledge Security",
    description:
      "We can never access your data. Your encryption keys never leave your device. True privacy guaranteed.",
    color: "from-[#0d1b3e] to-[#1a3a6b]",
    tag: "Privacy",
  },
  {
    icon: FileText,
    title: "Estate Planning Tools",
    description:
      "Built-in checklists, document templates, and guided workflows for comprehensive estate planning.",
    color: "from-[#2563a8] to-[#0d1b3e]",
    tag: "Planning",
  },
  {
    icon: Cloud,
    title: "Redundant Cloud Backup",
    description:
      "Your vault is backed up across multiple secure data centers in different geographic regions.",
    color: "from-[#3cbfb0] to-[#0d1b3e]",
    tag: "Backup",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-[#3cbfb0] text-sm font-semibold">Everything You Need</span>
          </div>
          <h2 className="text-[#0d1b3e] mb-5" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800 }}>
            A Complete Digital Legacy Platform
          </h2>
          <p className="text-[#8fa3be] text-lg leading-relaxed">
            Keevora brings together every tool you need to protect, preserve, and pass on what matters
            most — all in one beautifully secure platform.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative bg-white border border-[#d0d8e4]/60 rounded-2xl p-6 hover:shadow-xl hover:shadow-[#1a3a6b]/8 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                {/* Tag */}
                <div className="absolute top-4 right-4">
                  <span className="text-xs font-semibold text-[#3cbfb0] bg-[#3cbfb0]/10 px-2.5 py-1 rounded-full">
                    {feature.tag}
                  </span>
                </div>

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} className="text-white" />
                </div>

                <h3 className="text-[#0d1b3e] mb-2" style={{ fontSize: "1rem", fontWeight: 700 }}>
                  {feature.title}
                </h3>
                <p className="text-[#8fa3be] text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
