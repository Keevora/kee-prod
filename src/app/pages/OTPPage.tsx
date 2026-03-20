import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { RefreshCw, ArrowRight } from "lucide-react";
import { KeevorLogo } from "../components/KeevorLogo";

export function OTPPage() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(59);
  const [error, setError] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (timer > 0) {
      const t = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError(false);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
    if (newOtp.every(d => d !== "") && newOtp.join("") === "123456") {
      setTimeout(() => navigate("/setup-pin"), 300);
    } else if (newOtp.every(d => d !== "") && newOtp.join("") !== "123456") {
      setError(true);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) inputRefs.current[index - 1]?.focus();
  };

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
            <span className="text-5xl">📱</span>
          </div>
          <h2 className="text-white mb-4" style={{ fontSize: "2rem", fontWeight: 800 }}>
            One-time verification
          </h2>
          <p className="text-[#8fa3be] text-base leading-relaxed">
            We sent a 6-digit verification code to your phone number. This ensures that only you can access your vault.
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-16">
        <div className="lg:hidden flex items-center gap-3 mb-8">
          <KeevorLogo size={32} />
          <span className="text-white font-black text-xl">Keevora</span>
        </div>

        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-white mb-2" style={{ fontSize: "1.75rem", fontWeight: 800 }}>
              Enter verification code
            </h2>
            <p className="text-[#8fa3be] text-sm">
              Code sent to <span className="text-[#3cbfb0] font-semibold">+234 801 2345 678</span>
            </p>
          </div>

          {/* OTP inputs */}
          <div className="flex gap-3 mb-6">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={el => { inputRefs.current[i] = el; }}
                type="text"
                inputMode="numeric"
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                maxLength={1}
                className={`flex-1 h-14 text-center text-xl font-bold rounded-xl border-2 text-white bg-white/5 focus:outline-none transition-all ${
                  error ? "border-red-400 bg-red-400/10"
                  : digit ? "border-[#3cbfb0] bg-[#3cbfb0]/10"
                  : "border-white/20 focus:border-[#3cbfb0]"
                }`}
              />
            ))}
          </div>

          {error && (
            <p className="text-red-400 text-sm mb-4">
              Incorrect code. Use <strong>123456</strong> for demo.
            </p>
          )}

          {/* Demo hint */}
          <div className="bg-[#1a3a6b]/50 border border-white/10 rounded-xl p-3 mb-5">
            <p className="text-[#8fa3be] text-sm text-center">
              Demo mode: Enter <span className="text-[#3cbfb0] font-bold text-base">123456</span> to continue
            </p>
          </div>

          <button
            onClick={() => navigate("/setup-pin")}
            disabled={!otp.every(d => d !== "")}
            className="w-full flex items-center justify-center gap-2 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white py-4 rounded-2xl font-bold text-base cursor-pointer border-none disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xl mb-4"
          >
            Verify & Continue
            <ArrowRight size={18} />
          </button>

          <div className="flex items-center justify-center gap-2">
            {timer > 0 ? (
              <p className="text-[#8fa3be] text-sm">
                Resend in <span className="text-[#3cbfb0] font-semibold">0:{timer.toString().padStart(2, "0")}</span>
              </p>
            ) : (
              <button
                onClick={() => { setOtp(["","","","","",""]); setTimer(59); setError(false); }}
                className="flex items-center gap-2 text-[#3cbfb0] text-sm font-semibold bg-transparent border-none cursor-pointer"
              >
                <RefreshCw size={14} />
                Resend code
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
