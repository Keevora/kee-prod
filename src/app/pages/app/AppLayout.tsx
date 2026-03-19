import { Outlet, useNavigate, useLocation } from "react-router";
import { LayoutDashboard, FolderLock, Users, Settings, Bell } from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Home", path: "/app" },
  { icon: FolderLock, label: "Vault", path: "/app/vault" },
  { icon: Users, label: "Contacts", path: "/app/beneficiaries" },
  { icon: Settings, label: "Settings", path: "/app/security" },
];

export function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/app") return location.pathname === "/app";
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-[#0d1b3e] flex flex-col items-center justify-start">
      {/* Phone-frame container */}
      <div
        className="w-full max-w-[430px] relative flex flex-col"
        style={{ minHeight: "100svh" }}
      >
        {/* Status bar */}
        <div className="flex items-center justify-between px-6 pt-4 pb-2 shrink-0">
          <span className="text-white text-xs font-semibold">9:41</span>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {[3, 4, 5, 5].map((h, i) => (
                <div key={i} className="w-1 bg-white rounded-sm" style={{ height: h }} />
              ))}
            </div>
            <svg className="w-4 h-3 text-white" viewBox="0 0 24 16" fill="currentColor">
              <rect x="0" y="4" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <rect x="20" y="7" width="3" height="6" rx="1" fill="currentColor" opacity="0.5" />
              <rect x="1.5" y="5.5" width="14" height="9" rx="1" fill="currentColor" />
            </svg>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 overflow-y-auto pb-24" style={{ scrollbarWidth: "none" }}>
          <Outlet />
        </div>

        {/* Bottom navigation */}
        <div
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-[#0d1b3e]/95 backdrop-blur-xl border-t border-white/10 px-4 pb-6 pt-3"
          style={{ zIndex: 50 }}
        >
          <div className="flex items-center justify-around">
            {navItems.map(({ icon: Icon, label, path }) => (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl border-none cursor-pointer transition-all duration-200 ${
                  isActive(path)
                    ? "bg-[#3cbfb0]/15"
                    : "bg-transparent"
                }`}
              >
                <Icon
                  size={22}
                  className={isActive(path) ? "text-[#3cbfb0]" : "text-[#8fa3be]"}
                />
                <span
                  className={`text-[10px] font-semibold ${
                    isActive(path) ? "text-[#3cbfb0]" : "text-[#8fa3be]"
                  }`}
                >
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
