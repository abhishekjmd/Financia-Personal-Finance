import { useApp, useSummary } from "../context/AppContext";
import { getCategoryBreakdown, getMonthlyData, formatCurrency, formatDate } from "../utils/helpers";
import { TrendingUp, TrendingDown, AlertCircle, Award, Target, BarChart2 } from "lucide-react";

function InsightCard({ icon: Icon, color, title, value, subtitle, delay = 0 }) {
  return (
    <div
      className="rounded-2xl border p-5 opacity-0 animate-fade-up"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
        animationDelay: `${delay}ms`,
        animationFillMode: "forwards",
      }}
    >
      <div className="flex items-start gap-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${color}22` }}
        >
          <Icon size={20} style={{ color }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium mb-0.5" style={{ color: "var(--text-muted)" }}>{title}</p>
          <p className="font-display font-semibold text-lg truncate" style={{ color: "var(--text-primary)" }}>
            {value}
          </p>
          {subtitle && (
            <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function MonthlyComparisonTable() {
  const { state } = useApp();
  const data = getMonthlyData(state.transactions).slice(-3).reverse();

  return (
    <div
      className="rounded-2xl border p-5 opacity-0 animate-fade-up"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
        animationDelay: "300ms",
        animationFillMode: "forwards",
      }}
    >
      <div className="mb-4">
        <h3 className="font-display font-semibold text-base" style={{ color: "var(--text-primary)" }}>
          Monthly Comparison
        </h3>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
          Last 3 months at a glance
        </p>
      </div>

      <div className="space-y-3">
        {data.map((m, i) => {
          const savings = m.income - m.expenses;
          const savingsRate = m.income > 0 ? (savings / m.income) * 100 : 0;
          const positive = savings >= 0;
          return (
            <div
              key={m.month}
              className="p-4 rounded-xl border"
              style={{
                borderColor: i === 0 ? "var(--accent)" : "var(--border)",
                background: i === 0
                  ? "color-mix(in srgb, var(--accent) 5%, transparent)"
                  : "var(--bg-primary)",
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm" style={{ color: "var(--text-primary)" }}>
                    {m.month}
                  </span>
                  {i === 0 && (
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{ background: "var(--accent)", color: "#fff" }}
                    >
                      Latest
                    </span>
                  )}
                </div>
                <span
                  className="text-sm font-mono font-semibold"
                  style={{ color: positive ? "#16a34a" : "#dc2626" }}
                >
                  {positive ? "+" : ""}{formatCurrency(savings, true)}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  { label: "Income", value: m.income, color: "#16a34a" },
                  { label: "Expenses", value: m.expenses, color: "#dc2626" },
                  { label: "Savings %", value: `${savingsRate.toFixed(0)}%`, color: positive ? "#16a34a" : "#dc2626", isText: true },
                ].map(({ label, value, color, isText }) => (
                  <div key={label}>
                    <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>{label}</p>
                    <p className="text-sm font-semibold font-mono" style={{ color }}>
                      {isText ? value : formatCurrency(value, true)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TopSpendingCategories() {
  const { state } = useApp();
  const categories = getCategoryBreakdown(state.transactions).slice(0, 6);
  const total = categories.reduce((s, c) => s + c.value, 0);

  return (
    <div
      className="rounded-2xl border p-5 opacity-0 animate-fade-up"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
        animationDelay: "400ms",
        animationFillMode: "forwards",
      }}
    >
      <div className="mb-4">
        <h3 className="font-display font-semibold text-base" style={{ color: "var(--text-primary)" }}>
          Top Spending Categories
        </h3>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
          All-time breakdown
        </p>
      </div>

      <div className="space-y-4">
        {categories.map((cat, i) => (
          <div key={cat.name}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-base">{cat.icon}</span>
                <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                  {cat.name}
                </span>
                {i === 0 && (
                  <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "#fca5a533", color: "#dc2626" }}>
                    Top
                  </span>
                )}
              </div>
              <div className="text-right">
                <span className="text-sm font-mono font-medium" style={{ color: "var(--text-primary)" }}>
                  {formatCurrency(cat.value, true)}
                </span>
                <span className="text-xs ml-2" style={{ color: "var(--text-muted)" }}>
                  {((cat.value / total) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${(cat.value / total) * 100}%`,
                  background: cat.color,
                  transitionDelay: `${i * 100}ms`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecentActivity() {
  const { state } = useApp();
  const recent = state.transactions.slice(0, 5);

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
      <div className="mb-4">
        <h3 className="font-display font-semibold text-base" style={{ color: "var(--text-primary)" }}>
          Recent Activity
        </h3>
      </div>
      <div className="space-y-3">
        {recent.map((tx) => (
          <div key={tx.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                style={{ background: `${getCategoryColor(tx.category)}22` }}
              >
                {getCategoryIcon(tx.category)}
              </div>
              <div>
                <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                  {tx.description}
                </p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {formatDate(tx.date, "dd MMM")}
                </p>
              </div>
            </div>
            <span
              className="text-sm font-mono font-semibold"
              style={{ color: tx.type === "income" ? "#16a34a" : "#dc2626" }}
            >
              {tx.type === "income" ? "+" : "-"}{formatCurrency(tx.amount, true)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Inline helpers to avoid circular import
function getCategoryIcon(cat) {
  const MAP = { Food: "🍽️", Transport: "🚗", Shopping: "🛍️", Housing: "🏠", Entertainment: "🎬", Health: "💊", Utilities: "⚡", Education: "📚", Salary: "💼", Freelance: "💻", Investment: "📈" };
  return MAP[cat] || "📦";
}
function getCategoryColor(cat) {
  const MAP = { Food: "#e8803a", Transport: "#3a8ee8", Shopping: "#9b3ae8", Housing: "#3ae8c8", Entertainment: "#e83a6e", Health: "#3ae868", Utilities: "#e8d43a", Education: "#3a5ae8", Salary: "#4ade80", Freelance: "#67e8f9", Investment: "#a3e635" };
  return MAP[cat] || "#a8a29e";
}

export default function Insights() {
  const { state } = useApp();
  const summary = useSummary();
  const monthly = getMonthlyData(state.transactions);
  const categories = getCategoryBreakdown(state.transactions);

  const topCategory = categories[0];
  const lastMonth = monthly[monthly.length - 1];
  const prevMonth = monthly[monthly.length - 2];
  const monthChange = lastMonth && prevMonth
    ? ((lastMonth.expenses - prevMonth.expenses) / prevMonth.expenses) * 100
    : 0;

  const avgMonthlyExpense = monthly.length
    ? monthly.reduce((s, m) => s + m.expenses, 0) / monthly.length
    : 0;

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display font-semibold text-xl" style={{ color: "var(--text-primary)" }}>
          Insights
        </h2>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
          Smart observations from your financial data
        </p>
      </div>

      {/* Quick insights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <InsightCard
          icon={Award}
          color="#d4a840"
          title="Top Spending Category"
          value={topCategory ? `${topCategory.icon} ${topCategory.name}` : "—"}
          subtitle={topCategory ? formatCurrency(topCategory.value) : "No data"}
          delay={0}
        />
        <InsightCard
          icon={monthChange >= 0 ? TrendingUp : TrendingDown}
          color={monthChange >= 0 ? "#dc2626" : "#16a34a"}
          title="Month-over-Month"
          value={`${monthChange >= 0 ? "+" : ""}${monthChange.toFixed(1)}%`}
          subtitle={`Spending vs previous month`}
          delay={100}
        />
        <InsightCard
          icon={BarChart2}
          color="#2563eb"
          title="Avg Monthly Spend"
          value={formatCurrency(avgMonthlyExpense, true)}
          subtitle="Based on all months"
          delay={200}
        />
        <InsightCard
          icon={Target}
          color="#7c3aed"
          title="Savings Rate"
          value={`${summary.savingsRate.toFixed(1)}%`}
          subtitle={summary.savingsRate >= 20 ? "✅ On track (>20% target)" : "⚠️ Below 20% target"}
          delay={300}
        />
      </div>

      {/* Detailed panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <MonthlyComparisonTable />
        <TopSpendingCategories />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RecentActivity />

        {/* Tip card */}
        <div
          className="rounded-2xl border p-5 opacity-0 animate-fade-up"
          style={{
            background: "color-mix(in srgb, var(--accent) 8%, var(--bg-card))",
            borderColor: "color-mix(in srgb, var(--accent) 30%, var(--border))",
            animationDelay: "600ms",
            animationFillMode: "forwards",
          }}
        >
          <div className="flex items-start gap-3 mb-4">
            <AlertCircle size={18} style={{ color: "var(--accent)" }} className="mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-display font-semibold text-base" style={{ color: "var(--text-primary)" }}>
                Smart Observations
              </h3>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                Based on your spending patterns
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              summary.savingsRate < 20 && {
                emoji: "⚠️",
                text: `Your savings rate is ${summary.savingsRate.toFixed(1)}%. Financial experts recommend saving at least 20% of income.`,
              },
              topCategory && {
                emoji: "💡",
                text: `${topCategory.name} is your biggest expense at ${formatCurrency(topCategory.value, true)}. Consider setting a budget here.`,
              },
              summary.income > 0 && {
                emoji: "📊",
                text: `You've earned ${formatCurrency(summary.income, true)} and spent ${formatCurrency(summary.expenses, true)} overall — keeping ${formatCurrency(summary.balance, true)} net.`,
              },
              monthChange > 10 && {
                emoji: "📈",
                text: `Spending increased ${monthChange.toFixed(1)}% vs last month. Review discretionary spending.`,
              },
            ]
              .filter(Boolean)
              .slice(0, 3)
              .map((obs, i) => (
                <div
                  key={i}
                  className="flex gap-3 p-3 rounded-xl"
                  style={{ background: "color-mix(in srgb, var(--accent) 5%, var(--bg-card))" }}
                >
                  <span className="text-base">{obs.emoji}</span>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{obs.text}</p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
