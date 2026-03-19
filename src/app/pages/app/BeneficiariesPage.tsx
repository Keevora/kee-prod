import { useState } from "react";
import { useNavigate } from "react-router";
import { Plus, UserCheck, UserX, Clock, Mail, Phone, ChevronRight, X, Check } from "lucide-react";

const beneficiaries = [
  {
    id: "1",
    name: "Sarah Adeyemi",
    relation: "Wife",
    email: "sarah.adeyemi@gmail.com",
    phone: "+234 802 345 6789",
    status: "verified",
    initials: "SA",
    color: "from-[#3cbfb0] to-[#1a3a6b]",
    share: "50%",
    items: 5,
  },
  {
    id: "2",
    name: "James Adeyemi",
    relation: "Son",
    email: "james.adeyemi@gmail.com",
    phone: "+234 803 456 7890",
    status: "pending",
    initials: "JA",
    color: "from-[#2563a8] to-[#1a3a6b]",
    share: "30%",
    items: 4,
  },
  {
    id: "3",
    name: "Michael Okafor",
    relation: "Business Partner",
    email: "michael@businessco.com",
    phone: "+234 701 234 5678",
    status: "pending",
    initials: "MO",
    color: "from-[#1a3a6b] to-[#0d1b3e]",
    share: "20%",
    items: 3,
  },
];

const statusConfig = {
  verified: {
    label: "Verified",
    icon: UserCheck,
    color: "text-[#3cbfb0]",
    bg: "bg-[#3cbfb0]/15 border-[#3cbfb0]/30",
  },
  pending: {
    label: "Pending",
    icon: Clock,
    color: "text-amber-400",
    bg: "bg-amber-400/15 border-amber-400/30",
  },
};

export function BeneficiariesPage() {
  const navigate = useNavigate();
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newRelation, setNewRelation] = useState("");

  return (
    <div className="px-5 pt-2 pb-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-white font-black" style={{ fontSize: "1.4rem" }}>Trusted Contacts</h2>
          <p className="text-[#8fa3be] text-xs">{beneficiaries.length} beneficiaries added</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-1.5 bg-[#3cbfb0] text-white px-4 py-2 rounded-xl text-sm font-semibold border-none cursor-pointer hover:bg-[#5dd5c7] transition-colors shadow-lg shadow-[#3cbfb0]/20"
        >
          <Plus size={16} />
          Add
        </button>
      </div>

      {/* Status overview */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-[#3cbfb0]/20 rounded-xl flex items-center justify-center">
            <UserCheck size={20} className="text-[#3cbfb0]" />
          </div>
          <div>
            <p className="text-white font-bold text-lg">1</p>
            <p className="text-[#8fa3be] text-xs">Verified</p>
          </div>
        </div>
        <div className="bg-amber-400/10 border border-amber-400/20 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-400/20 rounded-xl flex items-center justify-center">
            <Clock size={20} className="text-amber-400" />
          </div>
          <div>
            <p className="text-white font-bold text-lg">2</p>
            <p className="text-[#8fa3be] text-xs">Pending</p>
          </div>
        </div>
      </div>

      {/* Info card */}
      <div className="bg-[#1a3a6b]/40 border border-white/10 rounded-2xl p-4 mb-5">
        <p className="text-[#d0d8e4] text-xs leading-relaxed">
          <span className="text-[#3cbfb0] font-semibold">2-of-3 rule: </span>
          Multiple trusted contacts must confirm before your vault is released after a death verification.
          Pending contacts must verify their identity to be active.
        </p>
      </div>

      {/* Beneficiaries list */}
      <div className="flex flex-col gap-3 mb-5">
        {beneficiaries.map((b) => {
          const status = statusConfig[b.status as keyof typeof statusConfig];
          const StatusIcon = status.icon;

          return (
            <div
              key={b.id}
              className="bg-white/5 border border-white/10 rounded-2xl p-4 cursor-pointer hover:bg-white/8 transition-all"
            >
              <div className="flex items-start gap-3">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${b.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                  <span className="text-white font-bold text-sm">{b.initials}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="text-white font-semibold text-sm">{b.name}</p>
                    <div className={`flex items-center gap-1 text-xs font-medium border rounded-full px-2 py-0.5 ${status.bg} ${status.color}`}>
                      <StatusIcon size={10} />
                      {status.label}
                    </div>
                  </div>
                  <p className="text-[#8fa3be] text-xs mb-2">{b.relation}</p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-1.5 text-[#8fa3be] text-xs">
                      <Mail size={11} />
                      <span className="truncate max-w-[130px]">{b.email}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#8fa3be] text-xs">
                      <Phone size={11} />
                      <span>{b.phone.slice(0, 12)}...</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/8">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-[#3cbfb0] font-bold text-sm">{b.share}</p>
                    <p className="text-[#8fa3be] text-[10px]">Share</p>
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{b.items}</p>
                    <p className="text-[#8fa3be] text-[10px]">Items</p>
                  </div>
                </div>
                {b.status === "pending" && (
                  <button className="flex items-center gap-1.5 bg-amber-400/15 text-amber-400 text-xs font-semibold px-3 py-1.5 rounded-lg border border-amber-400/30 cursor-pointer">
                    Resend Invite
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end justify-center">
          <div className="w-full max-w-[430px] bg-[#0d1b3e] border-t border-white/15 rounded-t-3xl p-6 pb-10">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-white font-bold text-lg">Add Trusted Contact</h3>
              <button
                onClick={() => setShowAdd(false)}
                className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center border-none cursor-pointer hover:bg-white/20"
              >
                <X size={16} className="text-white" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {[
                { label: "Full Name", value: newName, setter: setNewName, placeholder: "e.g. Ada Okonkwo" },
                { label: "Relationship", value: newRelation, setter: setNewRelation, placeholder: "e.g. Sister, Lawyer" },
                { label: "Phone Number", value: newPhone, setter: setNewPhone, placeholder: "+234 8XX XXX XXXX" },
                { label: "Email Address", value: newEmail, setter: setNewEmail, placeholder: "email@example.com" },
              ].map(({ label, value, setter, placeholder }) => (
                <div key={label}>
                  <label className="text-[#d0d8e4] text-sm mb-1.5 block">{label}</label>
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => setter(e.target.value)}
                    placeholder={placeholder}
                    className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
                    style={{ background: "rgba(255,255,255,0.05)" }}
                  />
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowAdd(false)}
              className="w-full mt-5 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white py-4 rounded-2xl font-semibold border-none cursor-pointer transition-colors shadow-xl"
            >
              Send Invitation
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
