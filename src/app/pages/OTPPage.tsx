import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, RefreshCw } from "lucide-react";
import { KeevorLogo } from "../components/KeevorLogo";

export function OTPPage() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(59);
  const [error, setError] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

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

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-verify when all 6 digits entered
    if (newOtp.every(d => d !== "") && newOtp.join("") === "123456") {
      setTimeout(() => navigate("/setup-pin"), 300);
    } else if (newOtp.every(d => d !== "") && newOtp.join("") !== "123456") {
      setError(true);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    setOtp(["", "", "", "", "", ""]);
    setTimer(59);
    setError(false);
    inputRefs.current[0]?.focus();
  };

  return (
    <div className="min-h-screen bg-[#0d1b3e] flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm mx-auto flex flex-col min-h-screen">
        {/* Header */}
        <div className="pt-12 pb-6">
          <button
            onClick={() => navigate("/signup")}
            className="flex items-center gap-2 text-[#8fa3be] hover:text-white bg-transparent border-none cursor-pointer mb-8 transition-colors"
          >
            <ChevronLeft size={20} />
            <span className="text-sm">Back</span>
          </button>

          <div className="flex items-center gap-3 mb-6">
            <KeevorLogo size={32} />
          </div>

          <div className="w-16 h-16 bg-[#3cbfb0]/15 border border-[#3cbfb0]/30 rounded-2xl flex items-center justify-center mb-6">
            <span className="text-3xl">📱</span>
          </div>

          <h2 className="text-white mb-2" style={{ fontSize: "1.75rem", fontWeight: 800 }}>
            Verify your number
          </h2>
          <p className="text-[#8fa3be] text-sm leading-relaxed">
            We sent a 6-digit code to your phone. Enter it below to continue.
          </p>
          <p className="text-[#3cbfb0] text-sm font-medium mt-1">
            +234 801 2345 678
          </p>
        </div>

        {/* OTP Input */}
        <div className="flex-1">
          <div className="flex gap-3 justify-center mb-4">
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
                className={`w-12 h-14 text-center text-xl font-bold rounded-xl border-2 text-white bg-white/5 focus:outline-none transition-all ${
                  error
                    ? "border-red-400 bg-red-400/10"
                    : digit
                    ? "border-[#3cbfb0] bg-[#3cbfb0]/10"
                    : "border-white/20 focus:border-[#3cbfb0]"
                }`}
              />
            ))}
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center mb-4">
              Incorrect code. Use <strong>123456</strong> for demo.
            </p>
          )}

          {/* Demo hint */}
          <div className="bg-[#1a3a6b]/50 rounded-xl p-3 mb-6">
            <p className="text-[#8fa3be] text-xs text-center">
              Demo mode: Enter <span className="text-[#3cbfb0] font-bold">123456</span> to continue
            </p>
          </div>

          {/* Resend */}
          <div className="flex items-center justify-center gap-2">
            {timer > 0 ? (
              <p className="text-[#8fa3be] text-sm">
                Resend code in{" "}
                <span className="text-[#3cbfb0] font-semibold">
                  0:{timer.toString().padStart(2, "0")}
                </span>
              </p>
            ) : (
              <button
                onClick={handleResend}
                className="flex items-center gap-2 text-[#3cbfb0] text-sm font-semibold bg-transparent border-none cursor-pointer hover:text-[#5dd5c7] transition-colors"
              >
                <RefreshCw size={14} />
                Resend code
              </button>
            )}
          </div>
        </div>

        {/* Manual verify */}
        <div className="pb-12">
          <button
            onClick={() => navigate("/setup-pin")}
            disabled={!otp.every(d => d !== "")}
            className="w-full bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white py-4 rounded-2xl font-semibold text-base cursor-pointer border-none disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xl"
          >
            Verify & Continue
          </button>
        </div>
      </div>
    </div>
  );
}
