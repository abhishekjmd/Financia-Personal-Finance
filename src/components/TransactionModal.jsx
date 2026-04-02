import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/transactions";
import { X, Plus } from "lucide-react";
import { format } from "date-fns";

const EMPTY = {
  date: format(new Date(), "yyyy-MM-dd"),
  description: "",
  category: "Food",
  type: "expense",
  amount: "",
};

export default function TransactionModal({ tx, onClose }) {
  const { dispatch } = useApp();
  const [form, setForm] = useState(tx ? { ...tx, amount: String(tx.amount) } : EMPTY);
  const [errors, setErrors] = useState({});

  const isEdit = !!tx;

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = "Description required";
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      e.amount = "Valid amount required";
    if (!form.date) e.date = "Date required";
    return e;
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) return setErrors(e);

    const payload = { ...form, amount: parseFloat(form.amount) };
    dispatch({ type: isEdit ? "EDIT_TRANSACTION" : "ADD_TRANSACTION", payload });
    onClose();
  };

  // Close on Escape
  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);

  const inputClass =
    "w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-all duration-200";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className="relative w-full max-w-md rounded-2xl border shadow-2xl p-6 animate-fade-up"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border)",
          animationFillMode: "forwards",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-semibold text-lg" style={{ color: "var(--text-primary)" }}>
            {isEdit ? "Edit Transaction" : "Add Transaction"}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
            style={{ color: "var(--text-muted)" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--border)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Type toggle */}
        <div
          className="flex rounded-xl p-1 mb-4"
          style={{ background: "var(--bg-primary)" }}
        >
          {["income", "expense"].map((t) => (
            <button
              key={t}
              onClick={() => set("type", t)}
              className="flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all duration-200"
              style={{
                background: form.type === t ? "var(--bg-card)" : "transparent",
                color: form.type === t
                  ? t === "income" ? "#16a34a" : "#dc2626"
                  : "var(--text-muted)",
                boxShadow: form.type === t ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
              }}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {/* Description */}
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
              Description
            </label>
            <input
              type="text"
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="e.g. Grocery Shopping"
              className={inputClass}
              style={{
                background: "var(--bg-primary)",
                borderColor: errors.description ? "#dc2626" : "var(--border)",
                color: "var(--text-primary)",
              }}
            />
            {errors.description && (
              <p className="text-xs mt-1" style={{ color: "#dc2626" }}>{errors.description}</p>
            )}
          </div>

          {/* Amount & Date */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                Amount (₹)
              </label>
              <input
                type="number"
                value={form.amount}
                onChange={(e) => set("amount", e.target.value)}
                placeholder="0"
                className={inputClass}
                style={{
                  background: "var(--bg-primary)",
                  borderColor: errors.amount ? "#dc2626" : "var(--border)",
                  color: "var(--text-primary)",
                }}
              />
              {errors.amount && (
                <p className="text-xs mt-1" style={{ color: "#dc2626" }}>{errors.amount}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                Date
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => set("date", e.target.value)}
                className={inputClass}
                style={{
                  background: "var(--bg-primary)",
                  borderColor: errors.date ? "#dc2626" : "var(--border)",
                  color: "var(--text-primary)",
                }}
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
              Category
            </label>
            <div className="grid grid-cols-4 gap-2">
              {Object.entries(CATEGORIES)
                .filter(([k]) => k !== "Salary" && k !== "Freelance" && k !== "Investment")
                .concat(
                  form.type === "income"
                    ? Object.entries(CATEGORIES).filter(([k]) =>
                        ["Salary", "Freelance", "Investment"].includes(k)
                      )
                    : []
                )
                .slice(0, 12)
                .map(([name, { icon }]) => (
                  <button
                    key={name}
                    onClick={() => set("category", name)}
                    title={name}
                    className="flex flex-col items-center gap-1 p-2 rounded-xl border text-xs transition-all duration-150"
                    style={{
                      borderColor: form.category === name ? "var(--accent)" : "var(--border)",
                      background:
                        form.category === name
                          ? "color-mix(in srgb, var(--accent) 10%, transparent)"
                          : "var(--bg-primary)",
                      color:
                        form.category === name ? "var(--accent)" : "var(--text-muted)",
                    }}
                  >
                    <span className="text-base">{icon}</span>
                    <span className="truncate w-full text-center leading-tight">{name}</span>
                  </button>
                ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--border)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white transition-all flex items-center justify-center gap-2"
            style={{ background: "var(--accent)" }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.9"; }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
          >
            <Plus size={15} />
            {isEdit ? "Save Changes" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}
