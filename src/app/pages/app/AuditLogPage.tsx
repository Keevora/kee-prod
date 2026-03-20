import { useState } from "react";
import { useNavigate } from "react-router";
import { Shield, LogIn, Plus, UserCheck, Eye, Clock, Lock, Download, Search } from "lucide-react";

type LogEntry = {
  id: number;
  icon: React.ComponentType<any>;
  label: string;
  detail: string;
  device: string;
  location: string;
  time: string;
  date: string;
  color: string;
  bg: string;
  type: string;
};

const logs: LogEntry[] = [
  { id: 1, icon: LogIn, label: "Vault Accessed", detail: "Successful login", device: "Chrome · MacBook Pro", location: "Lagos, Nigeria", time: "9:41 AM", date: "Today", color: "text-[#3cbfb0]", bg: "bg-[#3cbfb0]/15", type: "access" },
  { id: 2, icon: Plus, label: "Item Added", detail: "Ledger Nano Seed Phrase · Crypto", device: "Chrome · MacBook Pro", location: "Lagos, Nigeria", time: "9:30 AM", date: "Today", color: "text-blue-400", bg: "bg-blue-500/15", type: "vault" },
  { id: 3, icon: UserCheck, label: "Beneficiary Verified", detail: "Sarah Adeyemi confirmed identity", device: "—", location: "—", time: "3:15 PM", date: "Yesterday", color: "text-green-400", bg: "bg-green-500/15", type: "contact" },
  { id: 4, icon: LogIn, label: "Vault Accessed", detail: "Successful login", device: "Safari · iPhone 15", location: "London, UK", time: "10:22 AM", date: "Yesterday", color: "text-[#3cbfb0]", bg: "bg-[#3cbfb0]/15", type: "access" },
  { id: 5, icon: Shield, label: "PIN Changed", detail: "Security PIN updated successfully", device: "Chrome · MacBook Pro", location: "Lagos, Nigeria", time: "4:05 PM", date: "Mar 18, 2026", color: "text-purple-400", bg: "bg-purple-500/15", type: "security" },
  { id: 6, icon: Plus, label: "Item Added", detail: "Last Will & Testament · Legal", device: "Chrome · MacBook Pro", location: "Lagos, Nigeria", time: "2:30 PM", date: "Mar 17, 2026", color: "text-blue-400", bg: "bg-blue-500/15", type: "vault" },
  { id: 7, icon: Clock, label: "Trigger Configured", detail: "Inactivity: 90 days · Grace: 14 days", device: "Chrome · MacBook Pro", location: "Lagos, Nigeria", time: "11:00 AM", date: "Mar 16, 2026", color: "text-amber-400", bg: "bg-amber-500/15", type: "security" },
  { id: 8, icon: Plus, label: "Account Created", detail: "Vault initialized and encrypted", device: "Chrome · iPhone 14", location: "Lagos, Nigeria", time: "9:00 AM", date: "Mar 15, 2026", color: "text-[#3cbfb0]", bg: "bg-[#3cbfb0]/15", type: "access" },
  { id: 9, icon: Eye, label: "Beneficiary Invitation", detail: "Invite sent to James Adeyemi", device: "Chrome · MacBook Pro", location: "Lagos, Nigeria", time: "9:15 AM", date: "Mar 15, 2026", color: "text-blue-400", bg: "bg-blue-500/15", type: "contact" },
  { id: 10, icon: Lock, label: "Biometrics Enabled", detail: "Face ID configured", device: "Safari · iPhone 15", location: "Lagos, Nigeria", time: "9:05 AM", date: "Mar 15, 2026", color: "text-purple-400", bg: "bg-purple-500/15", type: "security" },
];

const typeFilters = ["All", "access", "vault", "contact", "security"];

export function AuditLogPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const filtered = logs.filter((l) => {
    const matchType = typeFilter === "All" || l.type === typeFilter;
    const matchSearch = search === "" || l.label.toLowerCase().includes(search.toLowerCase()) || l.detail.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Info bar */}
      <div className="flex items-start gap-3 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-xl p-4">
        <Shield size={16} className="text-[#3cbfb0] flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-white text-sm font-semibold mb-0.5">Tamper-Proof Audit Log</p>
          <p className="text-[#8fa3be] text-sm">Every action on your vault is cryptographically signed and permanently recorded. This log cannot be altered or deleted.</p>
        </div>
        <button className="ml-auto flex items-center gap-1.5 text-[#3cbfb0] text-sm font-semibold bg-transparent border-none cursor-pointer flex-shrink-0 hover:text-[#5dd5c7] transition-colors">
          <Download size={14} />
          Export
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Events", value: logs.length },
          { label: "Logins", value: logs.filter(l => l.type === "access").length },
          { label: "Vault Actions", value: logs.filter(l => l.type === "vault").length },
          { label: "Security Events", value: logs.filter(l => l.type === "security").length },
        ].map(({ label, value }) => (
          <div key={label} className="bg-[#0d1b3e] border border-white/8 rounded-xl p-4">
            <p className="text-white font-black text-2xl">{value}</p>
            <p className="text-[#8fa3be] text-xs mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8fa3be]" />
          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#0d1b3e] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
          />
        </div>
        <div className="flex gap-2">
          {typeFilters.map((f) => (
            <button
              key={f}
              onClick={() => setTypeFilter(f)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border-none cursor-pointer transition-all capitalize ${
                typeFilter === f ? "bg-[#3cbfb0] text-white" : "bg-[#0d1b3e] border border-white/10 text-[#8fa3be] hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl overflow-hidden">
        <div className="hidden md:grid grid-cols-[auto_2fr_2fr_1fr_1fr_1fr] gap-4 px-6 py-3 border-b border-white/8 bg-white/2">
          {["", "Event", "Detail", "Device", "Location", "Time"].map((h) => (
            <span key={h} className="text-[#8fa3be] text-xs font-semibold uppercase tracking-wider">{h}</span>
          ))}
        </div>
        <div className="divide-y divide-white/5">
          {filtered.map((log) => {
            const Icon = log.icon;
            return (
              <div key={log.id} className="flex flex-wrap items-center gap-3 px-6 py-4 md:grid md:grid-cols-[auto_2fr_2fr_1fr_1fr_1fr] hover:bg-white/2 transition-colors">
                <div className={`w-8 h-8 rounded-xl ${log.bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={14} className={log.color} />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{log.label}</p>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${log.bg} ${log.color}`}>
                    {log.type}
                  </span>
                </div>
                <p className="text-[#8fa3be] text-sm hidden md:block">{log.detail}</p>
                <p className="text-[#8fa3be] text-xs hidden md:block">{log.device}</p>
                <p className="text-[#8fa3be] text-xs hidden md:block">{log.location}</p>
                <div className="text-right hidden md:block">
                  <p className="text-white text-xs font-medium">{log.time}</p>
                  <p className="text-[#8fa3be] text-xs">{log.date}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
