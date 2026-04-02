import { format, parseISO, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";
import { CATEGORIES } from "../data/transactions";

export function formatCurrency(amount, compact = false) {
  if (compact && amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  if (compact && amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr, fmt = "dd MMM yyyy") {
  try {
    return format(parseISO(dateStr), fmt);
  } catch {
    return dateStr;
  }
}

export function getCategoryMeta(category) {
  return CATEGORIES[category] || CATEGORIES["Other"];
}

export function getMonthlyData(transactions) {
  const monthMap = {};

  transactions.forEach((tx) => {
    const key = format(parseISO(tx.date), "MMM yy");
    if (!monthMap[key]) monthMap[key] = { month: key, income: 0, expenses: 0, balance: 0 };
    if (tx.type === "income") monthMap[key].income += tx.amount;
    else monthMap[key].expenses += tx.amount;
    monthMap[key].balance = monthMap[key].income - monthMap[key].expenses;
  });

  // Sort by actual date
  return Object.values(monthMap).sort((a, b) => {
    const parse = (s) => new Date(`01 ${s}`);
    return parse(a.month) - parse(b.month);
  });
}

export function getCategoryBreakdown(transactions) {
  const map = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });

  return Object.entries(map)
    .map(([name, value]) => ({
      name,
      value,
      color: getCategoryMeta(name).color,
      icon: getCategoryMeta(name).icon,
    }))
    .sort((a, b) => b.value - a.value);
}

export function exportToCSV(transactions) {
  const headers = ["Date", "Description", "Category", "Type", "Amount"];
  const rows = transactions.map((t) => [
    formatDate(t.date),
    `"${t.description}"`,
    t.category,
    t.type,
    t.amount,
  ]);

  const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `transactions_${format(new Date(), "yyyy-MM-dd")}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function clsx(...args) {
  return args.filter(Boolean).join(" ");
}
