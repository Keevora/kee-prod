import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Shield, Lock, Fingerprint, Bell, Clock, Activity,
  ChevronRight, LogOut, Trash2, Download, Eye,
} from "lucide-react";
import { KeevorLogo } from "../../components/KeevorLogo";

export function SecurityPage() {
  const navigate = useNavigate();
  const [biometrics, setBiometrics] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [autoLock, setAutoLock] = useState(true);

  const menuItems = [
    {
      section: "Security",
      items: [
        { icon: Fingerprint, label: "Biometric Login", desc: "Face ID or fingerprint", toggle: true, state: biometrics, setter: setBiometrics },
        { icon: Lock, label: "Change PIN", desc: "Update your 6-digit PIN", toggle: false, action: () => navigate("/setup-pin") },
        { icon: Clock, label: "Auto-Lock", desc: "Lock after 2 min inactivity", toggle: true, state: autoLock, setter: setAutoLock },
        { icon: Bell, label: "Push Notifications", desc: "Activity & trigger alerts", toggle: true, state: notifications, setter: setNotifications },
      ],
    },
    {
      section: "Vault",
      items: [
        { icon: Activity, label: "Audit Log", desc: "View all vault activity", toggle: false, action: () => navigate("/app/audit") },
        { icon: Download, label: "Export Vault", desc: "Download encrypted backup", toggle: false, action: () => {} },
        { icon: Bell, label: "Trigger Settings", desc: "Inactivity & death verification", toggle: false, action: () => navigate("/app/triggers") },
      ],
    },
    {
      section: "Account",
      items: [
        { icon: Eye, label: "Privacy Policy", desc: "How we protect your data", toggle: false, action: () => {} },
        { icon: LogOut, label: "Sign Out", desc: "Log out of this device", toggle: false, action: () => navigate("/"), danger: true },
        { icon: Trash2, label: "Delete Account", desc: "Permanently delete vault", toggle: false, action: () => {}, danger: true },
      ],
    },
  ];

  return (
    <div className="px-5 pt-2 pb-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white font-black" style={{ fontSize: "1.4rem" }}>Settings</h2>
          <p className="text-[#8fa3be] text-xs">Security & account management</p>
        </div>
        <KeevorLogo size={32} />
      </div>

      {/* Profile card */}
      <div className="bg-gradient-to-r from-[#1a3a6b] to-[#2563a8] rounded-2xl p-5 mb-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#3cbfb0] to-[#1a3a6b] flex items-center justify-center shadow-lg">
            <span className="text-white font-black text-xl">JA</span>
          </div>
          <div>
            <p className="text-white font-bold text-base">John Adeyemi</p>
            <p className="text-[#8fa3be] text-xs">+234 801 2345 678</p>
            <div className="flex items-center gap-1.5 mt-1">
              <Shield size={11} className="text-[#3cbfb0]" />
              <span className="text-[#3cbfb0] text-xs font-semibold">Guardian Plan</span>
            </div>
          </div>
        </div>

        {/* Plan info */}
        <div className="mt-4 pt-4 border-t border-white/15 grid grid-cols-3 gap-4">
          {[
            { label: "Plan", value: "Guardian" },
            { label: "Storage", value: "3.2/25 GB" },
            { label: "Expires", value: "Mar 2027" },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <p className="text-white font-semibold text-sm">{value}</p>
              <p className="text-[#8fa3be] text-[10px]">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Security score */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-white font-semibold text-sm">Security Score</p>
          <span className="text-[#3cbfb0] font-black text-lg">87/100</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-2">
          <div className="h-full bg-gradient-to-r from-[#3cbfb0] to-[#5dd5c7] rounded-full" style={{ width: "87%" }} />
        </div>
        <div className="flex flex-col gap-1">
          {[
            { text: "Biometrics enabled", done: true },
            { text: "PIN set", done: true },
            { text: "Email verified", done: true },
            { text: "2 beneficiaries still pending verification", done: false },
          ].map(({ text, done }) => (
            <div key={text} className={`flex items-center gap-2 text-xs ${done ? "text-[#8fa3be]" : "text-amber-400"}`}>
              <div className={`w-1.5 h-1.5 rounded-full ${done ? "bg-[#3cbfb0]" : "bg-amber-400"}`} />
              {text}
            </div>
          ))}
        </div>
      </div>

      {/* Menu sections */}
      {menuItems.map(({ section, items }) => (
        <div key={section} className="mb-4">
          <p className="text-[#8fa3be] text-xs font-semibold uppercase tracking-wider mb-2 px-1">{section}</p>
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            {items.map(({ icon: Icon, label, desc, toggle, state, setter, action, danger }: any, i) => (
              <div
                key={label}
                className={`flex items-center gap-3 px-4 py-3.5 ${i < items.length - 1 ? "border-b border-white/8" : ""} ${!toggle ? "cursor-pointer hover:bg-white/5" : ""} transition-colors`}
                onClick={!toggle && action ? action : undefined}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${danger ? "bg-red-500/15" : "bg-white/8"}`}>
                  <Icon size={17} className={danger ? "text-red-400" : "text-[#d0d8e4]"} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${danger ? "text-red-400" : "text-white"}`}>{label}</p>
                  <p className="text-[#8fa3be] text-xs">{desc}</p>
                </div>
                {toggle ? (
                  <button
                    onClick={() => setter(!state)}
                    className={`relative w-11 h-6 rounded-full border-none cursor-pointer transition-colors duration-300 flex-shrink-0 ${state ? "bg-[#3cbfb0]" : "bg-white/20"}`}
                  >
                    <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${state ? "translate-x-5" : "translate-x-0.5"}`} />
                  </button>
                ) : (
                  <ChevronRight size={16} className="text-[#8fa3be] flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      <p className="text-center text-[#8fa3be] text-xs pb-2">
        Keevora v1.0.0 · Zero-Knowledge Encrypted
      </p>
    </div>
  );
}
