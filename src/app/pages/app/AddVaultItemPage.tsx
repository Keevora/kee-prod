import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, ChevronRight, Lock, Eye, EyeOff, Check, Shield, Upload } from "lucide-react";

type Step = "category" | "details" | "beneficiary" | "release" | "confirm" | "success";

const categories = [
  { id: "credentials", emoji: "🔐", label: "Login Credentials", desc: "Usernames & passwords" },
  { id: "crypto", emoji: "🌱", label: "Crypto / Seed Phrase", desc: "Wallet recovery phrases" },
  { id: "legal", emoji: "📄", label: "Legal Document", desc: "Wills, deeds, contracts" },
  { id: "banking", emoji: "🏦", label: "Bank Account", desc: "Account numbers, cards" },
  { id: "insurance", emoji: "🛡", label: "Insurance Policy", desc: "Life, health, property" },
  { id: "instructions", emoji: "💌", label: "Personal Instructions", desc: "Letters, video wills" },
  { id: "apikeys", emoji: "🔑", label: "API Keys", desc: "Developer credentials" },
  { id: "other", emoji: "📦", label: "Other", desc: "Anything else" },
];

const beneficiaries = [
  { id: "1", name: "Sarah Adeyemi", relation: "Wife", initials: "SA" },
  { id: "2", name: "James Adeyemi", relation: "Son", initials: "JA" },
  { id: "3", name: "Michael Okafor", relation: "Business Partner", initials: "MO" },
  { id: "all", name: "All Beneficiaries", relation: "", initials: "All" },
];

const releaseConditions = [
  { id: "inactivity", label: "Inactivity Trigger", desc: "Release after X days of no login" },
  { id: "death", label: "Death Verification", desc: "Release after verified death notice" },
  { id: "both", label: "Either Trigger", desc: "Whichever comes first" },
  { id: "manual", label: "Manual Only", desc: "I will manually grant access" },
];

const steps: Step[] = ["category", "details", "beneficiary", "release", "confirm", "success"];
const stepLabels = ["Category", "Details", "Beneficiary", "Release", "Confirm"];

