import { useApp } from '../../context/AppContext';
import { getCategoryById } from '../../data/mockData';
import { formatCurrency, formatDateShort } from '../../utils/helpers';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

export default function RecentTransactions() {
  const { transactions } = useApp();

  const sorted = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  const recent = sorted.slice(0, 5);

  if (recent.length === 0) {
    return (
      <div className="recent-tx glass-card animate-fade-in-up stagger-4">
        <div className="chart-container__header">
          <h3 className="chart-container__title">Recent Transactions</h3>
        </div>
        <div className="empty-state-mini">
          <p>No transactions yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="recent-tx glass-card animate-fade-in-up stagger-4">
      <div className="chart-container__header">
        <h3 className="chart-container__title">Recent Transactions</h3>
        <Link to="/transactions" className="recent-tx__view-all">
          View All <ArrowRight size={14} />
        </Link>
      </div>
      <div className="recent-tx__list">
        {recent.map((tx) => {
          const cat = getCategoryById(tx.category);
          return (
            <div key={tx.id} className="recent-tx__item">
              <div
                className="recent-tx__icon"
                style={{ background: `${cat?.color}20`, color: cat?.color }}
              >
                {cat?.label?.charAt(0) || '?'}
              </div>
              <div className="recent-tx__details">
                <span className="recent-tx__desc">{tx.description}</span>
                <span className="recent-tx__meta">
                  {cat?.label} · {formatDateShort(tx.date)}
                </span>
              </div>
              <span className={`recent-tx__amount ${tx.type === 'income' ? 'income' : 'expense'}`}>
                {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
