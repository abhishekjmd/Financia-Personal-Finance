import { useEffect, useRef, useState } from "react";
import { useSummary } from "../context/AppContext";
import { formatCurrency } from "../utils/helpers";
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from "lucide-react";

function AnimatedNumber({ value, prefix = "₹" }) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef();
  const startRef = useRef(null);
  const duration = 900;

  useEffect(() => {
    startRef.current = null;
    const animate = (ts) => {
      if (!startRef.current) startRef.current = ts;
      const progress = Math.min((ts - startRef.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value]);

  if (value >= 100000) return <span>{formatCurrency(display, true)}</span>;
  return (
    <span>
      {prefix}
      {display.toLocaleString("en-IN")}
    </span>
  );
}

const CARDS = [
  {
    key: "balance",
    label: "Total Balance",
    icon: Wallet,
    colorVar: "var(--accent)",
    bgClass: "bg-amber-50 dark:bg-amber-950/20",
    textClass: "",
    accent: true,
  },
  {
    key: "income",
    label: "Total Income",
    icon: TrendingUp,
    colorVar: "#16a34a",
    darkColor: "#4ade80",
    bgClass: "bg-green-50 dark:bg-green-950/20",
  },
  {
    key: "expenses",
    label: "Total Expenses",
    icon: TrendingDown,
    colorVar: "#dc2626",
    darkColor: "#fb7185",
    bgClass: "bg-red-50 dark:bg-red-950/20",
  },
  {
    key: "savingsRate",
    label: "Savings Rate",
    icon: PiggyBank,
    colorVar: "#2563eb",
    darkColor: "#60a5fa",
    bgClass: "bg-blue-50 dark:bg-blue-950/20",
    isSavings: true,
  },
];

export default function SummaryCards() {
  const summary = useSummary();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {CARDS.map(({ key, label, icon: Icon, colorVar, isSavings }, i) => {
        const value = summary[key];
        return (
          <div
            key={key}
            className="rounded-2xl p-5 border transition-all duration-300 hover:shadow-md group opacity-0 animate-fade-up"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border)",
              animationDelay: `${i * 80}ms`,
              animationFillMode: "forwards",
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
                style={{
                  background: `color-mix(in srgb, ${colorVar} 15%, transparent)`,
                }}
              >
                <Icon size={18} style={{ color: colorVar }} strokeWidth={2} />
              </div>
              {key === "balance" && (
                <span
                  className="text-xs font-medium px-2 py-1 rounded-full"
                  style={{
                    background: `color-mix(in srgb, ${colorVar} 12%, transparent)`,
                    color: colorVar,
                  }}
                >
                  Net
                </span>
              )}
            </div>

            <div>
              <p className="text-xs font-medium mb-1" style={{ color: "var(--text-muted)" }}>
                {label}
              </p>
              <p
                className="text-2xl font-display font-semibold tracking-tight"
                style={{ color: isSavings ? colorVar : "var(--text-primary)" }}
              >
                {isSavings ? (
                  <span>{value.toFixed(1)}%</span>
                ) : (
                  <AnimatedNumber value={value} />
                )}
              </p>
            </div>

            {/* Progress bar for savings rate */}
            {isSavings && (
              <div className="mt-3 h-1 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${Math.min(value, 100)}%`,
                    background: colorVar,
                  }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
