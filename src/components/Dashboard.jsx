import { useApp } from "../context/AppContext";
import SummaryCards from "./SummaryCards";
import { BalanceTrendChart, SpendingPieChart, MonthlyBarChart } from "./Charts";
import { formatCurrency, formatDate, getCategoryMeta } from "../utils/helpers";
import { ArrowRight } from "lucide-react";

function RecentTransactions({ onNavigate }) {
  const { state } = useApp();
  const recent = state.transactions.slice(0, 6);

  return (
    <div
      className="rounded-2xl border p-5 opacity-0 animate-fade-up"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
        animationDelay: "500ms",
        animationFillMode: "forwards",
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-semibold text-base" style={{ color: "var(--text-primary)" }}>
            Recent Transactions
          </h3>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>Latest activity</p>
        </div>
        <button
          onClick={() => onNavigate("transactions")}
          className="flex items-center gap-1 text-xs font-medium transition-all"
          style={{ color: "var(--accent)" }}
        >
          View all <ArrowRight size={12} />
        </button>
      </div>

      <div className="space-y-1">
        {recent.map((tx, i) => {
          const meta = getCategoryMeta(tx.category);
          const isIncome = tx.type === "income";
          return (
            <div
              key={tx.id}
              className="flex items-center gap-3 p-2.5 rounded-xl transition-all duration-150 opacity-0 animate-fade-in"
              style={{
                animationDelay: `${500 + i * 50}ms`,
                animationFillMode: "forwards",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bg-primary)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                style={{ background: `${meta.color}22` }}
              >
                {meta.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate" style={{ color: "var(--text-primary)" }}>
                  {tx.description}
                </p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {formatDate(tx.date, "dd MMM")} · {tx.category}
                </p>
              </div>
              <span
                className="text-sm font-mono font-semibold flex-shrink-0"
                style={{ color: isIncome ? "#16a34a" : "#dc2626" }}
              >
                {isIncome ? "+" : "-"}{formatCurrency(tx.amount, true)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Dashboard({ onNavigate }) {
  const { state } = useApp();

  return (
    <div className="space-y-4">
      {/* Header */}
      <div
        className="opacity-0 animate-fade-up"
        style={{ animationFillMode: "forwards" }}
      >
        <h2 className="font-display font-semibold text-xl" style={{ color: "var(--text-primary)" }}>
          Overview
        </h2>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
          Your complete financial picture
        </p>
      </div>

      {/* Summary cards */}
      <SummaryCards />

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <BalanceTrendChart />
        <SpendingPieChart />
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <MonthlyBarChart />
        <RecentTransactions onNavigate={onNavigate} />
      </div>
    </div>
  );
}
