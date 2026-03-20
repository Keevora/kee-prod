import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Shield, Lock, Fingerprint, Bell, Clock, Activity,
  ChevronRight, LogOut, Trash2, Download, Eye, Check,
  CreditCard, Globe, Smartphone,
} from "lucide-react";
import { KeevorLogo } from "../../components/KeevorLogo";

export function SecurityPage() {
  const navigate = useNavigate();
  const [biometrics, setBiometrics] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [autoLock, setAutoLock] = useState(true);
  const [twoFA, setTwoFA] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6">
      {/* Profile + plan */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Profile */}
        <div className="lg:col-span-2 bg-gradient-to-r from-[#1a3a6b] to-[#2563a8] rounded-2xl p-6">
          <div className="flex items-center gap-5 mb-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3cbfb0] to-[#1a3a6b] flex items-center justify-center shadow-xl flex-shrink-0">
              <span className="text-white font-black text-2xl">JA</span>
            </div>
            <div>
              <h3 className="text-white font-black text-xl">John Adeyemi</h3>
              <p className="text-[#8fa3be] text-sm">+234 801 2345 678 · john.adeyemi@gmail.com</p>
              <div className="flex items-center gap-2 mt-1.5">
                <Shield size={13} className="text-[#3cbfb0]" />
                <span className="text-[#3cbfb0] text-sm font-semibold">Guardian Plan</span>
                <span className="text-[#8fa3be] text-xs">· Expires Mar 2027</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/15">
            {[
              { label: "Vault Items", value: "12" },
              { label: "Storage Used", value: "3.2 / 25 GB" },
              { label: "Member Since", value: "Mar 2026" },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-white font-bold">{value}</p>
                <p className="text-[#8fa3be] text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Security score */}
        <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-bold">Security Score</h3>
            <span className="text-[#3cbfb0] font-black text-2xl">87</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full mb-5 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#3cbfb0] to-[#5dd5c7] rounded-full" style={{ width: "87%" }} />
          </div>
          <div className="space-y-2.5">
            {[
              { text: "PIN configured", ok: true },
              { text: "Biometrics enabled", ok: true },
              { text: "Inactivity trigger set", ok: true },
              { text: "Vault items stored", ok: true },
              { text: "2 beneficiaries unverified", ok: false },
            ].map(({ text, ok }) => (
              <div key={text} className="flex items-center gap-2.5">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${ok ? "bg-[#3cbfb0]" : "bg-amber-400/20 border border-amber-400/40"}`}>
                  {ok && (
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className={`text-xs ${ok ? "text-[#8fa3be]" : "text-amber-400"}`}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Settings grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Authentication */}
        <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-white/8 flex items-center gap-3">
            <Lock size={16} className="text-[#3cbfb0]" />
            <h3 className="text-white font-bold">Authentication</h3>
          </div>
          <div className="divide-y divide-white/5">
            {[
              { icon: Fingerprint, label: "Biometric Login", desc: "Face ID or fingerprint unlock", toggle: true, state: biometrics, setter: setBiometrics },
              { icon: Lock, label: "Change PIN", desc: "Update your 6-digit security PIN", toggle: false, action: () => navigate("/setup-pin") },
              { icon: Shield, label: "Two-Factor Auth", desc: "Require OTP on every login", toggle: true, state: twoFA, setter: setTwoFA },
              { icon: Clock, label: "Auto-Lock", desc: "Lock vault after 2 min inactivity", toggle: true, state: autoLock, setter: setAutoLock },
            ].map(({ icon: Icon, label, desc, toggle, state, setter, action }: any) => (
              <div
                key={label}
                className={`flex items-center gap-4 px-6 py-4 ${!toggle ? "cursor-pointer hover:bg-white/3" : ""} transition-colors`}
                onClick={!toggle && action ? action : undefined}
              >
                <div className="w-9 h-9 bg-white/8 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-[#d0d8e4]" />
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">{label}</p>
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
                  <ChevronRight size={16} className="text-[#8fa3be]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-white/8 flex items-center gap-3">
            <Bell size={16} className="text-[#3cbfb0]" />
            <h3 className="text-white font-bold">Notifications</h3>
          </div>
          <div className="divide-y divide-white/5">
            {[
              { label: "Push Notifications", desc: "Browser & mobile alerts", state: notifications, setter: setNotifications },
              { label: "Login Alerts", desc: "Alert on new device login", state: true, setter: () => {} },
              { label: "Trigger Reminders", desc: "Inactivity countdown alerts", state: true, setter: () => {} },
              { label: "Beneficiary Updates", desc: "Invitation & verification alerts", state: true, setter: () => {} },
            ].map(({ label, desc, state, setter }: any) => (
              <div key={label} className="flex items-center gap-4 px-6 py-4">
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">{label}</p>
                  <p className="text-[#8fa3be] text-xs">{desc}</p>
                </div>
                <button
                  onClick={() => setter(!state)}
                  className={`relative w-11 h-6 rounded-full border-none cursor-pointer transition-colors duration-300 flex-shrink-0 ${state ? "bg-[#3cbfb0]" : "bg-white/20"}`}
                >
                  <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${state ? "translate-x-5" : "translate-x-0.5"}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Active sessions */}
        <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-white/8 flex items-center gap-3">
            <Globe size={16} className="text-[#3cbfb0]" />
            <h3 className="text-white font-bold">Active Sessions</h3>
          </div>
          <div className="divide-y divide-white/5">
            {[
              { device: "Chrome · MacBook Pro", location: "Lagos, Nigeria", time: "Now · Current session", icon: "💻", current: true },
              { device: "Safari · iPhone 15 Pro", location: "Lagos, Nigeria", time: "2 hours ago", icon: "📱", current: false },
            ].map(({ device, location, time, icon, current }) => (
              <div key={device} className="flex items-center gap-4 px-6 py-4">
                <span className="text-2xl">{icon}</span>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">{device}</p>
                  <p className="text-[#8fa3be] text-xs">{location} · {time}</p>
                </div>
                {current ? (
                  <span className="text-[#3cbfb0] text-xs font-semibold bg-[#3cbfb0]/10 px-2 py-1 rounded-full">Active</span>
                ) : (
                  <button className="text-red-400 text-xs bg-red-500/10 px-3 py-1 rounded-lg border-none cursor-pointer hover:bg-red-500/20 transition-colors">
                    Revoke
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Data & account */}
        <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-white/8 flex items-center gap-3">
            <CreditCard size={16} className="text-[#3cbfb0]" />
            <h3 className="text-white font-bold">Account & Data</h3>
          </div>
          <div className="divide-y divide-white/5">
            {[
              { icon: Activity, label: "View Audit Log", desc: "All vault activity history", action: () => navigate("/app/audit"), danger: false },
              { icon: Download, label: "Export Vault Backup", desc: "Download encrypted backup file", action: () => {}, danger: false },
              { icon: Eye, label: "Privacy Policy", desc: "How we handle your data", action: () => {}, danger: false },
              { icon: LogOut, label: "Sign Out", desc: "Log out of this device", action: () => navigate("/"), danger: true },
              { icon: Trash2, label: "Delete Account", desc: "Permanently delete vault & data", action: () => {}, danger: true },
            ].map(({ icon: Icon, label, desc, action, danger }) => (
              <div
                key={label}
                onClick={action}
                className="flex items-center gap-4 px-6 py-3.5 cursor-pointer hover:bg-white/3 transition-colors"
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${danger ? "bg-red-500/15" : "bg-white/8"}`}>
                  <Icon size={16} className={danger ? "text-red-400" : "text-[#d0d8e4]"} />
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-medium ${danger ? "text-red-400" : "text-white"}`}>{label}</p>
                  <p className="text-[#8fa3be] text-xs">{desc}</p>
                </div>
                <ChevronRight size={15} className="text-[#8fa3be]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-center text-[#8fa3be] text-xs pt-2">
        Keevora v1.0.0 · Zero-Knowledge Encrypted · AES-256 · PBKDF2
      </p>
    </div>
  );
}
