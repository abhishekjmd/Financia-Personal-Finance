import { useApp } from "../context/AppContext";
import { getMonthlyData, getCategoryBreakdown, formatCurrency } from "../utils/helpers";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

const CustomTooltipBalance = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl border shadow-xl p-3 text-sm"
      style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
    >
      <p className="font-medium mb-2" style={{ color: "var(--text-primary)" }}>{label}</p>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span style={{ color: "var(--text-secondary)" }}>{p.name}:</span>
          <span className="font-mono font-medium" style={{ color: "var(--text-primary)" }}>
            {formatCurrency(p.value, true)}
          </span>
        </div>
      ))}
    </div>
  );
};

const CustomTooltipPie = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div
      className="rounded-xl border shadow-xl p-3 text-sm"
      style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
    >
      <div className="flex items-center gap-2 mb-1">
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.payload.color }} />
        <span className="font-medium" style={{ color: "var(--text-primary)" }}>{d.name}</span>
      </div>
      <div className="font-mono" style={{ color: "var(--text-secondary)" }}>
        {formatCurrency(d.value)}
      </div>
      <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
        {d.payload.percent ? `${(d.payload.percent * 100).toFixed(1)}%` : ""}
      </div>
    </div>
  );
};

export function BalanceTrendChart() {
  const { state } = useApp();
  const data = getMonthlyData(state.transactions);

  return (
    <div
      className="rounded-2xl border p-5 opacity-0 animate-fade-up"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
        animationDelay: "200ms",
        animationFillMode: "forwards",
      }}
    >
      <div className="mb-4">
        <h3 className="font-display font-semibold text-base" style={{ color: "var(--text-primary)" }}>
          Balance Trend
        </h3>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
          Monthly income vs expenses over time
        </p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#dc2626" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => formatCurrency(v, true)}
            width={55}
          />
          <Tooltip content={<CustomTooltipBalance />} />
          <Area
            type="monotone"
            dataKey="income"
            name="Income"
            stroke="#16a34a"
            strokeWidth={2}
            fill="url(#incomeGrad)"
          />
          <Area
            type="monotone"
            dataKey="expenses"
            name="Expenses"
            stroke="#dc2626"
            strokeWidth={2}
            fill="url(#expenseGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SpendingPieChart() {
  const { state } = useApp();
  const data = getCategoryBreakdown(state.transactions).slice(0, 7);
  const total = data.reduce((s, d) => s + d.value, 0);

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
          Spending Breakdown
        </h3>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
          Where your money goes
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltipPie />} />
          </PieChart>
        </ResponsiveContainer>

        <div className="w-full space-y-2">
          {data.slice(0, 5).map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <span className="text-sm">{item.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between text-xs mb-0.5">
                  <span style={{ color: "var(--text-secondary)" }}>{item.name}</span>
                  <span className="font-mono" style={{ color: "var(--text-primary)" }}>
                    {formatCurrency(item.value, true)}
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${(item.value / total) * 100}%`, background: item.color }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MonthlyBarChart() {
  const { state } = useApp();
  const data = getMonthlyData(state.transactions);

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
          Monthly Overview
        </h3>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
          Income vs expenses by month
        </p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 0 }} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => formatCurrency(v, true)}
            width={55}
          />
          <Tooltip content={<CustomTooltipBalance />} />
          <Bar dataKey="income" name="Income" fill="#16a34a" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expenses" name="Expenses" fill="#dc2626" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
