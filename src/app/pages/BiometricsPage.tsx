import { useState } from "react";
import { useNavigate } from "react-router";
import { Fingerprint, Shield, ArrowRight } from "lucide-react";
import { KeevorLogo } from "../components/KeevorLogo";

export function BiometricsPage() {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(false);
  const [done, setDone] = useState(false);

  const handleEnable = () => {
    setScanning(true);
    setTimeout(() => { setScanning(false); setDone(true); setTimeout(() => navigate("/app"), 1200); }, 2000);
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
            <Fingerprint size={48} className="text-[#3cbfb0]" />
          </div>
          <h2 className="text-white mb-4" style={{ fontSize: "2rem", fontWeight: 800 }}>
            Instant secure access
          </h2>
          <p className="text-[#8fa3be] text-base leading-relaxed mb-6">
            Enable biometrics to access your vault instantly with Face ID or fingerprint — no PIN required every time.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { emoji: "⚡", text: "Instant access" },
              { emoji: "🔐", text: "Highly secure" },
              { emoji: "📱", text: "Cross-device" },
              { emoji: "🔄", text: "Always available" },
            ].map(({ emoji, text }) => (
              <div key={text} className="flex items-center gap-2 bg-white/5 rounded-xl px-3 py-2.5">
                <span>{emoji}</span>
                <span className="text-[#d0d8e4] text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-16">
        <div className="lg:hidden flex items-center gap-3 mb-8">
          <KeevorLogo size={32} />
          <span className="text-white font-black text-xl">Keevora</span>
        </div>

        <div className="w-full max-w-sm text-center">
          {/* Fingerprint animation */}
          <div className="flex justify-center mb-8">
            <div
              className={`relative w-36 h-36 rounded-full flex items-center justify-center transition-all duration-500 ${
                done ? "bg-[#3cbfb0]/20 border-2 border-[#3cbfb0]"
                : scanning ? "bg-[#3cbfb0]/15 border-2 border-[#3cbfb0]/60 animate-pulse"
                : "bg-white/5 border-2 border-white/20"
              }`}
            >
              {done ? (
                <svg className="w-16 h-16 text-[#3cbfb0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <Fingerprint size={64} className={`transition-colors duration-500 ${scanning ? "text-[#3cbfb0]" : "text-white/40"}`} />
              )}
              {scanning && (
                <>
                  <div className="absolute inset-0 rounded-full border-2 border-[#3cbfb0]/40 animate-ping" />
                  <div className="absolute inset-3 rounded-full border border-[#3cbfb0]/20 animate-ping" style={{ animationDelay: "0.3s" }} />
                </>
              )}
            </div>
          </div>

          <h2 className="text-white mb-3" style={{ fontSize: "1.75rem", fontWeight: 800 }}>
            {done ? "Biometrics Enabled!" : "Enable Biometrics"}
          </h2>
          <p className="text-[#8fa3be] text-sm leading-relaxed mb-8 max-w-xs mx-auto">
            {done
              ? "Your vault is now protected with biometric authentication. Taking you to your dashboard..."
              : "Use Face ID or fingerprint to access your vault instantly without entering your PIN every time."}
          </p>

          {!done && (
            <div className="flex flex-col gap-3">
              <button
                onClick={handleEnable}
                disabled={scanning}
                className="w-full flex items-center justify-center gap-3 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white py-4 rounded-2xl font-bold text-base cursor-pointer border-none transition-all shadow-xl disabled:opacity-70"
              >
                {scanning ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <Fingerprint size={20} />
                    Enable Biometrics
                  </>
                )}
              </button>
              <button
                onClick={() => navigate("/app")}
                className="w-full text-[#8fa3be] hover:text-white py-3.5 rounded-2xl font-medium text-sm cursor-pointer border border-white/15 bg-transparent transition-colors"
              >
                Skip for now
              </button>
            </div>
          )}

          {done && (
            <div className="flex items-center justify-center gap-2 text-[#3cbfb0]">
              <div className="w-4 h-4 border-2 border-[#3cbfb0]/30 border-t-[#3cbfb0] rounded-full animate-spin" />
              <span className="text-sm font-medium">Taking you to your vault...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
