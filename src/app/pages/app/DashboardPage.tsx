import { useNavigate } from "react-router";
import {
  Bell, Plus, Shield, Clock, Users, FolderLock, ChevronRight,
  TrendingUp, AlertCircle, CheckCircle, Lock,
} from "lucide-react";
import { KeevorLogo } from "../../components/KeevorLogo";

const recentItems = [
  { id: 1, emoji: "🔐", category: "Credentials", title: "Coinbase Account", beneficiary: "Sarah (Wife)", time: "2h ago", color: "bg-yellow-500/20 text-yellow-300" },
  { id: 2, emoji: "📄", category: "Legal", title: "Last Will & Testament", beneficiary: "All Beneficiaries", time: "1d ago", color: "bg-blue-500/20 text-blue-300" },
  { id: 3, emoji: "🌱", category: "Crypto", title: "Ledger Seed Phrase", beneficiary: "James (Son)", time: "3d ago", color: "bg-green-500/20 text-green-300" },
  { id: 4, emoji: "🏦", category: "Banking", title: "GTBank Account", beneficiary: "Sarah (Wife)", time: "5d ago", color: "bg-purple-500/20 text-purple-300" },
];

const alerts = [
  { type: "warning", text: "2 beneficiaries haven't verified their identity yet", icon: AlertCircle, color: "text-amber-400", bg: "bg-amber-400/10" },
  { type: "info", text: "Your vault is 100% encrypted and secure", icon: CheckCircle, color: "text-[#3cbfb0]", bg: "bg-[#3cbfb0]/10" },
];

export function DashboardPage() {
  const navigate = useNavigate();
  const inactivityDays = 90;
  const daysActive = 12;
  const daysLeft = inactivityDays - daysActive;
  const progress = (daysActive / inactivityDays) * 100;

  return (
    <div className="px-5 pt-2 pb-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3cbfb0] to-[#1a3a6b] flex items-center justify-center">
              <span className="text-white font-bold text-sm">JA</span>
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#3cbfb0] rounded-full border-2 border-[#0d1b3e]" />
          </div>
          <div>
            <p className="text-[#8fa3be] text-xs">Welcome back,</p>
            <p className="text-white font-bold text-sm">John Adeyemi</p>
          </div>
        </div>
        <button
          onClick={() => navigate("/app/triggers")}
          className="relative w-9 h-9 bg-white/8 rounded-xl flex items-center justify-center border border-white/10 cursor-pointer hover:bg-white/15 transition-colors"
        >
          <Bell size={18} className="text-[#d0d8e4]" />
          <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#3cbfb0] rounded-full" />
        </button>
      </div>

      {/* Security score card */}
      <div className="bg-gradient-to-r from-[#1a3a6b] to-[#2563a8] rounded-2xl p-5 mb-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10">
          <KeevorLogo size={100} />
        </div>
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-[#8fa3be] text-xs mb-0.5">Vault Security Score</p>
              <div className="flex items-baseline gap-1">
                <span className="text-white font-black" style={{ fontSize: "2rem" }}>87</span>
                <span className="text-[#8fa3be] text-sm">/100</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-[#3cbfb0]/20 border border-[#3cbfb0]/30 rounded-full px-3 py-1">
              <Shield size={12} className="text-[#3cbfb0]" />
              <span className="text-[#3cbfb0] text-xs font-semibold">Protected</span>
            </div>
          </div>

          {/* Score bar */}
          <div className="h-2 bg-white/15 rounded-full mb-4 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#3cbfb0] to-[#5dd5c7] rounded-full" style={{ width: "87%" }} />
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Vault Items", value: "12", icon: FolderLock },
              { label: "Beneficiaries", value: "3", icon: Users },
              { label: "Triggers", value: "2", icon: Clock },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="text-center">
                <Icon size={14} className="text-[#8fa3be] mx-auto mb-1" />
                <p className="text-white font-bold text-base">{value}</p>
                <p className="text-[#8fa3be] text-[10px]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Inactivity trigger */}
      <div
        className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-5 cursor-pointer hover:bg-white/8 transition-colors"
        onClick={() => navigate("/app/triggers")}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-[#3cbfb0]" />
            <span className="text-white text-sm font-semibold">Inactivity Trigger</span>
          </div>
          <ChevronRight size={16} className="text-[#8fa3be]" />
        </div>
        <div className="h-2 bg-white/10 rounded-full mb-2 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#3cbfb0] to-[#5dd5c7]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between">
          <span className="text-[#8fa3be] text-xs">{daysActive} days active</span>
          <span className="text-[#3cbfb0] text-xs font-semibold">{daysLeft} days until trigger</span>
        </div>
      </div>

      {/* Alerts */}
      <div className="flex flex-col gap-2 mb-5">
        {alerts.map((alert, i) => {
          const Icon = alert.icon;
          return (
            <div key={i} className={`flex items-start gap-3 ${alert.bg} border border-white/10 rounded-xl p-3`}>
              <Icon size={15} className={`${alert.color} flex-shrink-0 mt-0.5`} />
              <p className="text-[#d0d8e4] text-xs leading-relaxed">{alert.text}</p>
            </div>
          );
        })}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <button
          onClick={() => navigate("/app/vault/new")}
          className="flex items-center gap-3 bg-[#3cbfb0]/15 border border-[#3cbfb0]/30 rounded-xl p-4 cursor-pointer hover:bg-[#3cbfb0]/20 transition-colors text-left"
        >
          <div className="w-9 h-9 bg-[#3cbfb0] rounded-xl flex items-center justify-center flex-shrink-0">
            <Plus size={18} className="text-white" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold">Add Item</p>
            <p className="text-[#8fa3be] text-xs">Store something</p>
          </div>
        </button>
        <button
          onClick={() => navigate("/app/beneficiaries")}
          className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-4 cursor-pointer hover:bg-white/8 transition-colors text-left"
        >
          <div className="w-9 h-9 bg-[#1a3a6b] rounded-xl flex items-center justify-center flex-shrink-0">
            <Users size={18} className="text-[#3cbfb0]" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold">Contacts</p>
            <p className="text-[#8fa3be] text-xs">3 trusted</p>
          </div>
        </button>
      </div>

      {/* Recent vault items */}
      <div className="mb-2">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-bold text-sm">Recent Vault Items</h3>
          <button
            onClick={() => navigate("/app/vault")}
            className="text-[#3cbfb0] text-xs font-semibold bg-transparent border-none cursor-pointer"
          >
            See all
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {recentItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 bg-white/5 border border-white/8 rounded-xl p-3.5 cursor-pointer hover:bg-white/8 transition-colors"
              onClick={() => navigate("/app/vault")}
            >
              <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center text-lg flex-shrink-0`}>
                {item.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold truncate">{item.title}</p>
                <p className="text-[#8fa3be] text-xs">→ {item.beneficiary}</p>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <Lock size={12} className="text-[#3cbfb0]" />
                <span className="text-[#8fa3be] text-[10px]">{item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