export function AddVaultItemPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("category");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [notes, setNotes] = useState("");
  const [showDetail, setShowDetail] = useState(false);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState("");
  const [selectedRelease, setSelectedRelease] = useState("");
  const [pinVerify, setPinVerify] = useState("");

  const stepIndex = steps.indexOf(step);

  const next = () => {
    const idx = steps.indexOf(step);
    if (idx < steps.length - 1) setStep(steps[idx + 1]);
  };

  const back = () => {
    const idx = steps.indexOf(step);
    if (idx > 0) setStep(steps[idx - 1]);
    else navigate("/app/vault");
  };

  const canProceed = () => {
    if (step === "category") return !!selectedCategory;
    if (step === "details") return title.length > 0 && detail.length > 0;
    if (step === "beneficiary") return !!selectedBeneficiary;
    if (step === "release") return !!selectedRelease;
    if (step === "confirm") return pinVerify === "1234";
    return true;
  };

  if (step === "success") {
    return (
      <div className="px-5 pt-8 flex flex-col items-center justify-center min-h-[80vh] text-center">
        <div className="w-24 h-24 bg-[#3cbfb0]/20 border-2 border-[#3cbfb0] rounded-full flex items-center justify-center mb-6 animate-bounce">
          <Check size={40} className="text-[#3cbfb0]" />
        </div>
        <h2 className="text-white mb-3" style={{ fontSize: "1.5rem", fontWeight: 800 }}>
          Item Saved Securely!
        </h2>
        <p className="text-[#8fa3be] text-sm leading-relaxed max-w-xs mb-4">
          <span className="text-[#3cbfb0] font-semibold">"{title}"</span> has been encrypted and stored in your vault.
          It will be released according to your trigger settings.
        </p>
        <div className="flex items-center gap-2 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-xl px-4 py-2.5 mb-8">
          <Lock size={14} className="text-[#3cbfb0]" />
          <span className="text-[#3cbfb0] text-xs font-semibold">AES-256 Encrypted · Zero-Knowledge</span>
        </div>
        <button
          onClick={() => navigate("/app/vault")}
          className="w-full bg-[#3cbfb0] text-white py-4 rounded-2xl font-semibold border-none cursor-pointer hover:bg-[#5dd5c7] transition-colors mb-3"
        >
          View My Vault
        </button>
        <button
          onClick={() => { setStep("category"); setSelectedCategory(""); setTitle(""); setDetail(""); setSelectedBeneficiary(""); setSelectedRelease(""); setPinVerify(""); }}
          className="w-full bg-white/5 text-white py-3.5 rounded-2xl font-medium border border-white/10 cursor-pointer hover:bg-white/10 transition-colors"
        >
          Add Another Item
        </button>
      </div>
    );
  }

  return (
    <div className="px-5 pt-2 pb-4 flex flex-col min-h-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <button onClick={back} className="w-9 h-9 bg-white/8 rounded-xl flex items-center justify-center border-none cursor-pointer hover:bg-white/15 transition-colors flex-shrink-0">
          <ChevronLeft size={20} className="text-white" />
        </button>
        <div className="flex-1">
          <h2 className="text-white font-bold text-base">Add Vault Item</h2>
          <p className="text-[#8fa3be] text-xs">{stepLabels[stepIndex] || "Complete"}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="flex gap-1.5 mb-6">
        {stepLabels.map((_, i) => (
          <div
            key={i}
            className="flex-1 h-1.5 rounded-full transition-all duration-300"
            style={{ background: i <= stepIndex ? "#3cbfb0" : "rgba(255,255,255,0.1)" }}
          />
        ))}
      </div>

      {/* Step content */}
      <div className="flex-1">

        {/* Step 1: Category */}
        {step === "category" && (
          <div>
            <h3 className="text-white font-bold text-lg mb-1">What are you storing?</h3>
            <p className="text-[#8fa3be] text-sm mb-5">Choose the type of item to add to your vault.</p>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex flex-col items-start p-4 rounded-2xl border cursor-pointer text-left transition-all ${
                    selectedCategory === cat.id
                      ? "bg-[#3cbfb0]/15 border-[#3cbfb0] shadow-lg shadow-[#3cbfb0]/10"
                      : "bg-white/5 border-white/10 hover:bg-white/8"
                  }`}
                >
                  <span className="text-2xl mb-2">{cat.emoji}</span>
                  <p className="text-white text-sm font-semibold leading-tight">{cat.label}</p>
                  <p className="text-[#8fa3be] text-[11px] mt-0.5">{cat.desc}</p>
                  {selectedCategory === cat.id && (
                    <div className="absolute top-3 right-3">
                      <Check size={14} className="text-[#3cbfb0]" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Details */}
        {step === "details" && (
          <div>
            <h3 className="text-white font-bold text-lg mb-1">Enter the details</h3>
            <p className="text-[#8fa3be] text-sm mb-5">
              This data will be encrypted locally before being stored.
            </p>
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-[#d0d8e4] text-sm mb-1.5 block">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Coinbase Account"
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
                />
              </div>
              <div>
                <label className="text-[#d0d8e4] text-sm mb-1.5 block">
                  Sensitive Data
                  <span className="text-[#8fa3be] font-normal ml-2 text-xs">(encrypted end-to-end)</span>
                </label>
                <div className="relative">
                  <input
                    type={showDetail ? "text" : "password"}
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    placeholder="Enter credentials, phrase, or ID..."
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3.5 pr-12 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowDetail(!showDetail)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8fa3be] hover:text-white bg-transparent border-none cursor-pointer"
                  >
                    {showDetail ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="text-[#d0d8e4] text-sm mb-1.5 block">Notes (optional)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any additional context or instructions..."
                  rows={3}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors resize-none"
                />
              </div>
              <div className="flex items-center gap-2 bg-[#3cbfb0]/8 border border-[#3cbfb0]/20 rounded-xl p-3">
                <Shield size={14} className="text-[#3cbfb0] flex-shrink-0" />
                <p className="text-[#8fa3be] text-xs">Data is encrypted with AES-256 before leaving your device</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Beneficiary */}
        {step === "beneficiary" && (
          <div>
            <h3 className="text-white font-bold text-lg mb-1">Assign a Beneficiary</h3>
            <p className="text-[#8fa3be] text-sm mb-5">Who should receive this item when triggered?</p>
            <div className="flex flex-col gap-2.5">
              {beneficiaries.map((b) => (
                <button
                  key={b.id}
                  onClick={() => setSelectedBeneficiary(b.id)}
                  className={`flex items-center gap-3 p-4 rounded-2xl border cursor-pointer text-left transition-all ${
                    selectedBeneficiary === b.id
                      ? "bg-[#3cbfb0]/15 border-[#3cbfb0]"
                      : "bg-white/5 border-white/10 hover:bg-white/8"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br from-[#1a3a6b] to-[#3cbfb0] flex items-center justify-center flex-shrink-0`}>
                    <span className="text-white text-xs font-bold">{b.initials}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-semibold">{b.name}</p>
                    {b.relation && <p className="text-[#8fa3be] text-xs">{b.relation}</p>}
                  </div>
                  {selectedBeneficiary === b.id && (
                    <div className="w-6 h-6 bg-[#3cbfb0] rounded-full flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Release condition */}
        {step === "release" && (
          <div>
            <h3 className="text-white font-bold text-lg mb-1">Set Release Condition</h3>
            <p className="text-[#8fa3be] text-sm mb-5">When should this item be released to your beneficiary?</p>
            <div className="flex flex-col gap-3">
              {releaseConditions.map((rc) => (
                <button
                  key={rc.id}
                  onClick={() => setSelectedRelease(rc.id)}
                  className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer text-left transition-all ${
                    selectedRelease === rc.id
                      ? "bg-[#3cbfb0]/15 border-[#3cbfb0]"
                      : "bg-white/5 border-white/10 hover:bg-white/8"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                    selectedRelease === rc.id ? "border-[#3cbfb0] bg-[#3cbfb0]" : "border-white/30"
                  }`}>
                    {selectedRelease === rc.id && <Check size={10} className="text-white" />}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{rc.label}</p>
                    <p className="text-[#8fa3be] text-xs mt-0.5">{rc.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: Confirm with PIN */}
        {step === "confirm" && (
          <div>
            <h3 className="text-white font-bold text-lg mb-1">Confirm & Encrypt</h3>
            <p className="text-[#8fa3be] text-sm mb-5">Enter your PIN to encrypt and save this item. Use <span className="text-[#3cbfb0] font-bold">1234</span> for demo.</p>

            {/* Summary */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-5">
              <p className="text-[#8fa3be] text-xs font-semibold uppercase tracking-wider mb-3">Item Summary</p>
              {[
                { label: "Title", value: title },
                { label: "Category", value: categories.find(c => c.id === selectedCategory)?.label || "" },
                { label: "Beneficiary", value: beneficiaries.find(b => b.id === selectedBeneficiary)?.name || "" },
                { label: "Release", value: releaseConditions.find(r => r.id === selectedRelease)?.label || "" },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between py-1.5 border-b border-white/8 last:border-0">
                  <span className="text-[#8fa3be] text-xs">{label}</span>
                  <span className="text-white text-xs font-medium">{value}</span>
                </div>
              ))}
            </div>

            <div>
              <label className="text-[#d0d8e4] text-sm mb-1.5 block">Enter PIN to confirm</label>
              <input
                type="password"
                value={pinVerify}
                onChange={(e) => setPinVerify(e.target.value)}
                placeholder="Enter 4-digit PIN (demo: 1234)"
                maxLength={6}
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
              />
            </div>
          </div>
        )}
      </div>

      {/* Next button */}
      <div className="pt-5">
        <button
          onClick={next}
          disabled={!canProceed()}
          className="w-full flex items-center justify-center gap-2 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white py-4 rounded-2xl font-semibold text-base border-none cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xl"
        >
          {step === "confirm" ? (
            <>
              <Lock size={18} />
              Encrypt & Save
            </>
          ) : (
            <>
              Continue
              <ChevronRight size={18} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
