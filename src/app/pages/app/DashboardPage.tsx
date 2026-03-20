import { useNavigate } from "react-router";
import {
  Plus, Shield, Clock, Users, FolderLock, ChevronRight,
  AlertCircle, CheckCircle, Lock, TrendingUp, Activity,
  ArrowUpRight, Fingerprint,
} from "lucide-react";

const recentItems = [
  { id: 1, emoji: "🔐", category: "Credentials", title: "Coinbase Account", beneficiary: "Sarah (Wife)", time: "2h ago", color: "bg-yellow-500/20 text-yellow-300" },
  { id: 2, emoji: "📄", category: "Legal", title: "Last Will & Testament", beneficiary: "All Beneficiaries", time: "1d ago", color: "bg-blue-500/20 text-blue-300" },
  { id: 3, emoji: "🌱", category: "Crypto", title: "Ledger Seed Phrase", beneficiary: "James (Son)", time: "3d ago", color: "bg-green-500/20 text-green-300" },
  { id: 4, emoji: "🏦", category: "Banking", title: "GTBank Account", beneficiary: "Sarah (Wife)", time: "5d ago", color: "bg-purple-500/20 text-purple-300" },
  { id: 5, emoji: "🛡", category: "Insurance", title: "Life Insurance Policy", beneficiary: "All", time: "1w ago", color: "bg-orange-500/20 text-orange-300" },
  { id: 6, emoji: "🔑", category: "API Keys", title: "AWS Credentials", beneficiary: "Business Partner", time: "2w ago", color: "bg-red-500/20 text-red-300" },
];

const beneficiaries = [
  { name: "Sarah Adeyemi", role: "Wife", initials: "SA", status: "verified", items: 5 },
  { name: "James Adeyemi", role: "Son", initials: "JA", status: "pending", items: 4 },
  { name: "Michael Okafor", role: "Business Partner", initials: "MO", status: "pending", items: 3 },
];

const alerts = [
  { type: "warning", text: "2 beneficiaries haven't verified their identity yet", icon: AlertCircle, color: "text-amber-400", bg: "bg-amber-400/10 border-amber-400/20" },
  { type: "info", text: "Your vault is 100% AES-256 encrypted and zero-knowledge secure", icon: CheckCircle, color: "text-[#3cbfb0]", bg: "bg-[#3cbfb0]/10 border-[#3cbfb0]/20" },
];

