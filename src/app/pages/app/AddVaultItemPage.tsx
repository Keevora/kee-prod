import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, ChevronRight, Lock, Eye, EyeOff, Check, Shield, ArrowLeft } from "lucide-react";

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
  { id: "all", name: "All Beneficiaries", relation: "Everyone", initials: "All" },
];

const releaseConditions = [
  { id: "inactivity", label: "Inactivity Trigger", desc: "Release after X days of no login" },
  { id: "death", label: "Death Verification", desc: "Release after verified death notice" },
  { id: "both", label: "Either Trigger", desc: "Whichever comes first" },
  { id: "manual", label: "Manual Only", desc: "I will manually grant access" },
];

const steps: Step[] = ["category", "details", "beneficiary", "release", "confirm", "success"];
const stepLabels = ["Category", "Details", "Beneficiary", "Release", "Review & Confirm"];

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
      <div className="max-w-lg mx-auto flex flex-col items-center justify-center py-20 text-center">
        <div className="w-24 h-24 bg-[#3cbfb0]/20 border-2 border-[#3cbfb0] rounded-full flex items-center justify-center mb-6">
          <Check size={44} className="text-[#3cbfb0]" />
        </div>
        <h2 className="text-white mb-3" style={{ fontSize: "1.75rem", fontWeight: 800 }}>
          Item Saved to Vault
        </h2>
        <p className="text-[#8fa3be] text-base leading-relaxed mb-4">
          <span className="text-[#3cbfb0] font-semibold">"{title}"</span> has been encrypted with AES-256 and stored securely. It will be released according to your trigger conditions.
        </p>
        <div className="flex items-center gap-2 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-xl px-5 py-3 mb-8">
          <Lock size={15} className="text-[#3cbfb0]" />
          <span className="text-[#3cbfb0] text-sm font-semibold">AES-256 Encrypted · Zero-Knowledge · Tamper-proof</span>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/app/vault")}
            className="bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white px-8 py-3 rounded-xl font-semibold border-none cursor-pointer transition-colors"
          >
            View My Vault
          </button>
          <button
            onClick={() => { setStep("category"); setSelectedCategory(""); setTitle(""); setDetail(""); setSelectedBeneficiary(""); setSelectedRelease(""); setPinVerify(""); }}
            className="bg-white/5 hover:bg-white/10 border border-white/15 text-white px-8 py-3 rounded-xl font-semibold cursor-pointer transition-colors"
          >
            Add Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back */}
      <button
        onClick={back}
        className="flex items-center gap-2 text-[#8fa3be] hover:text-white bg-transparent border-none cursor-pointer mb-6 transition-colors"
      >
        <ArrowLeft size={18} />
        <span className="text-sm">{stepIndex === 0 ? "Back to Vault" : "Previous Step"}</span>
      </button>

      {/* Progress steps */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
        {stepLabels.map((label, i) => (
          <div key={i} className="flex items-center gap-2 flex-shrink-0">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              i < stepIndex
                ? "bg-[#3cbfb0] text-white"
                : i === stepIndex
                ? "bg-[#3cbfb0]/20 border border-[#3cbfb0] text-[#3cbfb0]"
                : "bg-white/5 border border-white/10 text-[#8fa3be]"
            }`}>
              {i < stepIndex ? (
                <Check size={10} />
              ) : (
                <span>{i + 1}</span>
              )}
              <span>{label}</span>
            </div>
            {i < stepLabels.length - 1 && (
              <div className={`w-6 h-px ${i < stepIndex ? "bg-[#3cbfb0]" : "bg-white/15"}`} />
            )}
          </div>
        ))}
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main form */}
        <div className="lg:col-span-2 bg-[#0d1b3e] border border-white/8 rounded-2xl p-6">

          {/* Step 1: Category */}
          {step === "category" && (
            <div>
              <h3 className="text-white font-bold text-xl mb-1">What are you storing?</h3>
              <p className="text-[#8fa3be] text-sm mb-6">Choose the type of item to encrypt and add to your vault.</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex flex-col items-start p-4 rounded-2xl border cursor-pointer text-left transition-all relative ${
                      selectedCategory === cat.id
                        ? "bg-[#3cbfb0]/15 border-[#3cbfb0] shadow-lg shadow-[#3cbfb0]/10"
                        : "bg-white/3 border-white/10 hover:bg-white/6"
                    }`}
                  >
                    <span className="text-2xl mb-3">{cat.emoji}</span>
                    <p className="text-white text-sm font-semibold leading-tight">{cat.label}</p>
                    <p className="text-[#8fa3be] text-[11px] mt-1">{cat.desc}</p>
                    {selectedCategory === cat.id && (
                      <div className="absolute top-3 right-3 w-5 h-5 bg-[#3cbfb0] rounded-full flex items-center justify-center">
                        <Check size={11} className="text-white" />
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
              <h3 className="text-white font-bold text-xl mb-1">Enter the details</h3>
              <p className="text-[#8fa3be] text-sm mb-6">Your data is encrypted locally before being stored. We never see your vault contents.</p>
              <div className="grid grid-cols-1 gap-5">
                <div>
                  <label className="text-[#d0d8e4] text-sm mb-2 block font-medium">Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Coinbase Account"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[#d0d8e4] text-sm mb-2 block font-medium">
                    Sensitive Data
                    <span className="text-[#8fa3be] font-normal ml-2 text-xs">(encrypted end-to-end)</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showDetail ? "text" : "password"}
                      value={detail}
                      onChange={(e) => setDetail(e.target.value)}
                      placeholder="Passwords, seed phrase, account number..."
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 pr-12 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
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
                  <label className="text-[#d0d8e4] text-sm mb-2 block font-medium">Notes (optional)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Additional context, instructions, or metadata..."
                    rows={4}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Beneficiary */}
          {step === "beneficiary" && (
            <div>
              <h3 className="text-white font-bold text-xl mb-1">Assign a Beneficiary</h3>
              <p className="text-[#8fa3be] text-sm mb-6">Who should receive this item when your trigger fires?</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {beneficiaries.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBeneficiary(b.id)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer text-left transition-all ${
                      selectedBeneficiary === b.id
                        ? "bg-[#3cbfb0]/15 border-[#3cbfb0]"
                        : "bg-white/3 border-white/10 hover:bg-white/6"
                    }`}
                  >
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1a3a6b] to-[#3cbfb0] flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-xs">{b.initials}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-semibold">{b.name}</p>
                      <p className="text-[#8fa3be] text-xs">{b.relation}</p>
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

          {/* Step 4: Release */}
          {step === "release" && (
            <div>
              <h3 className="text-white font-bold text-xl mb-1">Set Release Condition</h3>
              <p className="text-[#8fa3be] text-sm mb-6">Define when this vault item should be released to your beneficiary.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {releaseConditions.map((rc) => (
                  <button
                    key={rc.id}
                    onClick={() => setSelectedRelease(rc.id)}
                    className={`flex items-start gap-4 p-5 rounded-2xl border cursor-pointer text-left transition-all ${
                      selectedRelease === rc.id
                        ? "bg-[#3cbfb0]/15 border-[#3cbfb0]"
                        : "bg-white/3 border-white/10 hover:bg-white/6"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                      selectedRelease === rc.id ? "border-[#3cbfb0] bg-[#3cbfb0]" : "border-white/30"
                    }`}>
                      {selectedRelease === rc.id && <Check size={10} className="text-white" />}
                    </div>
                    <div>
                      <p className="text-white font-semibold">{rc.label}</p>
                      <p className="text-[#8fa3be] text-sm mt-1">{rc.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Confirm */}
          {step === "confirm" && (
            <div>
              <h3 className="text-white font-bold text-xl mb-1">Review & Encrypt</h3>
              <p className="text-[#8fa3be] text-sm mb-6">
                Enter your PIN to confirm and encrypt this item. Use <span className="text-[#3cbfb0] font-bold">1234</span> for demo.
              </p>

              <div className="bg-white/3 border border-white/8 rounded-2xl p-5 mb-5">
                <p className="text-[#8fa3be] text-xs font-semibold uppercase tracking-wider mb-4">Item Summary</p>
                <div className="grid grid-cols-2 gap-y-3">
                  {[
                    { label: "Title", value: title },
                    { label: "Category", value: categories.find(c => c.id === selectedCategory)?.label || "" },
                    { label: "Beneficiary", value: beneficiaries.find(b => b.id === selectedBeneficiary)?.name || "" },
                    { label: "Release Condition", value: releaseConditions.find(r => r.id === selectedRelease)?.label || "" },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-[#8fa3be] text-xs">{label}</p>
                      <p className="text-white text-sm font-semibold mt-0.5">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[#d0d8e4] text-sm mb-2 block font-medium">Confirm with PIN</label>
                <input
                  type="password"
                  value={pinVerify}
                  onChange={(e) => setPinVerify(e.target.value)}
                  placeholder="Enter your PIN (demo: 1234)"
                  maxLength={6}
                  className="w-full max-w-xs bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
                />
              </div>
            </div>
          )}
        </div>

        {/* Right sidebar: context info */}
        <div className="flex flex-col gap-4">
          <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Shield size={16} className="text-[#3cbfb0]" />
              <h4 className="text-white font-semibold text-sm">Encryption Info</h4>
            </div>
            <div className="space-y-3 text-xs text-[#8fa3be] leading-relaxed">
              <p>🔐 Data is encrypted with <span className="text-white font-medium">AES-256</span> before leaving your browser.</p>
              <p>🔑 Your encryption key is derived from your PIN using <span className="text-white font-medium">PBKDF2</span>.</p>
              <p>🚫 Keevora servers <span className="text-white font-medium">never</span> see your raw data — only encrypted blobs.</p>
              <p>📋 Every action is permanently logged to your <span className="text-white font-medium">audit trail</span>.</p>
            </div>
          </div>

          {selectedCategory && (
            <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-5">
              <h4 className="text-white font-semibold text-sm mb-3">Selected</h4>
              <div className="flex items-center gap-3">
                <span className="text-3xl">{categories.find(c => c.id === selectedCategory)?.emoji}</span>
                <div>
                  <p className="text-white text-sm font-semibold">{categories.find(c => c.id === selectedCategory)?.label}</p>
                  <p className="text-[#8fa3be] text-xs">{categories.find(c => c.id === selectedCategory)?.desc}</p>
                </div>
              </div>
            </div>
          )}

          {/* Step checklist */}
          <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-5">
            <h4 className="text-white font-semibold text-sm mb-3">Progress</h4>
            <div className="space-y-2.5">
              {stepLabels.map((label, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
                    i < stepIndex ? "bg-[#3cbfb0]" : i === stepIndex ? "border-2 border-[#3cbfb0]" : "bg-white/10"
                  }`}>
                    {i < stepIndex && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className={`text-xs ${i === stepIndex ? "text-[#3cbfb0] font-semibold" : i < stepIndex ? "text-[#8fa3be]" : "text-[#8fa3be]/50"}`}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action button */}
      <div className="flex justify-end mt-6">
        <button
          onClick={next}
          disabled={!canProceed()}
          className="flex items-center gap-2 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white px-8 py-3 rounded-xl font-semibold border-none cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xl shadow-[#3cbfb0]/20"
        >
          {step === "confirm" ? (
            <>
              <Lock size={16} />
              Encrypt & Save to Vault
            </>
          ) : (
            <>
              Continue
              <ChevronRight size={16} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
