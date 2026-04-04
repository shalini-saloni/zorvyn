# Zorvyn — Finance Dashboard

A premium, interactive finance dashboard for tracking and understanding personal financial activity. Built with React, Recharts, and vanilla CSS — designed with a dark-mode-first glassmorphism aesthetic.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app will be available at `http://localhost:5173`

##  Features

### 1. Dashboard Overview
- **Summary Cards** — Total Balance, Total Income, and Total Expenses with month-over-month percentage change indicators
- **Balance Trend Chart** — Area chart showing 6-month running balance with gradient fill and interactive tooltips
- **Spending Breakdown** — Donut chart breaking down expenses by category with a detailed legend
- **Recent Transactions** — Quick-access mini list of the 5 most recent transactions

### 2. Transactions Section
- Full transaction table with Date, Description, Category, Type (income/expense badges), and Amount
- **Search** — Filter transactions by description or category in real-time
- **Type Filter** — Toggle between All, Income, and Expense views
- **Advanced Filters** — Category chips, date range selector, and multi-field sorting (date, amount, name)
- **Inline Editing** — Edit transaction details directly in the table row (Admin only)
- **Delete with Confirmation** — Two-step delete to prevent accidental removal (Admin only)
- **Add Transaction Modal** — Form with validation, type toggle, and category selection (Admin only)
- **Export** — Download filtered transactions as CSV or JSON

### 3. Role-Based UI (RBAC)
Simulated frontend roles with immediate UI changes:

| Feature | Admin | Viewer |
|---|---|---|
| View dashboard & charts | yes | yes |
| View transactions | yes | yes |
| Add transaction | yes | no (button hidden) |
| Edit/delete transaction | yes | no (actions hidden) |
| Export data | yes | yes |

Switch roles using the dropdown in the top-right header. The current role is displayed as a badge.

### 4. Insights Section
- **Highest Spending Category** — Card highlighting the category with the largest total spend
- **Savings Rate** — Percentage of income saved, with health status indicator
- **Spending Trend** — Month-over-month spending change with directional indicator
- **Daily Average** — Average daily expense across the tracked period
- **Monthly Comparison** — Bar chart comparing income vs. expenses by month
- **Category Breakdown** — All expense categories ranked with visual progress bars
- **Smart Tips** — Context-aware financial advice generated from the data

### 5. State Management
- **React Context + useReducer** — Centralized, predictable state management
- Actions: `ADD_TRANSACTION`, `EDIT_TRANSACTION`, `DELETE_TRANSACTION`, `SET_ROLE`, `SET_FILTERS`, `RESET_FILTERS`
- **localStorage Persistence** — Transactions and role survive page refreshes
- Computed values (totals, filtered lists) are derived directly in the context provider

### 6. Optional Enhancements (Included)
- **Dark/Light Mode** — Toggle with CSS custom properties and localStorage persistence
- **Data Persistence** — All transactions and role saved to localStorage
- **Animations** — Fade-in-up entrance animations with stagger delays, hover micro-interactions
- **Export** — Download transactions as CSV or JSON files
- **Empty States** — Graceful handling when no data matches filters
- **Responsive Design** — Sidebar collapses on tablet, becomes bottom nav on mobile

---

## Architecture

```
src/
├── components/
│   ├── Layout/            # Sidebar, Header, Layout wrapper
│   ├── Dashboard/         # SummaryCards, BalanceTrendChart, SpendingBreakdown, RecentTransactions
│   ├── Transactions/      # TransactionFilters, TransactionsTable, AddTransactionModal
│   └── Insights/          # (styles — logic in InsightsPage)
├── context/
│   ├── AppContext.jsx     # Main state: transactions, filters, role, computed values
│   └── ThemeContext.jsx   # Dark/light mode toggle
├── data/
│   └── mockData.js        # 68 realistic transactions, 12 categories with colors
├── pages/
│   ├── DashboardPage.jsx  # Dashboard assembly
│   ├── TransactionsPage.jsx # Transactions assembly with export & add
│   └── InsightsPage.jsx   # Full insights with charts, cards, tips
├── utils/
│   └── helpers.js         # Formatting, grouping, export utilities
├── App.jsx                # Router setup with Layout wrapper
├── main.jsx               # Entry point
└── index.css              # Design system: tokens, themes, animations, utilities
```

### Key Design Decisions

1. **Vanilla CSS over Tailwind** — Full control over the design system with CSS custom properties for theming
2. **useReducer over Redux** — App complexity doesn't warrant an external library; Context + useReducer provides clean, predictable state transitions
3. **Module-level tooltip components** — Extracted CustomTooltip components to module scope to avoid React's render-time component creation warnings
4. **useMemo for chart data** — Heavy computations (running balance, category aggregation) are memoized to prevent unnecessary recalculations
5. **BEM-inspired CSS naming** — `component__element--modifier` pattern for maintainable, collision-free styles

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite |
| Charts | Recharts |
| Routing | React Router v7 |
| Icons | Lucide React |
| Styling | Vanilla CSS (custom properties) |
| State | React Context + useReducer |
| Persistence | localStorage |

---

## Design System

The app uses a comprehensive CSS custom property system:

- **Colors**: Navy/charcoal backgrounds with teal/emerald accents
- **Typography**: Inter font family (Google Fonts)
- **Cards**: Glassmorphism with `backdrop-filter: blur(20px)` and subtle borders
- **Animations**: `fadeInUp`, `fadeIn`, `slideInLeft`, `scaleIn` with stagger classes
- **Responsive**: 3 breakpoints — 768px (mobile), 1024px (tablet), 1280px (desktop)
- **Themes**: Dark (default) and Light mode via `[data-theme]` attribute

---

## Mock Data

- **68 transactions** spanning November 2025 – April 2026
- **12 categories**: Salary, Freelance, Investments, Housing, Food & Dining, Transportation, Shopping, Entertainment, Healthcare, Utilities, Education, Savings
- Realistic descriptions, amounts, and date distributions
- Mix of income sources and expense categories



