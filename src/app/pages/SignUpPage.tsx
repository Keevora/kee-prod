import { useState } from "react";
import { useNavigate } from "react-router";
import { Shield, Lock, ArrowRight } from "lucide-react";
import { KeevorLogo } from "../components/KeevorLogo";

const countries = [
  { code: "+234", flag: "🇳🇬", name: "Nigeria" },
  { code: "+1", flag: "🇺🇸", name: "USA" },
  { code: "+44", flag: "🇬🇧", name: "UK" },
  { code: "+27", flag: "🇿🇦", name: "South Africa" },
  { code: "+233", flag: "🇬🇭", name: "Ghana" },
  { code: "+254", flag: "🇰🇪", name: "Kenya" },
  { code: "+91", flag: "🇮🇳", name: "India" },
  { code: "+49", flag: "🇩🇪", name: "Germany" },
];

export function SignUpPage() {
  const navigate = useNavigate();
  const [countryCode, setCountryCode] = useState(countries[0]);
  const [phone, setPhone] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPicker, setShowPicker] = useState(false);

  return (
    <div className="min-h-screen bg-[#0d1b3e] flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col w-[45%] bg-gradient-to-br from-[#060f22] to-[#1a3a6b] p-12 relative overflow-hidden">
        <div className="absolute top-[-80px] right-[-80px] w-[350px] h-[350px] rounded-full bg-[#3cbfb0]/5 pointer-events-none" />
        <div className="flex items-center gap-3 mb-auto">
          <KeevorLogo size={36} />
          <span className="text-white font-black text-xl">Keevora</span>
        </div>
        <div className="flex-1 flex flex-col justify-center">
          <div className="w-24 h-24 bg-[#3cbfb0]/15 border border-[#3cbfb0]/30 rounded-3xl flex items-center justify-center mb-8">
            <span className="text-5xl">🔐</span>
          </div>
          <h2 className="text-white mb-4" style={{ fontSize: "2rem", fontWeight: 800 }}>
            Your vault starts here
          </h2>
          <p className="text-[#8fa3be] text-base leading-relaxed mb-8">
            Sign up with your phone number to create your secure digital vault. We'll verify your identity in seconds.
          </p>
          <div className="space-y-3">
            {[
              { icon: Shield, text: "Zero-knowledge encryption — we never see your data" },
              { icon: Lock, text: "Military-grade AES-256 client-side encryption" },
              { icon: ArrowRight, text: "Takes less than 2 minutes to set up" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#3cbfb0]/15 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon size={15} className="text-[#3cbfb0]" />
                </div>
                <span className="text-[#d0d8e4] text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-[#8fa3be] text-xs">Protected by 256-bit encryption · SOC 2 compliant</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-16">
        {/* Mobile logo */}
        <div className="flex items-center gap-3 mb-8 lg:hidden">
          <KeevorLogo size={32} />
          <span className="text-white font-black text-xl">Keevora</span>
        </div>

        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-white mb-2" style={{ fontSize: "1.75rem", fontWeight: 800 }}>
              Create your vault
            </h2>
            <p className="text-[#8fa3be] text-sm">
              Enter your details to get started. Your vault is encrypted from day one.
            </p>
          </div>

          <div className="space-y-4">
            {/* Full name */}
            <div>
              <label className="text-[#d0d8e4] text-sm mb-1.5 block font-medium">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Adeyemi"
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-[#d0d8e4] text-sm mb-1.5 block font-medium">Phone Number</label>
              <div className="flex gap-2">
                <div className="relative">
                  <button
                    onClick={() => setShowPicker(!showPicker)}
                    className="flex items-center gap-2 px-3 py-3.5 rounded-xl border border-white/15 bg-white/5 text-white text-sm cursor-pointer hover:border-[#3cbfb0]/50 transition-colors min-w-[100px]"
                  >
                    <span>{countryCode.flag}</span>
                    <span className="text-[#d0d8e4]">{countryCode.code}</span>
                  </button>
                  {showPicker && (
                    <div className="absolute top-full left-0 mt-1 bg-[#1a3a6b] border border-white/15 rounded-xl overflow-hidden z-20 w-60 shadow-2xl">
                      {countries.map((c) => (
                        <button
                          key={c.code + c.name}
                          onClick={() => { setCountryCode(c); setShowPicker(false); }}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white hover:bg-white/10 cursor-pointer border-none bg-transparent text-left"
                        >
                          <span>{c.flag}</span>
                          <span className="flex-1">{c.name}</span>
                          <span className="text-[#8fa3be] text-xs">{c.code}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="8012345678"
                  className="flex-1 bg-white/5 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
                />
              </div>
            </div>

            {/* Privacy notice */}
            <div className="flex items-start gap-3 bg-[#3cbfb0]/8 border border-[#3cbfb0]/20 rounded-xl p-4">
              <Shield size={15} className="text-[#3cbfb0] flex-shrink-0 mt-0.5" />
              <p className="text-[#8fa3be] text-xs leading-relaxed">
                Your phone number is only used for verification. We never share your data with third parties. All data is encrypted end-to-end.
              </p>
            </div>

            <button
              onClick={() => { if (phone.length >= 7 && fullName.length >= 2) navigate("/otp"); }}
              disabled={phone.length < 7 || fullName.length < 2}
              className="w-full flex items-center justify-center gap-2 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white py-4 rounded-2xl font-bold text-base cursor-pointer border-none transition-all shadow-xl shadow-[#3cbfb0]/25 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Send Verification Code
              <ArrowRight size={18} />
            </button>

            <p className="text-[#8fa3be] text-xs text-center">
              By continuing, you agree to our{" "}
              <span className="text-[#3cbfb0] cursor-pointer">Terms of Service</span> and{" "}
              <span className="text-[#3cbfb0] cursor-pointer">Privacy Policy</span>
            </p>

            <p className="text-center text-[#8fa3be] text-sm pt-2">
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
    </div>
  );
}
