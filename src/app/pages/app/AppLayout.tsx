import { useState } from "react";
import { Outlet, useNavigate, useLocation, Link } from "react-router";
import {
  LayoutDashboard, FolderLock, Users, Settings, Bell,
  Clock, Activity, ChevronLeft, ChevronRight, Menu, X,
  Shield, LogOut, Plus,
} from "lucide-react";
import { KeevorLogo } from "../../components/KeevorLogo";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/app" },
  { icon: FolderLock, label: "Vault", path: "/app/vault" },
  { icon: Users, label: "Beneficiaries", path: "/app/beneficiaries" },
  { icon: Clock, label: "Triggers", path: "/app/triggers" },
  { icon: Activity, label: "Audit Log", path: "/app/audit" },
  { icon: Settings, label: "Settings", path: "/app/security" },
];

export function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/app") return location.pathname === "/app";
    return location.pathname.startsWith(path);
  };

  const pageTitle = navItems.find((n) => isActive(n.path))?.label ?? "Dashboard";

  return (
    <div className="min-h-screen bg-[#060f22] flex">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-screen bg-[#0d1b3e] border-r border-white/8 flex flex-col z-50 transition-all duration-300
          ${collapsed ? "w-[72px]" : "w-[240px]"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Logo */}
        <div className={`flex items-center gap-3 px-4 h-16 border-b border-white/8 flex-shrink-0 ${collapsed ? "justify-center" : ""}`}>
          <KeevorLogo size={32} />
          {!collapsed && (
            <span className="text-white font-black text-lg tracking-tight">Keevora</span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-2 overflow-y-auto">
          <div className="flex flex-col gap-0.5">
            {navItems.map(({ icon: Icon, label, path }) => (
              <button
                key={path}
                onClick={() => { navigate(path); setMobileOpen(false); }}
                title={collapsed ? label : undefined}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl border-none cursor-pointer transition-all duration-150 text-left w-full group
                  ${isActive(path)
                    ? "bg-[#3cbfb0]/15 text-[#3cbfb0]"
                    : "text-[#8fa3be] hover:bg-white/6 hover:text-white"}
                  ${collapsed ? "justify-center" : ""}
                `}
              >
                <Icon size={19} className="flex-shrink-0" />
                {!collapsed && (
                  <span className="text-sm font-medium">{label}</span>
                )}
                {!collapsed && isActive(path) && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#3cbfb0]" />
                )}
              </button>
            ))}
          </div>
        </nav>

        {/* Add Item quick button */}
        {!collapsed && (
          <div className="px-3 pb-3">
            <button
              onClick={() => { navigate("/app/vault/new"); setMobileOpen(false); }}
              className="w-full flex items-center justify-center gap-2 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white py-2.5 rounded-xl text-sm font-semibold border-none cursor-pointer transition-colors shadow-lg shadow-[#3cbfb0]/20"
            >
              <Plus size={16} />
              Add Vault Item
            </button>
          </div>
        )}
        {collapsed && (
          <div className="px-2 pb-3">
            <button
              onClick={() => { navigate("/app/vault/new"); setMobileOpen(false); }}
              title="Add Vault Item"
              className="w-full flex items-center justify-center bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white p-2.5 rounded-xl border-none cursor-pointer transition-colors"
            >
              <Plus size={18} />
            </button>
          </div>
        )}

        {/* Bottom: user + collapse */}
        <div className={`border-t border-white/8 p-3 flex items-center gap-3 ${collapsed ? "justify-center flex-col" : ""}`}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3cbfb0] to-[#1a3a6b] flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-xs">JA</span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-semibold truncate">John Adeyemi</p>
              <p className="text-[#8fa3be] text-[10px] truncate">Guardian Plan</p>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={() => navigate("/")}
              title="Sign out"
              className="text-[#8fa3be] hover:text-red-400 transition-colors bg-transparent border-none cursor-pointer flex-shrink-0"
            >
              <LogOut size={15} />
            </button>
          )}
        </div>

        {/* Collapse toggle (desktop) */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex absolute -right-3 top-[72px] w-6 h-6 bg-[#1a3a6b] border border-white/15 rounded-full items-center justify-center cursor-pointer hover:bg-[#2563a8] transition-colors z-10"
        >
          {collapsed
            ? <ChevronRight size={12} className="text-white" />
            : <ChevronLeft size={12} className="text-white" />
          }
        </button>
      </aside>

      {/* Main content */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${collapsed ? "lg:ml-[72px]" : "lg:ml-[240px]"}`}>
        {/* Top header */}
        <header className="sticky top-0 z-30 h-16 bg-[#060f22]/95 backdrop-blur-xl border-b border-white/8 flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            {/* Mobile menu */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-9 h-9 bg-white/8 rounded-xl flex items-center justify-center border-none cursor-pointer hover:bg-white/15"
            >
              <Menu size={18} className="text-white" />
            </button>
            <h1 className="text-white font-bold text-lg">{pageTitle}</h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Security badge */}
            <div className="hidden sm:flex items-center gap-1.5 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-full px-3 py-1.5">
              <Shield size={12} className="text-[#3cbfb0]" />
              <span className="text-[#3cbfb0] text-xs font-semibold">Vault Secured</span>
            </div>

            {/* Notifications */}
            <button
              onClick={() => navigate("/app/triggers")}
              className="relative w-9 h-9 bg-white/8 rounded-xl flex items-center justify-center border border-white/10 cursor-pointer hover:bg-white/15 transition-colors"
            >
              <Bell size={17} className="text-[#d0d8e4]" />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#3cbfb0] rounded-full" />
            </button>

            {/* Avatar */}
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3cbfb0] to-[#1a3a6b] flex items-center justify-center cursor-pointer">
              <span className="text-white font-bold text-xs">JA</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
