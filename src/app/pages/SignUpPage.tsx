import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, Phone, Eye, EyeOff } from "lucide-react";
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

  const handleContinue = () => {
    if (phone.length >= 7 && fullName.length >= 2) {
      navigate("/otp");
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1b3e] flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm mx-auto flex flex-col min-h-screen">
        {/* Header */}
        <div className="pt-12 pb-6">
          <button
            onClick={() => navigate("/onboarding")}
            className="flex items-center gap-2 text-[#8fa3be] hover:text-white bg-transparent border-none cursor-pointer mb-8 transition-colors"
          >
            <ChevronLeft size={20} />
            <span className="text-sm">Back</span>
          </button>

          <div className="flex items-center gap-3 mb-6">
            <KeevorLogo size={32} />
            <span className="text-white font-bold text-lg">Keevora</span>
          </div>

          <h2 className="text-white mb-2" style={{ fontSize: "1.75rem", fontWeight: 800 }}>
            Create your vault
          </h2>
          <p className="text-[#8fa3be] text-sm leading-relaxed">
            Enter your details to get started. Your vault is encrypted from day one.
          </p>
        </div>

        {/* Form */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Full name */}
          <div>
            <label className="text-[#d0d8e4] text-sm mb-1.5 block">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="John Adeyemi"
              className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-[#8fa3be] text-base focus:outline-none focus:border-[#3cbfb0] transition-colors"
              style={{ background: "rgba(255,255,255,0.05)" }}
            />
          </div>

          {/* Phone number */}
          <div>
            <label className="text-[#d0d8e4] text-sm mb-1.5 block">Phone Number</label>
            <div className="flex gap-2">
              {/* Country picker */}
              <div className="relative">
                <button
                  onClick={() => setShowPicker(!showPicker)}
                  className="flex items-center gap-2 px-3 py-3.5 rounded-xl border border-white/15 bg-white/5 text-white text-sm font-medium cursor-pointer hover:border-[#3cbfb0]/50 transition-colors min-w-[90px]"
                >
                  <span>{countryCode.flag}</span>
                  <span className="text-[#d0d8e4]">{countryCode.code}</span>
                </button>
                {showPicker && (
                  <div className="absolute top-full left-0 mt-1 bg-[#1a3a6b] border border-white/15 rounded-xl overflow-hidden z-20 w-56 shadow-2xl">
                    {countries.map((c) => (
                      <button
                        key={c.code + c.name}
                        onClick={() => { setCountryCode(c); setShowPicker(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white hover:bg-white/10 cursor-pointer border-none bg-transparent text-left"
                      >
                        <span>{c.flag}</span>
                        <span className="flex-1">{c.name}</span>
                        <span className="text-[#8fa3be]">{c.code}</span>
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
                className="flex-1 bg-white/5 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-[#8fa3be] text-base focus:outline-none focus:border-[#3cbfb0] transition-colors"
              />
            </div>
          </div>

          {/* Privacy note */}
          <div className="flex items-start gap-3 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-xl p-4">
            <div className="w-5 h-5 rounded-full bg-[#3cbfb0]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-3 h-3 text-[#3cbfb0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <p className="text-[#8fa3be] text-xs leading-relaxed">
              We use your phone number only to send verification codes. We never share your data with third parties.
            </p>
          </div>

          <div className="flex-1" />

          {/* Terms */}
          <p className="text-[#8fa3be] text-xs text-center">
            By continuing, you agree to our{" "}
            <span className="text-[#3cbfb0] cursor-pointer">Terms of Service</span> and{" "}
            <span className="text-[#3cbfb0] cursor-pointer">Privacy Policy</span>
          </p>

          {/* CTA */}
          <button
            onClick={handleContinue}
            disabled={phone.length < 7 || fullName.length < 2}
            className="w-full flex items-center justify-center gap-2 bg-[#3cbfb0] text-white py-4 rounded-2xl font-semibold text-base transition-all duration-200 shadow-xl cursor-pointer border-none mb-6 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#5dd5c7]"
          >
            Send Verification Code
          </button>

          <p className="text-center text-[#8fa3be] text-sm pb-8">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/app")}
              className="text-[#3cbfb0] font-semibold bg-transparent border-none cursor-pointer"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
