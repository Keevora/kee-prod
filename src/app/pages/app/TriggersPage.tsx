import { useState } from "react";
import { useNavigate } from "react-router";
import { Clock, AlertTriangle, Upload, Bell, ChevronLeft, Info, Shield } from "lucide-react";

export function TriggersPage() {
  const navigate = useNavigate();
  const [inactivityDays, setInactivityDays] = useState(90);
  const [gracePeriod, setGracePeriod] = useState(14);
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [showDeathFlow, setShowDeathFlow] = useState(false);

  return (
    <div className="px-5 pt-2 pb-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <button onClick={() => navigate("/app")} className="w-9 h-9 bg-white/8 rounded-xl flex items-center justify-center border-none cursor-pointer hover:bg-white/15 transition-colors">
          <ChevronLeft size={20} className="text-white" />
        </button>
        <div>
          <h2 className="text-white font-black" style={{ fontSize: "1.4rem" }}>Trigger Settings</h2>
          <p className="text-[#8fa3be] text-xs">Configure your vault release conditions</p>
        </div>
      </div>

      {/* Active status */}
      <div className="bg-gradient-to-r from-[#3cbfb0]/20 to-[#1a3a6b]/30 border border-[#3cbfb0]/30 rounded-2xl p-4 mb-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#3cbfb0]/20 rounded-xl flex items-center justify-center">
              <Shield size={20} className="text-[#3cbfb0]" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Triggers Active</p>
              <p className="text-[#8fa3be] text-xs">Last check-in: Today</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 bg-[#3cbfb0] rounded-full animate-pulse" />
            <span className="text-[#3cbfb0] text-xs font-semibold">Live</span>
          </div>
        </div>
      </div>

      {/* Inactivity Trigger */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-amber-400/15 rounded-xl flex items-center justify-center">
            <Clock size={20} className="text-amber-400" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm">Inactivity Trigger</p>
            <p className="text-[#8fa3be] text-xs">Release after X days of no login</p>
          </div>
        </div>

        {/* Days selector */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-[#d0d8e4] text-sm">Inactivity Period</label>
            <span className="text-[#3cbfb0] font-bold text-sm">{inactivityDays} days</span>
          </div>
          <input
            type="range"
            min={30}
            max={365}
            step={15}
            value={inactivityDays}
            onChange={(e) => setInactivityDays(Number(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #3cbfb0 ${((inactivityDays - 30) / 335) * 100}%, rgba(255,255,255,0.1) ${((inactivityDays - 30) / 335) * 100}%)`,
            }}
          />
          <div className="flex justify-between mt-1">
            <span className="text-[#8fa3be] text-[10px]">30 days</span>
            <span className="text-[#8fa3be] text-[10px]">365 days</span>
          </div>
        </div>

        {/* Grace period */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-[#d0d8e4] text-sm">Grace Period</label>
            <span className="text-[#3cbfb0] font-bold text-sm">{gracePeriod} days</span>
          </div>
          <input
            type="range"
            min={3}
            max={30}
            step={1}
            value={gracePeriod}
            onChange={(e) => setGracePeriod(Number(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #2563a8 ${((gracePeriod - 3) / 27) * 100}%, rgba(255,255,255,0.1) ${((gracePeriod - 3) / 27) * 100}%)`,
            }}
          />
        </div>

        {/* Flow description */}
        <div className="mt-4 bg-[#0d1b3e]/60 rounded-xl p-3">
          <p className="text-[#8fa3be] text-xs leading-relaxed">
            If no login for <span className="text-white font-semibold">{inactivityDays} days</span>:
            push + SMS + email reminders sent →
            <span className="text-[#3cbfb0] font-semibold"> {gracePeriod}-day grace countdown</span> begins →
            vault release initiated if no response.
          </p>
        </div>
      </div>

      {/* Notification channels */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-500/15 rounded-xl flex items-center justify-center">
            <Bell size={20} className="text-blue-400" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm">Alert Channels</p>
            <p className="text-[#8fa3be] text-xs">How we'll notify you before trigger</p>
          </div>
        </div>

        {[
          { label: "Push Notifications", desc: "In-app alerts", state: pushEnabled, setter: setPushEnabled },
          { label: "SMS Messages", desc: "Text to your phone", state: smsEnabled, setter: setSmsEnabled },
          { label: "Email Alerts", desc: "To your registered email", state: emailEnabled, setter: setEmailEnabled },
        ].map(({ label, desc, state, setter }) => (
          <div key={label} className="flex items-center justify-between py-3 border-b border-white/8 last:border-0">
            <div>
              <p className="text-white text-sm font-medium">{label}</p>
              <p className="text-[#8fa3be] text-xs">{desc}</p>
            </div>
            <button
              onClick={() => setter(!state)}
              className={`relative w-12 h-6 rounded-full border-none cursor-pointer transition-colors duration-300 ${state ? "bg-[#3cbfb0]" : "bg-white/20"}`}
            >
              <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${state ? "translate-x-6" : "translate-x-0.5"}`} />
            </button>
          </div>
        ))}
      </div>

      {/* Death Verification */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-red-500/15 rounded-xl flex items-center justify-center">
            <AlertTriangle size={20} className="text-red-400" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm">Death Verification Flow</p>
            <p className="text-[#8fa3be] text-xs">For beneficiaries to submit after death</p>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          {[
            { step: "1", text: "Trusted contact uploads death certificate" },
            { step: "2", text: "Supporting documents submitted" },
            { step: "3", text: "Keevora manual review (24-48h)" },
            { step: "4", text: "2-of-3 trusted contacts must confirm" },
            { step: "5", text: "7-14 day escalation delay period" },
            { step: "6", text: "Vault access granted" },
          ].map(({ step, text }) => (
            <div key={step} className="flex items-start gap-2.5">
              <div className="w-5 h-5 bg-[#1a3a6b] border border-[#3cbfb0]/40 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-[#3cbfb0] text-[9px] font-bold">{step}</span>
              </div>
              <p className="text-[#d0d8e4] text-xs leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate("/claim")}
          className="w-full flex items-center justify-center gap-2 bg-red-500/15 text-red-300 border border-red-500/30 py-3 rounded-xl text-sm font-semibold cursor-pointer hover:bg-red-500/20 transition-colors"
        >
          <Upload size={15} />
          Initiate Claim (Beneficiary)
        </button>
      </div>

      {/* Save */}
      <button className="w-full bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white py-4 rounded-2xl font-semibold border-none cursor-pointer transition-colors shadow-xl">
        Save Trigger Settings
      </button>
    </div>
  );
}
