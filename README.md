# Financia — Personal Finance Dashboard

A clean, interactive finance dashboard built with React + Tailwind CSS for tracking personal financial activity.

**Live Demo:** Deploy by dragging the `dist/` folder to [Netlify Drop](https://app.netlify.com/drop)

---

## Tech Stack

- **React 18** with Vite
- **Tailwind CSS v3** for styling
- **Recharts** for data visualizations
- **date-fns** for date formatting
- **lucide-react** for icons
- **Context API + useReducer** for state management
- **localStorage** for data persistence

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 8+

### Installation

```bash
git clone <repo-url>
cd finance-dashboard
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
# Output in dist/
```

---

## Features

### Dashboard Overview
- **4 Summary Cards** — Total Balance, Income, Expenses, Savings Rate with animated number counters
- **Balance Trend** — Area chart showing monthly income vs expenses over 6 months
- **Spending Breakdown** — Donut chart with category legend and proportional bars
- **Monthly Overview** — Grouped bar chart for side-by-side month comparison
- **Recent Transactions** — Quick view of latest 6 entries with link to full list

### Transactions
- Full transaction list with **date, description, category, type, and amount**
- **Live search** across description, category, and amount
- **Filter panel** — by type (income/expense), category, and date range
- **Sortable columns** — click Date or Amount headers to toggle asc/desc
- **CSV Export** — downloads currently filtered transactions
- **Admin actions** — edit (pencil) and delete (trash) appear on row hover

### Insights
- **Top Spending Category** with total amount
- **Month-over-Month** spending change percentage
- **Average Monthly Spend** across all recorded months
- **Savings Rate** with visual indicator vs 20% target
- **Monthly Comparison Table** — last 3 months with income, expenses, savings %
- **Category Breakdown** — all-time ranked list with animated progress bars
- **Smart Observations** — auto-generated tips based on your actual data patterns

### Role-Based UI
Switch roles via the sidebar dropdown:

| Feature | Viewer | Admin |
|---|---|---|
| View all data | ✅ | ✅ |
| Add transaction | ❌ | ✅ |
| Edit transaction | ❌ | ✅ |
| Delete transaction | ❌ | ✅ |
| Export CSV | ✅ | ✅ |

### Dark Mode
Toggle in the sidebar. Preference persists across sessions via localStorage.

### Data Persistence
All transactions, role selection, dark mode preference, and filter state are saved to `localStorage` and restored on page reload.

---

## Project Structure

```
src/
├── components/
│   ├── Charts.jsx          # BalanceTrendChart, SpendingPieChart, MonthlyBarChart
│   ├── Dashboard.jsx       # Overview page
│   ├── Insights.jsx        # Insights & analytics page
│   ├── Sidebar.jsx         # Navigation, role switcher, dark mode
│   ├── SummaryCards.jsx    # 4 animated KPI cards
│   ├── TransactionModal.jsx # Add/Edit form with validation
│   └── Transactions.jsx    # Full transaction table with filters
├── context/
│   └── AppContext.jsx      # Global state (useReducer), selectors, localStorage sync
├── data/
│   └── transactions.js     # 60+ mock transactions across 6 months, category metadata
└── utils/
    └── helpers.js          # formatCurrency, formatDate, getMonthlyData, exportToCSV
```

---

## State Management Approach

All app state lives in a single `useReducer` store in `AppContext`:

```
{
  transactions: Transaction[],  // all data
  role: "viewer" | "admin",     // RBAC
  filters: { search, type, category, dateRange, sortBy, sortDir },
  darkMode: boolean
}
```

**Actions:** `SET_ROLE`, `TOGGLE_DARK`, `SET_FILTER`, `RESET_FILTERS`, `ADD_TRANSACTION`, `EDIT_TRANSACTION`, `DELETE_TRANSACTION`

Derived data (filtered list, summary totals, chart data) is computed via **selector hooks** (`useFilteredTransactions`, `useSummary`) — keeping the store minimal and logic testable.

State is synced to `localStorage` on every dispatch via a `useEffect`.

---

## Design Decisions

- **Warm neutral palette** (cream/parchment tones with gold accent) for a premium, trustworthy financial feel — avoids the generic blue/purple dashboard look
- **Playfair Display** for headings (authoritative), **DM Sans** for body (readable)
- **CSS custom properties** for theming — dark/light mode swap is instant with zero JS overhead
- **Animation delays** on mount for a staggered reveal effect without a library
- **INR (₹) currency** with Indian number formatting (`en-IN` locale)
- **Responsive layout** — full sidebar on desktop, slide-out drawer on mobile

---

## Assumptions

- Data is mock/static; no backend or API calls
- Authentication is simulated via dropdown role switch
- All monetary values are in Indian Rupees (₹)
- "Savings Rate" = (Income − Expenses) / Income × 100

