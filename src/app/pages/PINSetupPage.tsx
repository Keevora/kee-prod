import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, Delete } from "lucide-react";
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
    if (key === "⌫") {
      setActivePin(p => p.slice(0, -1));
      setError("");
      return;
    }
    if (key === "") return;
    if (activePin.length >= 6) return;

    const newPin = activePin + key;
    setActivePin(newPin);

    if (newPin.length === 6) {
      if (step === "create") {
        setTimeout(() => setStep("confirm"), 300);
      } else {
        if (newPin === pin) {
          setTimeout(() => navigate("/setup-biometrics"), 400);
        } else {
          setError("PINs do not match. Please try again.");
          setTimeout(() => {
            setConfirmPin("");
            setError("");
          }, 1500);
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1b3e] flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm mx-auto flex flex-col min-h-screen">
        {/* Header */}
        <div className="pt-12 pb-6">
          <button
            onClick={() => { if (step === "confirm") { setStep("create"); setConfirmPin(""); setError(""); } else navigate("/otp"); }}
            className="flex items-center gap-2 text-[#8fa3be] hover:text-white bg-transparent border-none cursor-pointer mb-8 transition-colors"
          >
            <ChevronLeft size={20} />
            <span className="text-sm">Back</span>
          </button>

          <div className="flex justify-center mb-6">
            <KeevorLogo size={36} />
          </div>

          <h2 className="text-white text-center mb-2" style={{ fontSize: "1.75rem", fontWeight: 800 }}>
            {step === "create" ? "Create your PIN" : "Confirm your PIN"}
          </h2>
          <p className="text-[#8fa3be] text-sm text-center leading-relaxed">
            {step === "create"
              ? "Choose a 6-digit PIN to protect your vault. Don't share this with anyone."
              : "Enter the same PIN again to confirm."}
          </p>
        </div>

        {/* PIN dots */}
        <div className="flex justify-center gap-4 mb-3">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-full transition-all duration-200 ${
                i < activePin.length
                  ? "bg-[#3cbfb0] scale-110"
                  : "bg-white/20"
              }`}
            />
          ))}
        </div>

        {error && (
          <p className="text-red-400 text-sm text-center mb-4">{error}</p>
        )}

        <div className="flex-1" />

        {/* Numpad */}
        <div className="grid grid-cols-3 gap-4 px-6 pb-12">
          {keys.map((key, i) => (
            <button
              key={i}
              onClick={() => handleKey(key)}
              className={`h-16 rounded-2xl text-xl font-semibold flex items-center justify-center border-none cursor-pointer transition-all duration-150 ${
                key === ""
                  ? "bg-transparent cursor-default"
                  : key === "⌫"
                  ? "bg-white/10 text-white hover:bg-white/15 active:scale-95"
                  : "bg-white/10 text-white hover:bg-white/15 active:scale-95 hover:bg-[#3cbfb0]/20"
              }`}
            >
              {key === "⌫" ? <Delete size={20} /> : key}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