export function DashboardPage() {
  const navigate = useNavigate();
  const inactivityDays = 90;
  const daysActive = 12;
  const daysLeft = inactivityDays - daysActive;
  const progress = (daysActive / inactivityDays) * 100;

  return (
    <div className="space-y-6">
      {/* Welcome + alerts row */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <h2 className="text-white mb-1" style={{ fontSize: "1.5rem", fontWeight: 800 }}>
            Welcome back, John 👋
          </h2>
          <p className="text-[#8fa3be] text-sm">
            Your digital legacy is protected. Last accessed today at 9:41 AM.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 lg:max-w-lg">
          {alerts.map((alert, i) => {
            const Icon = alert.icon;
            return (
              <div key={i} className={`flex items-start gap-2.5 border rounded-xl px-4 py-2.5 ${alert.bg}`}>
                <Icon size={14} className={`${alert.color} flex-shrink-0 mt-0.5`} />
                <p className="text-[#d0d8e4] text-xs leading-relaxed">{alert.text}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Vault Items", value: "12", icon: FolderLock, delta: "+2 this month", color: "text-[#3cbfb0]", bg: "bg-[#3cbfb0]/10", border: "border-[#3cbfb0]/20", action: "/app/vault" },
          { label: "Beneficiaries", value: "3", icon: Users, delta: "1 verified", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20", action: "/app/beneficiaries" },
          { label: "Security Score", value: "87", icon: Shield, delta: "/100 · Protected", color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20", action: "/app/security" },
          { label: "Days to Trigger", value: `${daysLeft}`, icon: Clock, delta: "of 90-day timer", color: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/20", action: "/app/triggers" },
        ].map(({ label, value, icon: Icon, delta, color, bg, border, action }) => (
          <button
            key={label}
            onClick={() => navigate(action)}
            className={`${bg} border ${border} rounded-2xl p-5 text-left cursor-pointer hover:opacity-90 transition-all group`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 ${bg} border ${border} rounded-xl flex items-center justify-center`}>
                <Icon size={20} className={color} />
              </div>
              <ArrowUpRight size={15} className="text-[#8fa3be] group-hover:text-white transition-colors" />
            </div>
            <p className={`font-black mb-0.5 ${color}`} style={{ fontSize: "1.75rem" }}>{value}</p>
            <p className="text-white text-sm font-semibold">{label}</p>
            <p className="text-[#8fa3be] text-xs mt-0.5">{delta}</p>
          </button>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent vault items — 2 cols */}
        <div className="xl:col-span-2 bg-[#0d1b3e] border border-white/8 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
            <h3 className="text-white font-bold">Recent Vault Items</h3>
            <button
              onClick={() => navigate("/app/vault")}
              className="flex items-center gap-1.5 text-[#3cbfb0] text-sm font-semibold bg-transparent border-none cursor-pointer hover:text-[#5dd5c7] transition-colors"
            >
              View all
              <ChevronRight size={15} />
            </button>
          </div>
          <div className="divide-y divide-white/5">
            {recentItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 px-6 py-3.5 cursor-pointer hover:bg-white/4 transition-colors group"
                onClick={() => navigate("/app/vault")}
              >
                <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center text-lg flex-shrink-0`}>
                  {item.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold truncate">{item.title}</p>
                  <p className="text-[#8fa3be] text-xs">{item.category}</p>
                </div>
                <div className="hidden sm:block text-right flex-shrink-0">
                  <p className="text-[#8fa3be] text-xs">→ {item.beneficiary}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="flex items-center gap-1 bg-[#3cbfb0]/10 rounded-full px-2 py-0.5">
                    <Lock size={10} className="text-[#3cbfb0]" />
                    <span className="text-[#3cbfb0] text-[10px] font-medium">Encrypted</span>
                  </div>
                  <span className="text-[#8fa3be] text-xs hidden md:block">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="px-6 py-4 border-t border-white/8">
            <button
              onClick={() => navigate("/app/vault/new")}
              className="flex items-center gap-2 bg-[#3cbfb0]/15 hover:bg-[#3cbfb0]/25 text-[#3cbfb0] px-4 py-2.5 rounded-xl text-sm font-semibold border-none cursor-pointer transition-colors"
            >
              <Plus size={15} />
              Add New Item
            </button>
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-5">
          {/* Inactivity trigger card */}
          <div
            className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-5 cursor-pointer hover:border-[#3cbfb0]/30 transition-colors"
            onClick={() => navigate("/app/triggers")}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 bg-amber-400/15 rounded-xl flex items-center justify-center">
                  <Clock size={18} className="text-amber-400" />
                </div>
                <div>
                  <p className="text-white text-sm font-bold">Inactivity Trigger</p>
                  <p className="text-[#8fa3be] text-xs">Auto-release timer</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-[#8fa3be]" />
            </div>

            {/* Radial-style indicator */}
            <div className="flex items-center gap-4 mb-3">
              <div className="relative w-16 h-16 flex-shrink-0">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
                  <circle
                    cx="32" cy="32" r="26" fill="none"
                    stroke="#3cbfb0" strokeWidth="5"
                    strokeDasharray={`${2 * Math.PI * 26 * (1 - progress / 100)} ${2 * Math.PI * 26 * (progress / 100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-black text-sm">{daysLeft}</span>
                </div>
              </div>
              <div>
                <p className="text-white font-bold text-lg">{daysLeft} days</p>
                <p className="text-[#8fa3be] text-xs">until trigger fires</p>
                <p className="text-[#8fa3be] text-xs">{daysActive} of {inactivityDays} days elapsed</p>
              </div>
            </div>

            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#3cbfb0] to-[#5dd5c7] rounded-full transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Beneficiaries */}
          <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/8">
              <h3 className="text-white font-bold text-sm">Trusted Contacts</h3>
              <button
                onClick={() => navigate("/app/beneficiaries")}
                className="text-[#3cbfb0] text-xs font-semibold bg-transparent border-none cursor-pointer"
              >
                Manage
              </button>
            </div>
            <div className="divide-y divide-white/5">
              {beneficiaries.map((b) => (
                <div key={b.name} className="flex items-center gap-3 px-5 py-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#3cbfb0] to-[#1a3a6b] flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-xs">{b.initials}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{b.name}</p>
                    <p className="text-[#8fa3be] text-xs">{b.role} · {b.items} items</p>
                  </div>
                  <div className={`text-xs font-semibold px-2 py-1 rounded-full ${b.status === "verified" ? "bg-[#3cbfb0]/15 text-[#3cbfb0]" : "bg-amber-400/15 text-amber-400"}`}>
                    {b.status === "verified" ? "✓ Verified" : "Pending"}
                  </div>
                </div>
              ))}
            </div>
            <div className="px-5 py-3 border-t border-white/8">
              <button
                onClick={() => navigate("/app/beneficiaries")}
                className="flex items-center gap-1.5 text-[#3cbfb0] text-xs font-semibold bg-transparent border-none cursor-pointer"
              >
                <Plus size={13} />
                Add beneficiary
              </button>
            </div>
          </div>

          {/* Security checklist */}
          <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-bold text-sm">Security Checklist</h3>
              <span className="text-[#3cbfb0] text-sm font-black">87%</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full mb-4 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#3cbfb0] to-[#5dd5c7] rounded-full" style={{ width: "87%" }} />
            </div>
            <div className="space-y-2.5">
              {[
                { text: "PIN set up", done: true },
                { text: "Biometrics enabled", done: true },
                { text: "Inactivity trigger active", done: true },
                { text: "At least 1 item stored", done: true },
                { text: "Beneficiary verified (2/3 pending)", done: false },
              ].map(({ text, done }) => (
                <div key={text} className="flex items-center gap-2.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${done ? "bg-[#3cbfb0]" : "bg-amber-400/20 border border-amber-400/40"}`}>
                    {done && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className={`text-xs ${done ? "text-[#8fa3be]" : "text-amber-400"}`}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
