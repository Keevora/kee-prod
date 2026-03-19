import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ChevronLeft, ChevronRight, Upload, UserCheck, Users,
  Clock, CheckCircle, Download, Shield, AlertTriangle,
} from "lucide-react";
import { KeevorLogo } from "../components/KeevorLogo";

type ClaimStep =
  | "intro"
  | "identity"
  | "documents"
  | "multiparty"
  | "review"
  | "countdown"
  | "granted";

const claimSteps = [
  "Intro",
  "Identity",
  "Documents",
  "Multi-Party",
  "Review",
  "Countdown",
  "Access",
];

export function ClaimPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<ClaimStep>("intro");
  const [vaultOwner, setVaultOwner] = useState("");
  const [relationship, setRelationship] = useState("");
  const [fileUploaded, setFileUploaded] = useState(false);
  const [supportingUploaded, setSupportingUploaded] = useState(false);
  const [confirmedCount, setConfirmedCount] = useState(1);

  const stepIndex = claimSteps.findIndex(
    (_, i) =>
      ["intro", "identity", "documents", "multiparty", "review", "countdown", "granted"][i] === step
  );

  const nextStep = () => {
    const steps: ClaimStep[] = ["intro", "identity", "documents", "multiparty", "review", "countdown", "granted"];
    const idx = steps.indexOf(step);
    if (idx < steps.length - 1) setStep(steps[idx + 1]);
  };

  const prevStep = () => {
    const steps: ClaimStep[] = ["intro", "identity", "documents", "multiparty", "review", "countdown", "granted"];
    const idx = steps.indexOf(step);
    if (idx > 0) setStep(steps[idx - 1]);
    else navigate("/");
  };

  const canProceed = () => {
    if (step === "identity") return vaultOwner.length > 2 && relationship.length > 2;
    if (step === "documents") return fileUploaded;
    if (step === "multiparty") return confirmedCount >= 2;
    return true;
  };

  return (
    <div className="min-h-screen bg-[#0d1b3e] flex flex-col items-center justify-start px-4">
      <div className="w-full max-w-sm mx-auto flex flex-col min-h-screen">
        {/* Header */}
        <div className="pt-10 pb-4">
          <div className="flex items-center gap-3 mb-5">
            <button
              onClick={prevStep}
              className="w-9 h-9 bg-white/8 rounded-xl flex items-center justify-center border-none cursor-pointer hover:bg-white/15 transition-colors"
            >
              <ChevronLeft size={20} className="text-white" />
            </button>
            <div className="flex items-center gap-2 flex-1">
              <KeevorLogo size={24} />
              <span className="text-white font-bold text-sm">Keevora</span>
              <span className="text-[#8fa3be] text-xs ml-1">Claim Process</span>
            </div>
          </div>

          {/* Progress */}
          {step !== "granted" && (
            <div className="flex gap-1">
              {claimSteps.slice(0, -1).map((_, i) => (
                <div
                  key={i}
                  className="flex-1 h-1 rounded-full transition-all duration-300"
                  style={{ background: i <= stepIndex ? "#3cbfb0" : "rgba(255,255,255,0.1)" }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Step content */}
        <div className="flex-1 pb-4">

          {/* Step 0: Intro */}
          {step === "intro" && (
            <div>
              <div className="w-16 h-16 bg-[#3cbfb0]/15 border border-[#3cbfb0]/30 rounded-2xl flex items-center justify-center mb-5">
                <span className="text-3xl">🔓</span>
              </div>
              <h2 className="text-white mb-3" style={{ fontSize: "1.6rem", fontWeight: 800 }}>
                Initiate a Vault Claim
              </h2>
              <p className="text-[#8fa3be] text-sm leading-relaxed mb-5">
                This process allows you to claim access to a deceased person's Keevora vault as a verified beneficiary.
              </p>

              <div className="bg-amber-400/10 border border-amber-400/20 rounded-xl p-4 mb-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle size={16} className="text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-amber-400 font-semibold text-sm mb-1">Important Notice</p>
                    <p className="text-[#d0d8e4] text-xs leading-relaxed">
                      This process requires real documentation and identity verification.
                      False claims are a serious offence and will be reported to authorities.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <p className="text-white font-semibold text-sm mb-3">What you'll need:</p>
                {[
                  "Your identity document (NIN, Passport, or Driver's License)",
                  "Death certificate of the vault owner",
                  "Supporting documents (obituary, court order, etc.)",
                  "Confirmation from 2 other trusted beneficiaries",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5 mb-2 last:mb-0">
                    <div className="w-5 h-5 bg-[#3cbfb0]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle size={11} className="text-[#3cbfb0]" />
                    </div>
                    <p className="text-[#8fa3be] text-xs leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Identity */}
          {step === "identity" && (
            <div>
              <h2 className="text-white mb-2" style={{ fontSize: "1.4rem", fontWeight: 800 }}>Confirm Identity</h2>
              <p className="text-[#8fa3be] text-sm mb-5">Provide your details and relationship to the vault owner.</p>

              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-[#d0d8e4] text-sm mb-1.5 block">Your Full Name</label>
                  <input
                    type="text"
                    placeholder="As it appears on your ID"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[#d0d8e4] text-sm mb-1.5 block">Vault Owner's Name</label>
                  <input
                    type="text"
                    value={vaultOwner}
                    onChange={(e) => setVaultOwner(e.target.value)}
                    placeholder="Deceased person's full name"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[#d0d8e4] text-sm mb-1.5 block">Your Relationship</label>
                  <input
                    type="text"
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value)}
                    placeholder="e.g. Spouse, Child, Business Partner"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
                  />
                </div>

                {/* ID upload */}
                <div>
                  <label className="text-[#d0d8e4] text-sm mb-1.5 block">Upload Your ID Document</label>
                  <div className="border-2 border-dashed border-white/20 rounded-xl p-6 text-center">
                    <Upload size={24} className="text-[#8fa3be] mx-auto mb-2" />
                    <p className="text-[#8fa3be] text-xs">Tap to upload NIN, Passport, or Driver's License</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Documents */}
          {step === "documents" && (
            <div>
              <h2 className="text-white mb-2" style={{ fontSize: "1.4rem", fontWeight: 800 }}>Upload Documents</h2>
              <p className="text-[#8fa3be] text-sm mb-5">Upload the death certificate and any supporting documentation.</p>

              {/* Death certificate */}
              <div className="mb-4">
                <label className="text-[#d0d8e4] text-sm mb-2 block">Death Certificate <span className="text-red-400">*</span></label>
                <div
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${fileUploaded ? "border-[#3cbfb0]/60 bg-[#3cbfb0]/10" : "border-white/20 hover:border-white/30"}`}
                  onClick={() => setFileUploaded(!fileUploaded)}
                >
                  {fileUploaded ? (
                    <div className="flex flex-col items-center gap-2">
                      <CheckCircle size={24} className="text-[#3cbfb0]" />
                      <p className="text-[#3cbfb0] text-sm font-medium">death_certificate.pdf</p>
                      <p className="text-[#8fa3be] text-xs">Tap to remove</p>
                    </div>
                  ) : (
                    <>
                      <Upload size={24} className="text-[#8fa3be] mx-auto mb-2" />
                      <p className="text-white text-sm font-medium mb-1">Upload Death Certificate</p>
                      <p className="text-[#8fa3be] text-xs">PDF, JPG, or PNG · Max 10MB</p>
                    </>
                  )}
                </div>
              </div>

              {/* Supporting docs */}
              <div>
                <label className="text-[#d0d8e4] text-sm mb-2 block">Supporting Documents (optional)</label>
                <div
                  className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all ${supportingUploaded ? "border-[#3cbfb0]/60 bg-[#3cbfb0]/10" : "border-white/20 hover:border-white/30"}`}
                  onClick={() => setSupportingUploaded(!supportingUploaded)}
                >
                  {supportingUploaded ? (
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle size={16} className="text-[#3cbfb0]" />
                      <p className="text-[#3cbfb0] text-sm font-medium">2 files uploaded</p>
                    </div>
                  ) : (
                    <>
                      <Upload size={20} className="text-[#8fa3be] mx-auto mb-1" />
                      <p className="text-[#8fa3be] text-xs">Obituary, probate letter, court order, etc.</p>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 bg-white/5 rounded-xl p-3">
                <Shield size={14} className="text-[#3cbfb0] flex-shrink-0 mt-0.5" />
                <p className="text-[#8fa3be] text-xs">Documents are encrypted and will only be accessed by Keevora's verification team.</p>
              </div>
            </div>
          )}

          {/* Step 3: Multi-party */}
          {step === "multiparty" && (
            <div>
              <h2 className="text-white mb-2" style={{ fontSize: "1.4rem", fontWeight: 800 }}>Multi-Party Confirmation</h2>
              <p className="text-[#8fa3be] text-sm mb-5">At least 2 of 3 trusted contacts must confirm this claim (2-of-3 rule).</p>

              <div className="flex flex-col gap-3 mb-5">
                {[
                  { name: "Sarah Adeyemi", relation: "Wife · Initiator", status: "confirmed", initials: "SA" },
                  { name: "James Adeyemi", relation: "Son", status: confirmedCount >= 2 ? "confirmed" : "pending", initials: "JA" },
                  { name: "Michael Okafor", relation: "Business Partner", status: "pending", initials: "MO" },
                ].map((contact) => (
                  <div
                    key={contact.name}
                    className={`flex items-center gap-3 p-4 rounded-2xl border ${contact.status === "confirmed" ? "bg-[#3cbfb0]/10 border-[#3cbfb0]/30" : "bg-white/5 border-white/10"}`}
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1a3a6b] to-[#3cbfb0] flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">{contact.initials}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm font-semibold">{contact.name}</p>
                      <p className="text-[#8fa3be] text-xs">{contact.relation}</p>
                    </div>
                    <div className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${contact.status === "confirmed" ? "bg-[#3cbfb0]/20 text-[#3cbfb0]" : "bg-amber-400/15 text-amber-400"}`}>
                      {contact.status === "confirmed" ? <CheckCircle size={11} /> : <Clock size={11} />}
                      {contact.status === "confirmed" ? "Confirmed" : "Pending"}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl p-4">
                <div>
                  <p className="text-white text-sm font-semibold">Confirmations received</p>
                  <p className="text-[#8fa3be] text-xs">Need 2 of 3 to proceed</p>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-[#3cbfb0] font-black text-2xl">{Math.min(confirmedCount, 3)}</span>
                  <span className="text-[#8fa3be] text-sm">/3</span>
                </div>
              </div>

              {confirmedCount < 2 && (
                <button
                  onClick={() => setConfirmedCount(2)}
                  className="w-full mt-3 bg-white/5 border border-white/10 text-[#8fa3be] py-3 rounded-xl text-sm cursor-pointer hover:bg-white/8 transition-colors"
                >
                  Simulate: James Confirms (Demo)
                </button>
              )}
            </div>
          )}

          {/* Step 4: Admin Review */}
          {step === "review" && (
            <div>
              <div className="flex flex-col items-center text-center mb-6">
                <div className="w-20 h-20 bg-blue-500/15 border border-blue-500/30 rounded-full flex items-center justify-center mb-4">
                  <UserCheck size={36} className="text-blue-400" />
                </div>
                <h2 className="text-white mb-2" style={{ fontSize: "1.4rem", fontWeight: 800 }}>Under Admin Review</h2>
                <p className="text-[#8fa3be] text-sm leading-relaxed max-w-xs">
                  Keevora's verification team is reviewing your submitted documents. This typically takes 24–48 hours.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-4">
                <p className="text-[#8fa3be] text-xs font-semibold uppercase tracking-wider mb-3">Submission Summary</p>
                {[
                  { label: "Vault Owner", value: vaultOwner || "John Adeyemi" },
                  { label: "Claimant", value: "Sarah Adeyemi" },
                  { label: "Relationship", value: relationship || "Wife" },
                  { label: "Documents", value: "2 files uploaded" },
                  { label: "Confirmations", value: "2/3 confirmed" },
                  { label: "Status", value: "Under Review" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between py-2 border-b border-white/8 last:border-0">
                    <span className="text-[#8fa3be] text-xs">{label}</span>
                    <span className="text-white text-xs font-medium">{value}</span>
                  </div>
                ))}
              </div>

              <div className="bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-xl p-4">
                <p className="text-[#d0d8e4] text-xs leading-relaxed">
                  You will receive an email and SMS notification once the review is complete. The process includes document authentication and may involve contacting trusted contacts.
                </p>
              </div>
            </div>
          )}

          {/* Step 5: Countdown */}
          {step === "countdown" && (
            <div className="flex flex-col items-center text-center">
              <div className="relative w-36 h-36 mb-6">
                <svg className="w-36 h-36 -rotate-90" viewBox="0 0 144 144">
                  <circle cx="72" cy="72" r="60" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                  <circle
                    cx="72" cy="72" r="60" fill="none"
                    stroke="#3cbfb0" strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 60 * 0.35} ${2 * Math.PI * 60 * 0.65}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-white font-black text-3xl">9</span>
                  <span className="text-[#8fa3be] text-xs">days left</span>
                </div>
              </div>

              <h2 className="text-white mb-3" style={{ fontSize: "1.4rem", fontWeight: 800 }}>Escalation Countdown</h2>
              <p className="text-[#8fa3be] text-sm leading-relaxed max-w-xs mb-5">
                Your claim has been approved. A mandatory 14-day waiting period is in effect to allow for any disputes. Vault access will be granted on <span className="text-white font-semibold">April 2, 2026</span>.
              </p>

              <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#8fa3be] text-xs">Waiting period</span>
                  <span className="text-white text-xs font-semibold">14 days</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-gradient-to-r from-[#3cbfb0] to-[#5dd5c7] rounded-full" style={{ width: "35%" }} />
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8fa3be] text-[10px]">Approved Mar 19</span>
                  <span className="text-[#3cbfb0] text-[10px] font-semibold">Access Apr 2</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Access Granted */}
          {step === "granted" && (
            <div className="flex flex-col items-center text-center pt-4">
              <div className="w-24 h-24 bg-[#3cbfb0]/20 border-2 border-[#3cbfb0] rounded-full flex items-center justify-center mb-6">
                <CheckCircle size={44} className="text-[#3cbfb0]" />
              </div>

              <h2 className="text-white mb-3" style={{ fontSize: "1.5rem", fontWeight: 800 }}>Vault Access Granted</h2>
              <p className="text-[#8fa3be] text-sm leading-relaxed max-w-xs mb-6">
                You now have secure, time-limited access to John Adeyemi's vault. All access is logged permanently.
              </p>

              <div className="flex items-center gap-2 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-xl px-4 py-2.5 mb-8">
                <Shield size={14} className="text-[#3cbfb0]" />
                <span className="text-[#3cbfb0] text-xs font-semibold">Access expires in 72 hours</span>
              </div>

              <div className="w-full flex flex-col gap-3">
                {[
                  { emoji: "📄", label: "Last Will & Testament", size: "2.4 MB" },
                  { emoji: "🏦", label: "Financial Records", size: "1.1 MB" },
                  { emoji: "💌", label: "Personal Letter to Sarah", size: "0.3 MB" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-4">
                    <span className="text-2xl">{item.emoji}</span>
                    <div className="flex-1 text-left">
                      <p className="text-white text-sm font-semibold">{item.label}</p>
                      <p className="text-[#8fa3be] text-xs">{item.size}</p>
                    </div>
                    <button className="flex items-center gap-1.5 bg-[#3cbfb0]/15 text-[#3cbfb0] px-3 py-1.5 rounded-lg text-xs font-semibold border-none cursor-pointer">
                      <Download size={12} />
                      Download
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Next button */}
        {step !== "granted" && (
          <div className="pb-10">
            <button
              onClick={nextStep}
              disabled={!canProceed()}
              className="w-full flex items-center justify-center gap-2 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white py-4 rounded-2xl font-semibold border-none cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xl"
            >
              {step === "review" ? "Simulate Approval (Demo)" : step === "countdown" ? "Simulate Access Grant" : "Continue"}
              <ChevronRight size={18} />
            </button>
          </div>
        )}

        {step === "granted" && (
          <div className="pb-10">
            <button
              onClick={() => navigate("/")}
              className="w-full bg-white/10 border border-white/20 text-white py-4 rounded-2xl font-semibold border-none cursor-pointer transition-all"
            >
              Back to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
