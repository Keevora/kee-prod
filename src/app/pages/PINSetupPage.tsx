import { useState } from "react";
import { useNavigate } from "react-router";
import { Delete, Shield } from "lucide-react";
import { KeevorLogo } from "../components/KeevorLogo";

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];

export function PINSetupPage() {
  const navigate = useNavigate();
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [step, setStep] = useState<"create" | "confirm">("create");
  const [error, setError] = useState("");

  const activePin = step === "create" ? pin : confirmPin;
  const setActivePin = step === "create" ? setPin : setConfirmPin;

  const handleKey = (key: string) => {
    if (key === "⌫") { setActivePin(p => p.slice(0, -1)); setError(""); return; }
    if (key === "" || activePin.length >= 6) return;
    const newPin = activePin + key;
    setActivePin(newPin);
    if (newPin.length === 6) {
      if (step === "create") {
        setTimeout(() => setStep("confirm"), 300);
      } else {
        if (newPin === pin) {
          setTimeout(() => navigate("/setup-biometrics"), 400);
        } else {
          setError("PINs do not match. Try again.");
          setTimeout(() => { setConfirmPin(""); setError(""); }, 1500);
        }
      }
    }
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
            <span className="text-5xl">🔒</span>
          </div>
          <h2 className="text-white mb-4" style={{ fontSize: "2rem", fontWeight: 800 }}>
            Your vault's first layer
          </h2>
          <p className="text-[#8fa3be] text-base leading-relaxed mb-6">
            Your PIN is used to derive your encryption key. It's never stored on our servers — only your device uses it to decrypt your vault.
          </p>
          <div className="flex items-start gap-3 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-xl p-4">
            <Shield size={16} className="text-[#3cbfb0] flex-shrink-0 mt-0.5" />
            <p className="text-[#d0d8e4] text-sm leading-relaxed">
              Your PIN + PBKDF2 key derivation creates your Master Encryption Key (MEK). Only you can unlock your vault.
            </p>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-16">
        <div className="lg:hidden flex items-center gap-3 mb-8">
          <KeevorLogo size={32} />
          <span className="text-white font-black text-xl">Keevora</span>
        </div>

        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <h2 className="text-white mb-2" style={{ fontSize: "1.75rem", fontWeight: 800 }}>
              {step === "create" ? "Create your PIN" : "Confirm your PIN"}
            </h2>
            <p className="text-[#8fa3be] text-sm">
              {step === "create"
                ? "Choose a 6-digit PIN to protect your vault"
                : "Re-enter the same PIN to confirm"}
            </p>
          </div>

          {/* PIN dots */}
          <div className="flex justify-center gap-4 mb-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className={`w-4 h-4 rounded-full transition-all duration-200 ${
                  i < activePin.length ? "bg-[#3cbfb0] scale-110" : "bg-white/20"
                }`}
              />
            ))}
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center mb-4">{error}</p>
          )}

          {/* Step indicator */}
          <div className="flex justify-center gap-3 mb-8">
            {["create", "confirm"].map((s, i) => (
              <div key={s} className={`flex items-center gap-1.5 text-xs font-semibold ${step === s ? "text-[#3cbfb0]" : step === "confirm" && i === 0 ? "text-[#8fa3be]" : "text-[#8fa3be]/40"}`}>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  (step === "confirm" && i === 0) ? "bg-[#3cbfb0] text-white"
                  : step === s ? "border-2 border-[#3cbfb0]"
                  : "bg-white/10"
                }`}>{i + 1}</div>
                {s === "create" ? "Create" : "Confirm"}
              </div>
            ))}
          </div>

          {/* Numpad */}
          <div className="grid grid-cols-3 gap-3 max-w-[280px] mx-auto">
            {keys.map((key, i) => (
              <button
                key={i}
                onClick={() => handleKey(key)}
                className={`h-16 rounded-2xl text-xl font-semibold flex items-center justify-center border-none cursor-pointer transition-all duration-150 ${
                  key === "" ? "bg-transparent cursor-default"
                  : key === "⌫" ? "bg-white/10 text-white hover:bg-white/15 active:scale-95"
                  : "bg-white/8 text-white hover:bg-[#3cbfb0]/20 hover:border-[#3cbfb0]/30 active:scale-95 border border-white/10"
                }`}
              >
                {key === "⌫" ? <Delete size={20} /> : key}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
