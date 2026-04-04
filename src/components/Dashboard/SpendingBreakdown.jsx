import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useApp } from '../../context/AppContext';
import { getCategoryById } from '../../data/mockData';
import { formatCurrency } from '../../utils/helpers';
import './Dashboard.css';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    const data = payload[0].payload;
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip__label">{data.name}</p>
        <p className="chart-tooltip__value">{formatCurrency(data.value)}</p>
        <p className="chart-tooltip__percent">{data.percentage}% of total</p>
      </div>
    );
  }
  return null;
};

export default function SpendingBreakdown() {
  const { transactions } = useApp();

  const expensesByCategory = {};
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount;
    });

  const totalExpenses = Object.values(expensesByCategory).reduce((s, v) => s + v, 0);

  const chartData = Object.entries(expensesByCategory)
    .map(([category, amount]) => {
      const cat = getCategoryById(category);
      return {
        name: cat?.label || category,
        value: amount,
        color: cat?.color || '#666',
        percentage: ((amount / totalExpenses) * 100).toFixed(1),
      };
    })
    .sort((a, b) => b.value - a.value);

  return (
    <div className="chart-container glass-card animate-fade-in-up stagger-3">
      <div className="chart-container__header">
        <h3 className="chart-container__title">Spending Breakdown</h3>
        <span className="chart-container__subtitle">By category</span>
      </div>
      <div className="spending-breakdown">
        <div className="spending-breakdown__chart">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
                animationBegin={0}
                animationDuration={800}
              >
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="spending-breakdown__center">
            <span className="spending-breakdown__center-label">Total</span>
            <span className="spending-breakdown__center-value">{formatCurrency(totalExpenses)}</span>
          </div>
        </div>
        <div className="spending-breakdown__legend">
          {chartData.slice(0, 6).map((item) => (
            <div key={item.name} className="spending-breakdown__legend-item">
              <div className="spending-breakdown__legend-dot" style={{ background: item.color }} />
              <span className="spending-breakdown__legend-name">{item.name}</span>
              <span className="spending-breakdown__legend-value">{item.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
