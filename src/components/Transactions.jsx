import { useState } from "react";
import { useApp, useFilteredTransactions } from "../context/AppContext";
import { CATEGORIES } from "../data/transactions";
import { formatCurrency, formatDate, getCategoryMeta, exportToCSV } from "../utils/helpers";
import TransactionModal from "./TransactionModal";
import {
  Search, SlidersHorizontal, Download, Plus, Pencil, Trash2,
  ArrowUpDown, ArrowUp, ArrowDown, ChevronDown
} from "lucide-react";

export default function Transactions() {
  const { state, dispatch } = useApp();
  const filtered = useFilteredTransactions();
  const { filters, role } = state;
  const isAdmin = role === "admin";

  const [showModal, setShowModal] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const set = (k, v) => dispatch({ type: "SET_FILTER", payload: { [k]: v } });

  const toggleSort = (field) => {
    if (filters.sortBy === field) {
      set("sortDir", filters.sortDir === "asc" ? "desc" : "asc");
    } else {
      dispatch({ type: "SET_FILTER", payload: { sortBy: field, sortDir: "desc" } });
    }
  };

  const SortIcon = ({ field }) => {
    if (filters.sortBy !== field) return <ArrowUpDown size={12} className="opacity-40" />;
    return filters.sortDir === "asc" ? <ArrowUp size={12} /> : <ArrowDown size={12} />;
  };

  const inputClass =
    "px-3 py-2 rounded-xl border text-sm outline-none transition-all w-full";
  const inputStyle = {
    background: "var(--bg-primary)",
    borderColor: "var(--border)",
    color: "var(--text-primary)",
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-semibold text-xl" style={{ color: "var(--text-primary)" }}>
            Transactions
          </h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
            {filtered.length} of {state.transactions.length} records
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => exportToCSV(filtered)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-all"
            style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--border)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
            title="Export CSV"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Export</span>
          </button>

          {isAdmin && (
            <button
              onClick={() => { setEditTx(null); setShowModal(true); }}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-white text-sm font-medium transition-all"
              style={{ background: "var(--accent)" }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.9"; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
            >
              <Plus size={14} />
              <span className="hidden sm:inline">Add</span>
            </button>
          )}
        </div>
      </div>

      {/* Search + Filter bar */}
      <div
        className="rounded-2xl border p-4 space-y-3"
        style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
      >
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: "var(--text-muted)" }}
            />
            <input
              type="text"
              placeholder="Search transactions..."
              value={filters.search}
              onChange={(e) => set("search", e.target.value)}
              className="pl-9 pr-3 py-2 rounded-xl border text-sm outline-none w-full"
              style={inputStyle}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-all"
            style={{
              borderColor: showFilters ? "var(--accent)" : "var(--border)",
              color: showFilters ? "var(--accent)" : "var(--text-secondary)",
              background: showFilters
                ? "color-mix(in srgb, var(--accent) 8%, transparent)"
                : "transparent",
            }}
          >
            <SlidersHorizontal size={14} />
            <span className="hidden sm:inline">Filters</span>
            <ChevronDown
              size={12}
              className="transition-transform"
              style={{ transform: showFilters ? "rotate(180deg)" : "none" }}
            />
          </button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t" style={{ borderColor: "var(--border)" }}>
            <select
              value={filters.type}
              onChange={(e) => set("type", e.target.value)}
              className={inputClass}
              style={inputStyle}
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <select
              value={filters.category}
              onChange={(e) => set("category", e.target.value)}
              className={inputClass}
              style={inputStyle}
            >
              <option value="all">All Categories</option>
              {Object.keys(CATEGORIES).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <select
              value={filters.dateRange}
              onChange={(e) => set("dateRange", e.target.value)}
              className={inputClass}
              style={inputStyle}
            >
              <option value="all">All Time</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="6m">Last 6 months</option>
            </select>

            <button
              onClick={() => dispatch({ type: "RESET_FILTERS" })}
              className="px-3 py-2 rounded-xl border text-sm font-medium transition-all"
              style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--border)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
            >
              Reset
            </button>
          </div>
        )}
      </div>

      {/* Table */}
      <div
        className="rounded-2xl border overflow-hidden"
        style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
      >
        {/* Table header */}
        <div
          className="hidden sm:grid grid-cols-12 gap-2 px-4 py-3 text-xs font-medium border-b"
          style={{ color: "var(--text-muted)", borderColor: "var(--border)" }}
        >
          <button className="col-span-3 flex items-center gap-1 text-left" onClick={() => toggleSort("date")}>
            Date <SortIcon field="date" />
          </button>
          <span className="col-span-4">Description</span>
          <span className="col-span-2">Category</span>
          <button className="col-span-2 flex items-center gap-1 justify-end" onClick={() => toggleSort("amount")}>
            Amount <SortIcon field="amount" />
          </button>
          {isAdmin && <span className="col-span-1 text-right">Actions</span>}
        </div>

        {/* Rows */}
        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <div className="text-3xl mb-3">🔍</div>
              <p className="font-medium" style={{ color: "var(--text-secondary)" }}>No transactions found</p>
              <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>Try adjusting your filters</p>
            </div>
          ) : (
            filtered.map((tx, i) => {
              const meta = getCategoryMeta(tx.category);
              const isIncome = tx.type === "income";
              return (
                <div
                  key={tx.id}
                  className="group px-4 py-3.5 transition-all duration-150 opacity-0 animate-fade-in"
                  style={{
                    animationDelay: `${Math.min(i * 30, 300)}ms`,
                    animationFillMode: "forwards",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "color-mix(in srgb, var(--border) 40%, transparent)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                >
                  {/* Mobile layout */}
                  <div className="flex sm:hidden items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                        style={{ background: `${meta.color}22` }}
                      >
                        {meta.icon}
                      </div>
                      <div>
                        <p className="text-sm font-medium leading-tight" style={{ color: "var(--text-primary)" }}>
                          {tx.description}
                        </p>
                        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                          {formatDate(tx.date, "dd MMM")} · {tx.category}
                        </p>
                      </div>
                    </div>
                    <p
                      className="text-sm font-mono font-semibold"
                      style={{ color: isIncome ? "var(--positive, #16a34a)" : "var(--negative, #dc2626)" }}
                    >
                      {isIncome ? "+" : "-"}{formatCurrency(tx.amount, true)}
                    </p>
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden sm:grid grid-cols-12 gap-2 items-center">
                    <div className="col-span-3 text-sm" style={{ color: "var(--text-muted)" }}>
                      {formatDate(tx.date, "dd MMM yyyy")}
                    </div>
                    <div className="col-span-4 flex items-center gap-2">
                      <span className="text-base">{meta.icon}</span>
                      <span className="text-sm truncate" style={{ color: "var(--text-primary)" }}>
                        {tx.description}
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span
                        className="text-xs px-2 py-1 rounded-full font-medium"
                        style={{
                          background: `${meta.color}22`,
                          color: meta.color,
                        }}
                      >
                        {tx.category}
                      </span>
                    </div>
                    <div
                      className="col-span-2 text-right font-mono text-sm font-semibold"
                      style={{ color: isIncome ? "#16a34a" : "#dc2626" }}
                    >
                      {isIncome ? "+" : "-"}{formatCurrency(tx.amount, true)}
                    </div>
                    {isAdmin && (
                      <div className="col-span-1 flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => { setEditTx(tx); setShowModal(true); }}
                          className="w-7 h-7 rounded-lg flex items-center justify-center transition-all"
                          style={{ color: "var(--text-muted)" }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = "var(--border)"; e.currentTarget.style.color = "var(--accent)"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-muted)"; }}
                        >
                          <Pencil size={12} />
                        </button>
                        <button
                          onClick={() => setDeleteId(tx.id)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center transition-all"
                          style={{ color: "var(--text-muted)" }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = "#fca5a533"; e.currentTarget.style.color = "#dc2626"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-muted)"; }}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Delete confirm dialog */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDeleteId(null)} />
          <div
            className="relative rounded-2xl border p-6 w-full max-w-sm shadow-2xl animate-fade-up"
            style={{ background: "var(--bg-card)", borderColor: "var(--border)", animationFillMode: "forwards" }}
          >
            <div className="text-3xl text-center mb-4">🗑️</div>
            <h3 className="font-display font-semibold text-center mb-2" style={{ color: "var(--text-primary)" }}>
              Delete Transaction?
            </h3>
            <p className="text-sm text-center mb-5" style={{ color: "var(--text-muted)" }}>
              This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 py-2.5 rounded-xl border text-sm font-medium"
                style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
              >
                Cancel
              </button>
              <button
                onClick={() => { dispatch({ type: "DELETE_TRANSACTION", payload: deleteId }); setDeleteId(null); }}
                className="flex-1 py-2.5 rounded-xl text-white text-sm font-medium"
                style={{ background: "#dc2626" }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit modal */}
      {showModal && (
        <TransactionModal
          tx={editTx}
          onClose={() => { setShowModal(false); setEditTx(null); }}
        />
      )}
    </div>
  );
}
