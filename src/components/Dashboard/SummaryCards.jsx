import { TrendingUp, TrendingDown, Wallet, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCurrency, calculatePercentageChange, getMonthYear } from '../../utils/helpers';
import './Dashboard.css';

export default function SummaryCards() {
  const { transactions, totalBalance, totalIncome, totalExpenses } = useApp();

  // Calculate previous month totals for comparison
  const months = [...new Set(transactions.map(t => getMonthYear(t.date)))].sort();
  const currentMonth = months[months.length - 1];
  const prevMonth = months[months.length - 2];

  const currentMonthTx = transactions.filter(t => getMonthYear(t.date) === currentMonth);
  const prevMonthTx = prevMonth ? transactions.filter(t => getMonthYear(t.date) === prevMonth) : [];

  const curIncome = currentMonthTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const prevIncome = prevMonthTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const curExpense = currentMonthTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const prevExpense = prevMonthTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  const incomeChange = calculatePercentageChange(curIncome, prevIncome);
  const expenseChange = calculatePercentageChange(curExpense, prevExpense);

  const cards = [
    {
      title: 'Total Balance',
      value: totalBalance,
      icon: Wallet,
      gradient: 'var(--gradient-balance)',
      iconColor: 'var(--accent-secondary)',
      change: null,
    },
    {
      title: 'Total Income',
      value: totalIncome,
      icon: ArrowUpCircle,
      gradient: 'var(--gradient-income)',
      iconColor: 'var(--income-color)',
      change: incomeChange,
      changeLabel: 'vs last month',
    },
    {
      title: 'Total Expenses',
      value: totalExpenses,
      icon: ArrowDownCircle,
      gradient: 'var(--gradient-expense)',
      iconColor: 'var(--expense-color)',
      change: expenseChange,
      changeLabel: 'vs last month',
      invertChange: true,
    },
  ];

  return (
    <div className="summary-cards">
      {cards.map((card, i) => (
        <div
          key={card.title}
          className={`summary-card glass-card animate-fade-in-up stagger-${i + 1}`}
          style={{ background: card.gradient }}
        >
          <div className="summary-card__header">
            <span className="summary-card__title">{card.title}</span>
            <div
              className="summary-card__icon"
              style={{ color: card.iconColor, background: `${card.iconColor}15` }}
            >
              <card.icon size={20} />
            </div>
          </div>
          <div className="summary-card__value">{formatCurrency(card.value)}</div>
          {card.change !== null && (
            <div className={`summary-card__change ${
              (card.invertChange ? card.change <= 0 : card.change >= 0) ? 'positive' : 'negative'
            }`}>
              {card.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              <span>{Math.abs(card.change).toFixed(1)}% {card.changeLabel}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
