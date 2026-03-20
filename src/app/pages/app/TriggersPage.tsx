import { useState } from "react";
import { useNavigate } from "react-router";
import { Clock, AlertTriangle, Upload, Bell, Info, Shield, Check } from "lucide-react";

export function TriggersPage() {
  const navigate = useNavigate();
  const [inactivityDays, setInactivityDays] = useState(90);
  const [gracePeriod, setGracePeriod] = useState(14);
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Active status bar */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-gradient-to-r from-[#3cbfb0]/15 to-[#1a3a6b]/30 border border-[#3cbfb0]/25 rounded-2xl p-5">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 bg-[#3cbfb0]/20 rounded-xl flex items-center justify-center">
            <Shield size={20} className="text-[#3cbfb0]" />
          </div>
          <div>
            <p className="text-white font-semibold">Triggers are Live</p>
            <p className="text-[#8fa3be] text-sm">Last check-in: Today at 9:41 AM · Next review in 78 days</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-full px-4 py-2">
          <div className="w-2 h-2 bg-[#3cbfb0] rounded-full animate-pulse" />
          <span className="text-[#3cbfb0] text-sm font-semibold">Monitoring Active</span>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Inactivity Trigger */}
        <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-amber-400/15 rounded-xl flex items-center justify-center">
              <Clock size={20} className="text-amber-400" />
            </div>
            <div>
              <h3 className="text-white font-bold">Inactivity Trigger</h3>
              <p className="text-[#8fa3be] text-sm">Release vault after extended absence</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Inactivity period */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-[#d0d8e4] text-sm font-medium">Inactivity Period</label>
                <span className="text-[#3cbfb0] font-bold bg-[#3cbfb0]/10 px-3 py-1 rounded-lg text-sm">{inactivityDays} days</span>
              </div>
              <input
                type="range" min={30} max={365} step={15}
                value={inactivityDays}
                onChange={(e) => setInactivityDays(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{ background: `linear-gradient(to right, #3cbfb0 ${((inactivityDays - 30) / 335) * 100}%, rgba(255,255,255,0.1) ${((inactivityDays - 30) / 335) * 100}%)` }}
              />
              <div className="flex justify-between mt-2">
                <span className="text-[#8fa3be] text-xs">30 days</span>
                <span className="text-[#8fa3be] text-xs">365 days</span>
              </div>
            </div>

            {/* Grace period */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-[#d0d8e4] text-sm font-medium">Grace Period</label>
                <span className="text-[#3cbfb0] font-bold bg-[#3cbfb0]/10 px-3 py-1 rounded-lg text-sm">{gracePeriod} days</span>
              </div>
              <input
                type="range" min={3} max={30} step={1}
                value={gracePeriod}
                onChange={(e) => setGracePeriod(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{ background: `linear-gradient(to right, #2563a8 ${((gracePeriod - 3) / 27) * 100}%, rgba(255,255,255,0.1) ${((gracePeriod - 3) / 27) * 100}%)` }}
              />
              <div className="flex justify-between mt-2">
                <span className="text-[#8fa3be] text-xs">3 days</span>
                <span className="text-[#8fa3be] text-xs">30 days</span>
              </div>
            </div>
          </div>

          {/* Flow summary */}
          <div className="mt-5 bg-[#060f22] rounded-xl p-4 space-y-2">
            <p className="text-[#8fa3be] text-xs font-semibold uppercase tracking-wider mb-3">Trigger Flow</p>
            {[
              { step: "1", text: `No login for ${inactivityDays} days → reminders sent`, active: true },
              { step: "2", text: `${gracePeriod}-day grace countdown begins`, active: true },
              { step: "3", text: "No response → vault release initiated", active: false },
            ].map(({ step, text, active }) => (
              <div key={step} className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${active ? "bg-[#3cbfb0] text-white" : "bg-amber-400/20 border border-amber-400/40 text-amber-400"}`}>
                  {step}
                </div>
                <p className="text-[#d0d8e4] text-xs">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Alert channels */}
        <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-blue-500/15 rounded-xl flex items-center justify-center">
              <Bell size={20} className="text-blue-400" />
            </div>
            <div>
              <h3 className="text-white font-bold">Notification Channels</h3>
              <p className="text-[#8fa3be] text-sm">How you'll be alerted before trigger fires</p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { label: "Push Notifications", desc: "In-app & browser alerts sent to your devices", state: pushEnabled, setter: setPushEnabled, icon: "📲" },
              { label: "SMS Messages", desc: "Text message to your registered phone number", state: smsEnabled, setter: setSmsEnabled, icon: "💬" },
              { label: "Email Alerts", desc: "Email to your verified address", state: emailEnabled, setter: setEmailEnabled, icon: "📧" },
            ].map(({ label, desc, state, setter, icon }) => (
              <div key={label} className="flex items-center gap-4 p-4 bg-white/3 border border-white/8 rounded-xl">
                <span className="text-xl flex-shrink-0">{icon}</span>
                <div className="flex-1">
                  <p className="text-white text-sm font-semibold">{label}</p>
                  <p className="text-[#8fa3be] text-xs">{desc}</p>
                </div>
                <button
                  onClick={() => setter(!state)}
                  className={`relative w-12 h-6 rounded-full border-none cursor-pointer transition-colors duration-300 flex-shrink-0 ${state ? "bg-[#3cbfb0]" : "bg-white/20"}`}
                >
                  <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${state ? "translate-x-6" : "translate-x-0.5"}`} />
                </button>
              </div>
            ))}
          </div>

          {/* Reminder schedule */}
          <div className="mt-5 bg-[#060f22] rounded-xl p-4">
            <p className="text-[#8fa3be] text-xs font-semibold uppercase tracking-wider mb-3">Reminder Schedule</p>
            <div className="space-y-2">
              {[
                { event: "First warning", timing: "14 days before trigger" },
                { event: "Second warning", timing: "7 days before trigger" },
                { event: "Final warning", timing: "Trigger day — grace starts" },
                { event: "Daily reminders", timing: "During grace period" },
              ].map(({ event, timing }) => (
                <div key={event} className="flex items-center justify-between">
                  <span className="text-[#d0d8e4] text-xs">{event}</span>
                  <span className="text-[#8fa3be] text-xs">{timing}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Death Verification */}
        <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-red-500/15 rounded-xl flex items-center justify-center">
              <AlertTriangle size={20} className="text-red-400" />
            </div>
            <div>
              <h3 className="text-white font-bold">Death Verification Flow</h3>
              <p className="text-[#8fa3be] text-sm">For beneficiaries to initiate after death</p>
            </div>
          </div>

          <div className="space-y-3 mb-5">
            {[
              { n: 1, text: "Trusted contact uploads death certificate" },
              { n: 2, text: "Supporting documents submitted" },
              { n: 3, text: "Keevora admin review (24–48 hours)" },
              { n: 4, text: "2-of-3 trusted contacts must confirm" },
              { n: 5, text: "7–14 day mandatory escalation delay" },
              { n: 6, text: "Time-limited vault access granted" },
            ].map(({ n, text }) => (
              <div key={n} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#1a3a6b] border border-[#3cbfb0]/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#3cbfb0] text-xs font-bold">{n}</span>
                </div>
                <p className="text-[#d0d8e4] text-sm">{text}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("/claim")}
            className="flex items-center gap-2 bg-red-500/15 hover:bg-red-500/25 text-red-300 border border-red-500/30 px-5 py-3 rounded-xl text-sm font-semibold cursor-pointer transition-colors"
          >
            <Upload size={15} />
            Initiate Beneficiary Claim
          </button>
        </div>

        {/* Emergency settings */}
        <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-purple-500/15 rounded-xl flex items-center justify-center">
              <Shield size={20} className="text-purple-400" />
            </div>
            <div>
              <h3 className="text-white font-bold">Emergency Override</h3>
              <p className="text-[#8fa3be] text-sm">Pause or cancel trigger actions</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { label: "Check In Now", desc: "Reset your inactivity timer immediately", action: "primary" },
              { label: "Pause Triggers", desc: "Suspend all triggers for 30 days", action: "warning" },
              { label: "Emergency Contact", desc: "Notify all beneficiaries of a false alarm", action: "danger" },
            ].map(({ label, desc, action }) => (
              <div key={label} className="flex items-center gap-4 p-4 bg-white/3 border border-white/8 rounded-xl">
                <div className="flex-1">
                  <p className="text-white text-sm font-semibold">{label}</p>
                  <p className="text-[#8fa3be] text-xs">{desc}</p>
                </div>
                <button className={`px-4 py-2 rounded-lg text-xs font-semibold border-none cursor-pointer transition-colors flex-shrink-0 ${
                  action === "primary" ? "bg-[#3cbfb0]/20 text-[#3cbfb0] hover:bg-[#3cbfb0]/30"
                  : action === "warning" ? "bg-amber-400/15 text-amber-400 hover:bg-amber-400/25"
                  : "bg-red-500/15 text-red-400 hover:bg-red-500/25"
                }`}>
                  {label.split(" ")[0]}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Save button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold border-none cursor-pointer transition-all shadow-xl ${
            saved
              ? "bg-green-500 text-white"
              : "bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white shadow-[#3cbfb0]/20"
          }`}
        >
          {saved ? <><Check size={16} /> Saved!</> : "Save Trigger Settings"}
        </button>
      </div>
    </div>
  );
}
