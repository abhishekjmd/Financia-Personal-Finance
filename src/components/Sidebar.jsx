import { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Lightbulb,
  Sun,
  Moon,
  ChevronDown,
  Shield,
  Eye,
  Menu,
  X,
  TrendingUp,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", icon: ArrowLeftRight },
  { id: "insights", label: "Insights", icon: Lightbulb },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  const { state, dispatch } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);

  const toggleDark = () => dispatch({ type: "TOGGLE_DARK" });
  const setRole = (r) => {
    dispatch({ type: "SET_ROLE", payload: r });
    setRoleOpen(false);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "var(--accent)" }}
          >
            <TrendingUp size={18} className="text-white" strokeWidth={2.5} />
          </div>
          <div>
            <div
              className="font-display font-semibold text-base leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              Financia
            </div>
            <div className="text-xs" style={{ color: "var(--text-muted)" }}>
              Personal Finance
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon }, i) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => { setActiveTab(id); setMobileOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                background: active ? "var(--accent)" : "transparent",
                color: active ? "#ffffff" : "var(--text-secondary)",
                animationDelay: `${i * 60}ms`,
              }}
              onMouseEnter={(e) => {
                if (!active) e.currentTarget.style.background = "var(--border)";
              }}
              onMouseLeave={(e) => {
                if (!active) e.currentTarget.style.background = "transparent";
              }}
            >
              <Icon size={17} strokeWidth={active ? 2.5 : 2} />
              {label}
            </button>
          );
        })}
      </nav>

      {/* Bottom controls */}
      <div className="p-4 space-y-3 border-t" style={{ borderColor: "var(--border)" }}>
        {/* Role switcher */}
        <div className="relative">
          <button
            onClick={() => setRoleOpen(!roleOpen)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all"
            style={{
              background: "var(--border)",
              color: "var(--text-secondary)",
            }}
          >
            <div className="flex items-center gap-2">
              {state.role === "admin" ? (
                <Shield size={15} style={{ color: "var(--accent)" }} />
              ) : (
                <Eye size={15} />
              )}
              <span className="capitalize">{state.role}</span>
            </div>
            <ChevronDown
              size={14}
              className="transition-transform"
              style={{ transform: roleOpen ? "rotate(180deg)" : "none" }}
            />
          </button>

          {roleOpen && (
            <div
              className="absolute bottom-full mb-2 left-0 right-0 rounded-xl overflow-hidden shadow-lg border z-50"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              {["viewer", "admin"].map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className="w-full flex items-center gap-2 px-4 py-3 text-sm capitalize transition-all"
                  style={{
                    color: state.role === r ? "var(--accent)" : "var(--text-secondary)",
                    background: state.role === r ? "color-mix(in srgb, var(--accent) 10%, transparent)" : "transparent",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "var(--border)"; }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = state.role === r
                      ? "color-mix(in srgb, var(--accent) 10%, transparent)"
                      : "transparent";
                  }}
                >
                  {r === "admin" ? <Shield size={14} /> : <Eye size={14} />}
                  {r}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dark mode */}
        <button
          onClick={toggleDark}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all"
          style={{ color: "var(--text-secondary)" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "var(--border)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
        >
          {state.darkMode ? <Sun size={15} /> : <Moon size={15} />}
          {state.darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className="hidden lg:flex flex-col w-60 h-screen sticky top-0 border-r flex-shrink-0"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border)",
        }}
      >
        <SidebarContent />
      </aside>

      {/* Mobile header */}
      <div
        className="lg:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 h-14 border-b"
        style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: "var(--accent)" }}
          >
            <TrendingUp size={14} className="text-white" strokeWidth={2.5} />
          </div>
          <span
            className="font-display font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Financia
          </span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ color: "var(--text-secondary)" }}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 z-40 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside
            className="lg:hidden fixed top-0 left-0 bottom-0 z-50 w-64 border-r"
            style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
          >
            <SidebarContent />
          </aside>
        </>
      )}
    </>
  );
}
