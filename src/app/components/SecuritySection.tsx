import { Shield, Lock, Eye, Server, Fingerprint, RefreshCw } from "lucide-react";

const securityFeatures = [
  {
    icon: Lock,
    title: "AES-256 Encryption",
    description: "Every file, note, and piece of data is encrypted with AES-256, the same standard used by the US military and financial institutions.",
  },
  {
    icon: Eye,
    title: "Zero-Knowledge Architecture",
    description: "We literally cannot see your data. Your encryption keys are derived from your master password — which we never store.",
  },
  {
    icon: Fingerprint,
    title: "Biometric & 2FA Authentication",
    description: "Secure access with Face ID, Touch ID, or TOTP-based two-factor authentication to prevent unauthorized entry.",
  },
  {
    icon: Server,
    title: "SOC 2 Type II Compliant",
    description: "Our infrastructure meets the highest security standards, with independent audits verifying our data protection practices.",
  },
  {
    icon: RefreshCw,
    title: "Automatic Encrypted Backups",
    description: "Real-time encrypted backups across geographically distributed data centers ensure your data is never lost.",
  },
  {
    icon: Shield,
    title: "Penetration Tested",
    description: "Our platform undergoes regular penetration testing by independent security researchers and bug bounty programs.",
  },
];

export function SecuritySection() {
  return (
    <section id="security" className="py-24 bg-gradient-to-br from-[#0d1b3e] via-[#1a3a6b] to-[#0d2a3e] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#3cbfb0]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#2563a8]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#3cbfb0]/15 border border-[#3cbfb0]/30 rounded-full px-4 py-1.5 mb-6">
              <Shield size={14} className="text-[#3cbfb0]" />
              <span className="text-[#3cbfb0] text-sm font-semibold">Enterprise-Grade Security</span>
            </div>

            <h2 className="text-white mb-6" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800 }}>
              Your Privacy is Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3cbfb0] to-[#5dd5c7]">
                #1 Priority
              </span>
            </h2>

            <p className="text-[#8fa3be] text-lg leading-relaxed mb-8">
              We built Keevora with a security-first mindset. From zero-knowledge encryption
              to multi-factor authentication, every layer of our platform is designed to keep
              your legacy safe and private.
            </p>

            {/* Compliance badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              {["SOC 2 Type II", "GDPR Compliant", "ISO 27001", "HIPAA Ready", "CCPA Compliant"].map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-1.5 bg-white/10 border border-white/20 rounded-full px-3 py-1.5"
                >
                  <Shield size={12} className="text-[#3cbfb0]" />
                  <span className="text-white text-xs font-medium">{badge}</span>
                </div>
              ))}
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#3cbfb0]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Lock size={20} className="text-[#3cbfb0]" />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">Our Promise to You</p>
                  <p className="text-[#8fa3be] text-sm leading-relaxed">
                    "We will never sell, share, or monetize your personal data. Your vault is yours — 
                    completely private, completely secure. Even if we wanted to look, we technically can't."
                  </p>
                  <p className="text-[#3cbfb0] text-sm font-semibold mt-2">— Keevora Security Team</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Security grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {securityFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 hover:border-[#3cbfb0]/30 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 bg-[#3cbfb0]/20 rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#3cbfb0]/30 transition-colors">
                    <Icon size={18} className="text-[#3cbfb0]" />
                  </div>
                  <h4 className="text-white mb-1.5" style={{ fontSize: "0.875rem", fontWeight: 700 }}>
                    {feature.title}
                  </h4>
                  <p className="text-[#8fa3be] text-xs leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
