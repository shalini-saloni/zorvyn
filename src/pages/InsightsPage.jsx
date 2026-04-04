import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useApp } from '../context/AppContext';
import { getCategoryById, CATEGORIES } from '../data/mockData';
import { formatCurrency, getMonthYear, getMonthName, calculatePercentageChange } from '../utils/helpers';
import { TrendingUp, TrendingDown, Award, PiggyBank, AlertTriangle, BarChart3 } from 'lucide-react';
import '../components/Insights/Insights.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip__label">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} className="chart-tooltip__value" style={{ color: entry.color }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function InsightsPage() {
  const { transactions, totalIncome, totalExpenses } = useApp();

  // Group by month for monthly comparison
  const monthlyMap = {};
  transactions.forEach(tx => {
    const key = getMonthYear(tx.date);
    if (!monthlyMap[key]) monthlyMap[key] = { income: 0, expenses: 0 };
    if (tx.type === 'income') monthlyMap[key].income += tx.amount;
    else monthlyMap[key].expenses += tx.amount;
  });

  const sortedMonths = Object.keys(monthlyMap).sort();
  const monthlyData = sortedMonths.map(m => ({
    month: getMonthName(m),
    income: monthlyMap[m].income,
    expenses: monthlyMap[m].expenses,
    savings: monthlyMap[m].income - monthlyMap[m].expenses,
  }));

  // Top spending category
  const expensesByCategory = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount;
  });
  const sortedCategories = Object.entries(expensesByCategory).sort((a, b) => b[1] - a[1]);
  const topCategory = sortedCategories[0];
  const topCat = topCategory ? getCategoryById(topCategory[0]) : null;

  // Savings rate
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100) : 0;

  // Spending trend
  const curMonth = sortedMonths[sortedMonths.length - 1];
  const prevMonth = sortedMonths[sortedMonths.length - 2];
  const curExpenses = curMonth ? monthlyMap[curMonth].expenses : 0;
  const prevExpenses = prevMonth ? monthlyMap[prevMonth].expenses : 0;
  const spendingChange = calculatePercentageChange(curExpenses, prevExpenses);

  // Average daily spend
  const totalDays = transactions.length > 0 ?
    Math.max(1, Math.ceil((new Date(transactions.reduce((max, t) => t.date > max ? t.date : max, '2000-01-01')) -
    new Date(transactions.reduce((min, t) => t.date < min ? t.date : min, '9999-12-31'))) / (1000 * 60 * 60 * 24))) : 1;
  const avgDailySpend = totalExpenses / totalDays;



  return (
    <div className="page-insights">
      <div className="insights-header animate-fade-in-up">
        <h1 className="page-title page-title--accent">Insights</h1>
        <p className="page-subtitle">Understand your spending patterns and financial health</p>
      </div>

      {/* Insight cards row */}
      <div className="insights-cards">
        <div className="insight-card glass-card animate-fade-in-up stagger-1">
          <div className="insight-card__icon" style={{ background: `${topCat?.color}20`, color: topCat?.color }}>
            <Award size={22} />
          </div>
          <div className="insight-card__content">
            <span className="insight-card__label">Highest Spending</span>
            <span className="insight-card__value">{topCat?.label || 'N/A'}</span>
            <span className="insight-card__detail">
              {topCategory ? formatCurrency(topCategory[1]) : '$0'}
            </span>
          </div>
        </div>

        <div className="insight-card glass-card animate-fade-in-up stagger-2">
          <div className="insight-card__icon" style={{
            background: savingsRate >= 20 ? 'var(--income-bg)' : 'var(--expense-bg)',
            color: savingsRate >= 20 ? 'var(--income-color)' : 'var(--expense-color)' 
          }}>
            <PiggyBank size={22} />
          </div>
          <div className="insight-card__content">
            <span className="insight-card__label">Savings Rate</span>
            <span className="insight-card__value">{savingsRate.toFixed(1)}%</span>
            <span className="insight-card__detail">
              {savingsRate >= 20 ? 'Healthy savings' : 'Room to improve'}
            </span>
          </div>
        </div>

        <div className="insight-card glass-card animate-fade-in-up stagger-3">
          <div className="insight-card__icon" style={{
            background: spendingChange <= 0 ? 'var(--income-bg)' : 'var(--expense-bg)',
            color: spendingChange <= 0 ? 'var(--income-color)' : 'var(--expense-color)'
          }}>
            {spendingChange <= 0 ? <TrendingDown size={22} /> : <TrendingUp size={22} />}
          </div>
          <div className="insight-card__content">
            <span className="insight-card__label">Spending Trend</span>
            <span className="insight-card__value">
              {spendingChange >= 0 ? '+' : ''}{spendingChange.toFixed(1)}%
            </span>
            <span className="insight-card__detail">vs. previous month</span>
          </div>
        </div>

        <div className="insight-card glass-card animate-fade-in-up stagger-4">
          <div className="insight-card__icon" style={{ background: 'var(--accent-secondary-glow)', color: 'var(--accent-secondary)' }}>
            <BarChart3 size={22} />
          </div>
          <div className="insight-card__content">
            <span className="insight-card__label">Daily Average</span>
            <span className="insight-card__value">{formatCurrency(avgDailySpend)}</span>
            <span className="insight-card__detail">expense per day</span>
          </div>
        </div>
      </div>

      {/* Monthly comparison chart */}
      <div className="insights-chart glass-card animate-fade-in-up stagger-3">
        <div className="chart-container__header">
          <h3 className="chart-container__title">Monthly Comparison</h3>
          <span className="chart-container__subtitle">Income vs Expenses</span>
        </div>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}
              iconType="circle"
              iconSize={8}
            />
            <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} barSize={24} name="Income" />
            <Bar dataKey="expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={24} name="Expenses" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Category breakdown */}
      <div className="insights-categories glass-card animate-fade-in-up stagger-4">
        <div className="chart-container__header">
          <h3 className="chart-container__title">Category Breakdown</h3>
          <span className="chart-container__subtitle">All expense categories ranked</span>
        </div>
        <div className="category-list">
          {sortedCategories.map(([catId, amount], i) => {
            const cat = getCategoryById(catId);
            const percentage = (amount / totalExpenses * 100).toFixed(1);
            return (
              <div key={catId} className="category-item">
                <div className="category-item__rank">{i + 1}</div>
                <div className="category-item__dot" style={{ background: cat?.color }} />
                <div className="category-item__info">
                  <span className="category-item__name">{cat?.label || catId}</span>
                  <div className="category-item__bar-wrapper">
                    <div
                      className="category-item__bar"
                      style={{ width: `${percentage}%`, background: cat?.color }}
                    />
                  </div>
                </div>
                <div className="category-item__values">
                  <span className="category-item__amount">{formatCurrency(amount)}</span>
                  <span className="category-item__percent">{percentage}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Smart tips */}
      <div className="insights-tips glass-card animate-fade-in-up stagger-5">
        <div className="chart-container__header">
          <h3 className="chart-container__title">Smart Tips</h3>
        </div>
        <div className="tips-list">
          {topCategory && (
            <div className="tip-item">
              <AlertTriangle size={16} className="tip-item__icon" />
              <p>Your highest expense category is <strong>{topCat?.label}</strong> at {formatCurrency(topCategory[1])}. 
              Consider setting a monthly budget for this category.</p>
            </div>
          )}
          {savingsRate < 20 && (
            <div className="tip-item">
              <AlertTriangle size={16} className="tip-item__icon" />
              <p>Your savings rate is {savingsRate.toFixed(1)}%. Financial experts recommend saving at least 20% of your income.</p>
            </div>
          )}
          {spendingChange > 10 && (
            <div className="tip-item">
              <AlertTriangle size={16} className="tip-item__icon" />
              <p>Your spending increased by {spendingChange.toFixed(1)}% this month. Review your recent transactions for potential savings.</p>
            </div>
          )}
          {savingsRate >= 20 && (
            <div className="tip-item tip-item--positive">
              <TrendingUp size={16} className="tip-item__icon" />
              <p>Great job! You're saving {savingsRate.toFixed(1)}% of your income. Keep up the healthy financial habits!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
