import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { getMonthYear, getMonthName, formatCurrency } from '../../utils/helpers';
import './Dashboard.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip__label">{label}</p>
        <p className="chart-tooltip__value" style={{ color: 'var(--accent-secondary)' }}>
          Balance: {formatCurrency(payload[0]?.value)}
        </p>
        <p className="chart-tooltip__value" style={{ color: 'var(--income-color)' }}>
          Income: {formatCurrency(payload[0]?.payload?.income)}
        </p>
        <p className="chart-tooltip__value" style={{ color: 'var(--expense-color)' }}>
          Expenses: {formatCurrency(payload[0]?.payload?.expenses)}
        </p>
      </div>
    );
  }
  return null;
};

export default function BalanceTrendChart() {
  const { transactions } = useApp();

  const chartData = useMemo(() => {
    const monthlyData = {};
    const months = [...new Set(transactions.map(t => getMonthYear(t.date)))].sort();

    months.forEach(month => {
      const monthTx = transactions.filter(t => getMonthYear(t.date) === month);
      const income = monthTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const expenses = monthTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      monthlyData[month] = { income, expenses, net: income - expenses };
    });

    const result = [];
    months.reduce((acc, month) => {
      const newBalance = acc + monthlyData[month].net;
      result.push({
        month: getMonthName(month),
        balance: newBalance,
        income: monthlyData[month].income,
        expenses: monthlyData[month].expenses,
      });
      return newBalance;
    }, 0);
    return result;
  }, [transactions]);

  return (
    <div className="chart-container glass-card animate-fade-in-up stagger-2">
      <div className="chart-container__header">
        <h3 className="chart-container__title">Balance Trend</h3>
        <span className="chart-container__subtitle">6-month overview</span>
      </div>
      <div className="chart-container__body">
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis
              dataKey="month"
              stroke="var(--text-muted)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="var(--text-muted)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#6366f1"
              strokeWidth={2.5}
              fill="url(#balanceGradient)"
              dot={{ fill: '#6366f1', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#6366f1', strokeWidth: 2, fill: 'var(--bg-primary)' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
