import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ChevronRight, Upload, UserCheck, Users, Clock,
  CheckCircle, Download, Shield, AlertTriangle, ArrowLeft, Check,
} from "lucide-react";
import { KeevorLogo } from "../components/KeevorLogo";

type ClaimStep = "intro" | "identity" | "documents" | "multiparty" | "review" | "countdown" | "granted";
const stepOrder: ClaimStep[] = ["intro", "identity", "documents", "multiparty", "review", "countdown", "granted"];
const stepLabels = ["Initiate", "Identity", "Documents", "Multi-Party", "Review", "Countdown", "Access"];

export function ClaimPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<ClaimStep>("intro");
  const [vaultOwner, setVaultOwner] = useState("");
  const [relationship, setRelationship] = useState("");
  const [fileUploaded, setFileUploaded] = useState(false);
  const [supportingUploaded, setSupportingUploaded] = useState(false);
  const [confirmedCount, setConfirmedCount] = useState(1);

  const stepIdx = stepOrder.indexOf(step);
  const next = () => { if (stepIdx < stepOrder.length - 1) setStep(stepOrder[stepIdx + 1]); };
  const prev = () => { if (stepIdx > 0) setStep(stepOrder[stepIdx - 1]); else navigate("/"); };

  const canProceed = () => {
    if (step === "identity") return vaultOwner.length > 2 && relationship.length > 2;
    if (step === "documents") return fileUploaded;
    if (step === "multiparty") return confirmedCount >= 2;
    return true;
  };

  return (
    <div className="min-h-screen bg-[#0d1b3e]">
      {/* Header */}
      <header className="h-16 bg-[#060f22]/80 backdrop-blur border-b border-white/8 flex items-center justify-between px-6 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button onClick={prev} className="flex items-center gap-1.5 text-[#8fa3be] hover:text-white bg-transparent border-none cursor-pointer text-sm transition-colors">
            <ArrowLeft size={16} />
            Back
          </button>
          <div className="w-px h-4 bg-white/15" />
          <div className="flex items-center gap-2">
            <KeevorLogo size={24} />
            <span className="text-white font-bold text-sm">Claim Process</span>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-3 py-1.5">
          <AlertTriangle size={12} className="text-red-400" />
          <span className="text-red-400 text-xs font-semibold">Verified Process Only</span>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Progress steps */}
        {step !== "granted" && (
          <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-2">
            {stepLabels.slice(0, -1).map((label, i) => (
              <div key={i} className="flex items-center gap-2 flex-shrink-0">
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  i < stepIdx ? "bg-[#3cbfb0] text-white"
                  : i === stepIdx ? "bg-[#3cbfb0]/20 border border-[#3cbfb0] text-[#3cbfb0]"
                  : "bg-white/5 border border-white/10 text-[#8fa3be]"
                }`}>
                  {i < stepIdx ? <Check size={10} /> : <span>{i + 1}</span>}
                  <span>{label}</span>
                </div>
                {i < stepLabels.length - 2 && (
                  <div className={`w-6 h-px ${i < stepIdx ? "bg-[#3cbfb0]" : "bg-white/15"}`} />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Content + sidebar grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">

            {/* Intro */}
            {step === "intro" && (
              <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-8">
                <div className="flex items-start gap-5 mb-6">
                  <div className="w-16 h-16 bg-[#3cbfb0]/15 border border-[#3cbfb0]/30 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <span className="text-3xl">🔓</span>
                  </div>
                  <div>
                    <h2 className="text-white mb-2" style={{ fontSize: "1.5rem", fontWeight: 800 }}>Initiate a Vault Claim</h2>
                    <p className="text-[#8fa3be] text-sm leading-relaxed">
                      This process allows verified beneficiaries to claim access to a deceased person's Keevora vault. All claims are subject to rigorous verification.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-amber-400/10 border border-amber-400/20 rounded-xl p-5 mb-6">
                  <AlertTriangle size={18} className="text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-amber-400 font-semibold mb-1">Legal Warning</p>
                    <p className="text-[#d0d8e4] text-sm leading-relaxed">
                      This process requires genuine documentation and verified identity. False claims are a serious legal offence and will be reported to the appropriate authorities.
                    </p>
                  </div>
                </div>

                <div className="bg-white/3 border border-white/8 rounded-xl p-5">
                  <p className="text-white font-semibold mb-4">What you'll need:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      "Your government-issued ID (NIN, Passport, Driver's License)",
                      "Death certificate of the vault owner",
                      "Supporting documents (obituary, court order, etc.)",
                      "Confirmation from 2+ other trusted beneficiaries",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <div className="w-5 h-5 bg-[#3cbfb0]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle size={11} className="text-[#3cbfb0]" />
                        </div>
                        <p className="text-[#8fa3be] text-sm">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Identity */}
            {step === "identity" && (
              <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-8">
                <h2 className="text-white mb-2" style={{ fontSize: "1.4rem", fontWeight: 800 }}>Confirm Your Identity</h2>
                <p className="text-[#8fa3be] text-sm mb-6">Provide your details and your relationship to the vault owner.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {[
                    { label: "Your Full Name", placeholder: "As on your ID", value: "", col: 1 },
                    { label: "Your Phone Number", placeholder: "+234 8XX XXX XXXX", value: "", col: 1 },
                  ].map(({ label, placeholder }) => (
                    <div key={label}>
                      <label className="text-[#d0d8e4] text-sm mb-1.5 block font-medium">{label}</label>
                      <input
                        type="text"
                        placeholder={placeholder}
                        className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="text-[#d0d8e4] text-sm mb-1.5 block font-medium">Vault Owner's Full Name</label>
                    <input
                      type="text"
                      value={vaultOwner}
                      onChange={(e) => setVaultOwner(e.target.value)}
                      placeholder="Deceased person's name"
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[#d0d8e4] text-sm mb-1.5 block font-medium">Your Relationship</label>
                    <input
                      type="text"
                      value={relationship}
                      onChange={(e) => setRelationship(e.target.value)}
                      placeholder="e.g. Spouse, Child, Lawyer"
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
                    />
                  </div>
                  <div className="col-span-1 sm:col-span-2">
                    <label className="text-[#d0d8e4] text-sm mb-1.5 block font-medium">Upload Your ID Document</label>
                    <div className="border-2 border-dashed border-white/20 hover:border-[#3cbfb0]/50 rounded-xl p-8 text-center cursor-pointer transition-colors">
                      <Upload size={28} className="text-[#8fa3be] mx-auto mb-3" />
                      <p className="text-white text-sm font-semibold mb-1">Click to upload or drag & drop</p>
                      <p className="text-[#8fa3be] text-xs">NIN, Passport, or Driver's License · PDF, JPG, PNG</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Documents */}
            {step === "documents" && (
              <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-8">
                <h2 className="text-white mb-2" style={{ fontSize: "1.4rem", fontWeight: 800 }}>Upload Documents</h2>
                <p className="text-[#8fa3be] text-sm mb-6">Upload the death certificate and any supporting documentation.</p>
                <div className="space-y-5">
                  <div>
                    <label className="text-[#d0d8e4] text-sm mb-2 block font-medium">Death Certificate <span className="text-red-400">*</span></label>
                    <div
                      className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${fileUploaded ? "border-[#3cbfb0]/60 bg-[#3cbfb0]/8" : "border-white/20 hover:border-[#3cbfb0]/40"}`}
                      onClick={() => setFileUploaded(!fileUploaded)}
                    >
                      {fileUploaded ? (
                        <div className="flex flex-col items-center gap-2">
                          <CheckCircle size={32} className="text-[#3cbfb0]" />
                          <p className="text-[#3cbfb0] font-semibold">death_certificate.pdf</p>
                          <p className="text-[#8fa3be] text-xs">Click to remove</p>
                        </div>
                      ) : (
                        <>
                          <Upload size={32} className="text-[#8fa3be] mx-auto mb-3" />
                          <p className="text-white font-semibold mb-1">Upload Death Certificate</p>
                          <p className="text-[#8fa3be] text-sm">PDF, JPG, PNG · Max 10 MB</p>
                        </>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="text-[#d0d8e4] text-sm mb-2 block font-medium">Supporting Documents <span className="text-[#8fa3be] font-normal">(optional)</span></label>
                    <div
                      className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${supportingUploaded ? "border-[#3cbfb0]/40 bg-[#3cbfb0]/5" : "border-white/20 hover:border-[#3cbfb0]/30"}`}
                      onClick={() => setSupportingUploaded(!supportingUploaded)}
                    >
                      {supportingUploaded ? (
                        <div className="flex items-center justify-center gap-2">
                          <CheckCircle size={18} className="text-[#3cbfb0]" />
                          <p className="text-[#3cbfb0] font-medium">2 supporting files added</p>
                        </div>
                      ) : (
                        <p className="text-[#8fa3be] text-sm">Obituary, probate letter, court order, etc.</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-white/3 border border-white/8 rounded-xl p-4">
                    <Shield size={15} className="text-[#3cbfb0] flex-shrink-0 mt-0.5" />
                    <p className="text-[#8fa3be] text-sm">All documents are encrypted and only accessible by Keevora's authorized verification team.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Multi-party */}
            {step === "multiparty" && (
              <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-8">
                <h2 className="text-white mb-2" style={{ fontSize: "1.4rem", fontWeight: 800 }}>Multi-Party Confirmation</h2>
                <p className="text-[#8fa3be] text-sm mb-6">At least 2 of 3 trusted contacts must confirm this claim (2-of-3 rule).</p>

                <div className="space-y-3 mb-5">
                  {[
                    { name: "Sarah Adeyemi", role: "Wife · Initiator", status: "confirmed", initials: "SA" },
                    { name: "James Adeyemi", role: "Son", status: confirmedCount >= 2 ? "confirmed" : "pending", initials: "JA" },
                    { name: "Michael Okafor", role: "Business Partner", status: "pending", initials: "MO" },
                  ].map((c) => (
                    <div key={c.name} className={`flex items-center gap-4 p-4 rounded-2xl border ${c.status === "confirmed" ? "bg-[#3cbfb0]/8 border-[#3cbfb0]/30" : "bg-white/3 border-white/8"}`}>
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1a3a6b] to-[#3cbfb0] flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-sm">{c.initials}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-semibold">{c.name}</p>
                        <p className="text-[#8fa3be] text-sm">{c.role}</p>
                      </div>
                      <div className={`flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full ${c.status === "confirmed" ? "bg-[#3cbfb0]/20 text-[#3cbfb0]" : "bg-amber-400/15 text-amber-400"}`}>
                        {c.status === "confirmed" ? <CheckCircle size={13} /> : <Clock size={13} />}
                        {c.status === "confirmed" ? "Confirmed" : "Awaiting"}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between bg-white/5 border border-white/8 rounded-xl p-4 mb-4">
                  <div>
                    <p className="text-white font-semibold">Confirmations received</p>
                    <p className="text-[#8fa3be] text-sm">Minimum 2 required to proceed</p>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-[#3cbfb0] font-black" style={{ fontSize: "2rem" }}>{Math.min(confirmedCount, 3)}</span>
                    <span className="text-[#8fa3be] text-lg">/3</span>
                  </div>
                </div>

                {confirmedCount < 2 && (
                  <button onClick={() => setConfirmedCount(2)} className="bg-white/5 border border-white/15 text-[#8fa3be] px-4 py-2.5 rounded-xl text-sm cursor-pointer hover:bg-white/10 transition-colors">
                    Simulate: James Confirms (Demo)
                  </button>
                )}
              </div>
            )}

            {/* Review */}
            {step === "review" && (
              <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-blue-500/15 border border-blue-500/30 rounded-2xl flex items-center justify-center">
                    <UserCheck size={28} className="text-blue-400" />
                  </div>
                  <div>
                    <h2 className="text-white" style={{ fontSize: "1.4rem", fontWeight: 800 }}>Under Admin Review</h2>
                    <p className="text-[#8fa3be] text-sm">Estimated: 24–48 hours</p>
                  </div>
                </div>
                <div className="bg-white/3 border border-white/8 rounded-xl p-5 mb-5">
                  <p className="text-[#8fa3be] text-xs font-semibold uppercase tracking-wider mb-4">Submission Summary</p>
                  <div className="grid grid-cols-2 gap-y-3">
                    {[
                      { label: "Vault Owner", value: vaultOwner || "John Adeyemi" },
                      { label: "Claimant", value: "Sarah Adeyemi" },
                      { label: "Relationship", value: relationship || "Wife" },
                      { label: "Documents", value: "2 files uploaded" },
                      { label: "Confirmations", value: "2/3 confirmed" },
                      { label: "Status", value: "Under Review" },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <p className="text-[#8fa3be] text-xs">{label}</p>
                        <p className="text-white text-sm font-semibold mt-0.5">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-xl p-4">
                  <Shield size={15} className="text-[#3cbfb0] flex-shrink-0 mt-0.5" />
                  <p className="text-[#d0d8e4] text-sm leading-relaxed">You'll be notified via email and SMS once the review is complete. The process includes document authentication and may involve contacting other beneficiaries.</p>
                </div>
              </div>
            )}

            {/* Countdown */}
            {step === "countdown" && (
              <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-8">
                <div className="flex flex-col sm:flex-row items-center gap-8">
                  <div className="relative w-40 h-40 flex-shrink-0">
                    <svg className="w-40 h-40 -rotate-90" viewBox="0 0 160 160">
                      <circle cx="80" cy="80" r="68" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
                      <circle cx="80" cy="80" r="68" fill="none" stroke="#3cbfb0" strokeWidth="8"
                        strokeDasharray={`${2 * Math.PI * 68 * 0.35} ${2 * Math.PI * 68 * 0.65}`} strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-white font-black" style={{ fontSize: "2.5rem" }}>9</span>
                      <span className="text-[#8fa3be] text-sm">days left</span>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-white mb-3" style={{ fontSize: "1.4rem", fontWeight: 800 }}>Mandatory Wait Period</h2>
                    <p className="text-[#8fa3be] text-sm leading-relaxed mb-4">
                      Your claim has been approved. A 14-day waiting period is in effect to allow for any disputes or challenges. Vault access will be granted on <span className="text-white font-semibold">April 2, 2026</span>.
                    </p>
                    <div className="mb-2">
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#3cbfb0] to-[#5dd5c7] rounded-full" style={{ width: "35%" }} />
                      </div>
                      <div className="flex justify-between mt-1.5">
                        <span className="text-[#8fa3be] text-xs">Approved Mar 19</span>
                        <span className="text-[#3cbfb0] text-xs font-semibold">Access Apr 2</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Granted */}
            {step === "granted" && (
              <div className="space-y-6">
                <div className="bg-[#0d1b3e] border border-[#3cbfb0]/30 rounded-2xl p-8 text-center">
                  <div className="w-24 h-24 bg-[#3cbfb0]/20 border-2 border-[#3cbfb0] rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle size={48} className="text-[#3cbfb0]" />
                  </div>
                  <h2 className="text-white mb-2" style={{ fontSize: "1.5rem", fontWeight: 800 }}>Vault Access Granted</h2>
                  <p className="text-[#8fa3be] text-sm mb-3">You have secure, time-limited access to John Adeyemi's vault. All activity is permanently logged.</p>
                  <div className="inline-flex items-center gap-2 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-full px-4 py-2">
                    <Shield size={13} className="text-[#3cbfb0]" />
                    <span className="text-[#3cbfb0] text-sm font-semibold">Access expires in 72 hours</span>
                  </div>
                </div>

                <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-white/8">
                    <h3 className="text-white font-bold">Available Items</h3>
                  </div>
                  {[
                    { emoji: "📄", label: "Last Will & Testament", size: "2.4 MB", type: "Legal" },
                    { emoji: "🏦", label: "Financial Records", size: "1.1 MB", type: "Banking" },
                    { emoji: "💌", label: "Personal Letter to Sarah", size: "0.3 MB", type: "Instructions" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-4 px-6 py-4 border-b border-white/5 last:border-0">
                      <span className="text-2xl">{item.emoji}</span>
                      <div className="flex-1">
                        <p className="text-white font-semibold">{item.label}</p>
                        <p className="text-[#8fa3be] text-xs">{item.type} · {item.size}</p>
                      </div>
                      <button className="flex items-center gap-1.5 bg-[#3cbfb0]/15 text-[#3cbfb0] hover:bg-[#3cbfb0]/25 px-4 py-2 rounded-xl text-sm font-semibold border-none cursor-pointer transition-colors">
                        <Download size={14} />
                        Download
                      </button>
                    </div>
                  ))}
                </div>

                <button onClick={() => navigate("/")} className="w-full bg-white/8 hover:bg-white/12 border border-white/15 text-white py-4 rounded-2xl font-semibold cursor-pointer transition-colors text-center">
                  Return to Home
                </button>
              </div>
            )}

            {/* Next button */}
            {step !== "granted" && (
              <div className="flex justify-end mt-6">
                <button
                  onClick={next}
                  disabled={!canProceed()}
                  className="flex items-center gap-2 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white px-8 py-3 rounded-xl font-semibold border-none cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xl"
                >
                  {step === "review" ? "Simulate Approval (Demo)"
                    : step === "countdown" ? "Simulate Access Grant"
                    : "Continue"}
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-5">
              <p className="text-[#8fa3be] text-xs font-semibold uppercase tracking-wider mb-4">Claim Progress</p>
              <div className="space-y-3">
                {stepLabels.slice(0, -1).map((label, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      i < stepIdx ? "bg-[#3cbfb0]"
                      : i === stepIdx ? "border-2 border-[#3cbfb0]"
                      : "bg-white/10"
                    }`}>
                      {i < stepIdx && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-sm ${i === stepIdx ? "text-[#3cbfb0] font-semibold" : i < stepIdx ? "text-[#8fa3be]" : "text-[#8fa3be]/40"}`}>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-5">
              <p className="text-[#8fa3be] text-xs font-semibold uppercase tracking-wider mb-3">Security Notes</p>
              <div className="space-y-2.5">
                {[
                  "All documents encrypted in transit and at rest",
                  "Identity verified against government records",
                  "2-of-3 multi-party confirmation required",
                  "14-day mandatory escalation delay",
                  "All access permanently audited",
                ].map((note) => (
                  <div key={note} className="flex items-start gap-2">
                    <Shield size={11} className="text-[#3cbfb0] flex-shrink-0 mt-0.5" />
                    <p className="text-[#8fa3be] text-xs">{note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-red-500/8 border border-red-500/20 rounded-2xl p-4">
              <p className="text-red-400 font-semibold text-sm mb-2">Need help?</p>
              <p className="text-[#8fa3be] text-xs mb-3">Contact our support team 24/7 for assistance with your claim.</p>
              <button className="text-[#3cbfb0] text-xs font-semibold bg-transparent border-none cursor-pointer">
                Contact Support →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
