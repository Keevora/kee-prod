import { useState } from "react";
import { useNavigate } from "react-router";
import { Plus, UserCheck, Clock, Mail, Phone, X, Check, Shield, AlertCircle } from "lucide-react";

const beneficiaries = [
  {
    id: "1", name: "Sarah Adeyemi", relation: "Wife", email: "sarah.adeyemi@gmail.com",
    phone: "+234 802 345 6789", status: "verified", initials: "SA",
    color: "from-[#3cbfb0] to-[#1a3a6b]", share: "50%", items: 5, joined: "Mar 15, 2026",
  },
  {
    id: "2", name: "James Adeyemi", relation: "Son", email: "james.adeyemi@gmail.com",
    phone: "+234 803 456 7890", status: "pending", initials: "JA",
    color: "from-[#2563a8] to-[#1a3a6b]", share: "30%", items: 4, joined: "Invited Mar 15",
  },
  {
    id: "3", name: "Michael Okafor", relation: "Business Partner", email: "michael@businessco.com",
    phone: "+234 701 234 5678", status: "pending", initials: "MO",
    color: "from-[#1a3a6b] to-[#0d1b3e]", share: "20%", items: 3, joined: "Invited Mar 16",
  },
];

export function BeneficiariesPage() {
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newRelation, setNewRelation] = useState("");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-[#8fa3be] text-sm">{beneficiaries.length} contacts · 1 verified · 2-of-3 rule active</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white px-5 py-2.5 rounded-xl text-sm font-semibold border-none cursor-pointer transition-colors shadow-lg shadow-[#3cbfb0]/20 self-start sm:self-auto"
        >
          <Plus size={16} />
          Add Beneficiary
        </button>
      </div>

      {/* Overview cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 bg-[#3cbfb0]/20 rounded-xl flex items-center justify-center">
            <UserCheck size={22} className="text-[#3cbfb0]" />
          </div>
          <div>
            <p className="text-white font-black text-2xl">1</p>
            <p className="text-[#8fa3be] text-sm">Verified Contact</p>
          </div>
        </div>
        <div className="bg-amber-400/10 border border-amber-400/20 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-400/20 rounded-xl flex items-center justify-center">
            <Clock size={22} className="text-amber-400" />
          </div>
          <div>
            <p className="text-white font-black text-2xl">2</p>
            <p className="text-[#8fa3be] text-sm">Pending Verification</p>
          </div>
        </div>
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
            <Shield size={22} className="text-blue-400" />
          </div>
          <div>
            <p className="text-white font-black text-2xl">2/3</p>
            <p className="text-[#8fa3be] text-sm">Rule Configured</p>
          </div>
        </div>
      </div>

      {/* Info banner */}
      <div className="flex items-start gap-3 bg-[#1a3a6b]/40 border border-white/10 rounded-xl p-4">
        <AlertCircle size={16} className="text-[#3cbfb0] flex-shrink-0 mt-0.5" />
        <p className="text-[#d0d8e4] text-sm leading-relaxed">
          <span className="text-[#3cbfb0] font-semibold">2-of-3 Verification Rule: </span>
          At least 2 trusted contacts must confirm a death certificate before your vault is released.
          Pending contacts must accept their invitation and verify their identity to become active.
        </p>
      </div>

      {/* Beneficiaries table */}
      <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl overflow-hidden">
        <div className="hidden md:grid grid-cols-[2fr_1fr_2fr_1fr_1fr_auto] gap-4 px-6 py-3 border-b border-white/8 bg-white/2">
          {["Contact", "Relationship", "Contact Info", "Share", "Status", ""].map((h) => (
            <span key={h} className="text-[#8fa3be] text-xs font-semibold uppercase tracking-wider">{h}</span>
          ))}
        </div>

        <div className="divide-y divide-white/5">
          {beneficiaries.map((b) => (
            <div key={b.id} className="px-6 py-5 md:grid md:grid-cols-[2fr_1fr_2fr_1fr_1fr_auto] gap-4 items-center flex flex-wrap gap-3">
              {/* Name */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${b.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                  <span className="text-white font-bold text-sm">{b.initials}</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{b.name}</p>
                  <p className="text-[#8fa3be] text-xs">{b.joined}</p>
                </div>
              </div>

              {/* Relation */}
              <div className="hidden md:block">
                <span className="bg-white/8 text-[#d0d8e4] text-xs px-3 py-1 rounded-full">{b.relation}</span>
              </div>

              {/* Contact info */}
              <div className="hidden md:flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-[#8fa3be] text-xs">
                  <Mail size={11} />
                  <span className="truncate">{b.email}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#8fa3be] text-xs">
                  <Phone size={11} />
                  <span>{b.phone}</span>
                </div>
              </div>

              {/* Share */}
              <div className="hidden md:block">
                <p className="text-[#3cbfb0] font-bold">{b.share}</p>
                <p className="text-[#8fa3be] text-xs">{b.items} items</p>
              </div>

              {/* Status */}
              <div>
                <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border ${
                  b.status === "verified"
                    ? "bg-[#3cbfb0]/15 text-[#3cbfb0] border-[#3cbfb0]/30"
                    : "bg-amber-400/15 text-amber-400 border-amber-400/30"
                }`}>
                  {b.status === "verified" ? <UserCheck size={11} /> : <Clock size={11} />}
                  {b.status === "verified" ? "Verified" : "Pending"}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                {b.status === "pending" && (
                  <button className="text-xs bg-white/8 hover:bg-white/15 text-[#d0d8e4] px-3 py-1.5 rounded-lg border-none cursor-pointer transition-colors">
                    Resend Invite
                  </button>
                )}
                <button className="text-xs bg-red-500/10 hover:bg-red-500/20 text-red-400 px-3 py-1.5 rounded-lg border-none cursor-pointer transition-colors">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#0d1b3e] border border-white/15 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-bold text-xl">Add Trusted Contact</h3>
              <button
                onClick={() => setShowAdd(false)}
                className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center border-none cursor-pointer hover:bg-white/20 transition-colors"
              >
                <X size={16} className="text-white" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Full Name", value: newName, setter: setNewName, placeholder: "e.g. Ada Okonkwo", col: 2 },
                { label: "Relationship", value: newRelation, setter: setNewRelation, placeholder: "e.g. Sister, Lawyer", col: 1 },
                { label: "Phone Number", value: newPhone, setter: setNewPhone, placeholder: "+234 8XX XXX XXXX", col: 1 },
                { label: "Email Address", value: newEmail, setter: setNewEmail, placeholder: "email@example.com", col: 2 },
              ].map(({ label, value, setter, placeholder, col }) => (
                <div key={label} className={`${col === 2 ? "col-span-2" : "col-span-1"}`}>
                  <label className="text-[#d0d8e4] text-sm mb-1.5 block font-medium">{label}</label>
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => setter(e.target.value)}
                    placeholder={placeholder}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
                  />
                </div>
              ))}
            </div>

            <div className="flex items-start gap-3 bg-[#3cbfb0]/8 border border-[#3cbfb0]/20 rounded-xl p-3 mt-4 mb-5">
              <Shield size={14} className="text-[#3cbfb0] flex-shrink-0 mt-0.5" />
              <p className="text-[#8fa3be] text-xs leading-relaxed">
                An invitation will be sent to this contact. They must verify their identity before becoming active. Their details are encrypted at rest.
              </p>
            </div>

            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowAdd(false)} className="px-5 py-2.5 bg-white/5 border border-white/15 text-[#8fa3be] rounded-xl text-sm cursor-pointer hover:bg-white/10 transition-colors">
                Cancel
              </button>
              <button
                onClick={() => setShowAdd(false)}
                className="px-5 py-2.5 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white rounded-xl text-sm font-semibold border-none cursor-pointer transition-colors shadow-lg"
              >
                Send Invitation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
