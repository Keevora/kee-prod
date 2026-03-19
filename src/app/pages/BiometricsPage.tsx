import { useState } from "react";
import { useNavigate } from "react-router";
import { Fingerprint, Scan } from "lucide-react";
import { KeevorLogo } from "../components/KeevorLogo";

export function BiometricsPage() {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(false);
  const [done, setDone] = useState(false);

  const handleEnable = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setDone(true);
      setTimeout(() => navigate("/app"), 1200);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#0d1b3e] flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm mx-auto flex flex-col min-h-screen">
        {/* Top */}
        <div className="pt-16 flex justify-center">
          <KeevorLogo size={40} />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
          {/* Biometric icon */}
          <div
            className={`relative w-36 h-36 rounded-full flex items-center justify-center mb-8 transition-all duration-500 ${
              done
                ? "bg-[#3cbfb0]/20 border-2 border-[#3cbfb0]"
                : scanning
                ? "bg-[#3cbfb0]/15 border-2 border-[#3cbfb0]/60 animate-pulse"
                : "bg-white/5 border-2 border-white/20"
            }`}
          >
            {done ? (
              <div className="flex flex-col items-center">
                <svg className="w-14 h-14 text-[#3cbfb0]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            ) : (
              <Fingerprint
                size={60}
                className={`transition-colors duration-500 ${scanning ? "text-[#3cbfb0]" : "text-white/40"}`}
              />
            )}

            {scanning && (
              <>
                <div className="absolute inset-0 rounded-full border-2 border-[#3cbfb0]/40 animate-ping" />
                <div className="absolute inset-2 rounded-full border border-[#3cbfb0]/20 animate-ping" style={{ animationDelay: "0.3s" }} />
              </>
            )}
          </div>

          <h2 className="text-white mb-3" style={{ fontSize: "1.75rem", fontWeight: 800 }}>
            {done ? "Biometrics Enabled!" : "Enable Biometrics"}
          </h2>
          <p className="text-[#8fa3be] text-sm leading-relaxed max-w-xs">
            {done
              ? "Your vault is now protected with fingerprint or Face ID authentication."
              : "Use Face ID or fingerprint to quickly and securely access your vault without entering your PIN every time."}
          </p>
        </div>

        {/* Buttons */}
        <div className="pb-12 flex flex-col gap-3">
          {!done && (
            <>
              <button
                onClick={handleEnable}
                disabled={scanning}
                className="w-full flex items-center justify-center gap-3 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white py-4 rounded-2xl font-semibold text-base cursor-pointer border-none transition-all shadow-xl disabled:opacity-70"
              >
                {scanning ? (
                  <>
                    <Scan size={18} className="animate-spin" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <Fingerprint size={18} />
                    Enable Biometrics
                  </>
                )}
              </button>

              <button
                onClick={() => navigate("/app")}
                className="w-full text-[#8fa3be] hover:text-white py-3.5 rounded-2xl font-medium text-base cursor-pointer border border-white/15 bg-transparent transition-colors"
              >
                Skip for now
              </button>
            </>
          )}

          {done && (
            <div className="flex items-center justify-center gap-2 text-[#3cbfb0]">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm font-medium">Taking you to your vault...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
