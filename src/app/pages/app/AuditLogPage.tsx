import { useNavigate } from "react-router";
import { ChevronLeft, Lock, UserCheck, Plus, Eye, Clock, Shield, LogIn } from "lucide-react";

const logs = [
  { id: 1, icon: LogIn, label: "Vault Accessed", detail: "iPhone 15 Pro · Lagos, Nigeria", time: "Today, 9:41 AM", color: "text-[#3cbfb0]", bg: "bg-[#3cbfb0]/15" },
  { id: 2, icon: Plus, label: "Item Added: Ledger Seed Phrase", detail: "Category: Crypto · Beneficiary: James", time: "Today, 9:30 AM", color: "text-blue-400", bg: "bg-blue-500/15" },
  { id: 3, icon: UserCheck, label: "Beneficiary Verified", detail: "Sarah Adeyemi confirmed identity", time: "Yesterday, 3:15 PM", color: "text-green-400", bg: "bg-green-500/15" },
  { id: 4, icon: LogIn, label: "Vault Accessed", detail: "MacBook Pro · London, UK", time: "Yesterday, 10:22 AM", color: "text-[#3cbfb0]", bg: "bg-[#3cbfb0]/15" },
  { id: 5, icon: Shield, label: "PIN Changed", detail: "Security update applied", time: "Mar 18, 2026", color: "text-purple-400", bg: "bg-purple-500/15" },
  { id: 6, icon: Plus, label: "Item Added: Last Will & Testament", detail: "Category: Legal · All beneficiaries", time: "Mar 17, 2026", color: "text-blue-400", bg: "bg-blue-500/15" },
  { id: 7, icon: Clock, label: "Trigger Configured", detail: "Inactivity: 90 days · Grace: 14 days", time: "Mar 16, 2026", color: "text-amber-400", bg: "bg-amber-500/15" },
  { id: 8, icon: Plus, label: "Account Created", detail: "Vault initialized and encrypted", time: "Mar 15, 2026", color: "text-[#3cbfb0]", bg: "bg-[#3cbfb0]/15" },
  { id: 9, icon: Eye, label: "Beneficiary Invitation Sent", detail: "James Adeyemi · Son", time: "Mar 15, 2026", color: "text-blue-400", bg: "bg-blue-500/15" },
  { id: 10, icon: Lock, label: "Biometrics Enabled", detail: "Face ID configured on iPhone", time: "Mar 15, 2026", color: "text-purple-400", bg: "bg-purple-500/15" },
];

export function AuditLogPage() {
  const navigate = useNavigate();

  return (
    <div className="px-5 pt-2 pb-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <button onClick={() => navigate("/app/security")} className="w-9 h-9 bg-white/8 rounded-xl flex items-center justify-center border-none cursor-pointer hover:bg-white/15 transition-colors">
          <ChevronLeft size={20} className="text-white" />
        </button>
        <div>
          <h2 className="text-white font-black" style={{ fontSize: "1.4rem" }}>Audit Log</h2>
          <p className="text-[#8fa3be] text-xs">All vault activity · Tamper-proof</p>
        </div>
      </div>

      {/* Info */}
      <div className="flex items-start gap-3 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-xl p-3 mb-5">
        <Shield size={14} className="text-[#3cbfb0] flex-shrink-0 mt-0.5" />
        <p className="text-[#d0d8e4] text-xs leading-relaxed">
          Every action on your vault is permanently logged and cryptographically signed. This log cannot be altered or deleted.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        {[
          { label: "Total Events", value: "10" },
          { label: "Devices", value: "2" },
          { label: "Countries", value: "2" },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white/5 border border-white/8 rounded-xl p-3 text-center">
            <p className="text-white font-bold text-lg">{value}</p>
            <p className="text-[#8fa3be] text-[10px]">{label}</p>
          </div>
        ))}
      </div>

      {/* Log entries */}
      <div className="flex flex-col gap-2">
        {logs.map((log, i) => {
          const Icon = log.icon;
          return (
            <div
              key={log.id}
              className="relative flex gap-3 pl-2"
            >
              {/* Timeline line */}
              {i < logs.length - 1 && (
                <div className="absolute left-6 top-10 bottom-0 w-px bg-white/8" />
              )}

              <div className={`w-8 h-8 rounded-xl ${log.bg} flex items-center justify-center flex-shrink-0 z-10`}>
                <Icon size={14} className={log.color} />
              </div>

              <div className="flex-1 bg-white/5 border border-white/8 rounded-xl p-3 mb-1">
                <p className="text-white text-sm font-semibold leading-snug">{log.label}</p>
                <p className="text-[#8fa3be] text-xs mt-0.5">{log.detail}</p>
                <p className="text-[#8fa3be] text-[10px] mt-1.5 font-medium">{log.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
