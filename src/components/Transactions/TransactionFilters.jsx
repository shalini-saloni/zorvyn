import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';
import { useState } from 'react';
import './Transactions.css';

export default function TransactionFilters() {
  const { filters, setFilters, resetFilters } = useApp();
  const [showAdvanced, setShowAdvanced] = useState(false);

  const activeCount =
    (filters.search ? 1 : 0) +
    filters.categories.length +
    (filters.type !== 'all' ? 1 : 0) +
    (filters.dateRange.start ? 1 : 0) +
    (filters.dateRange.end ? 1 : 0);

  const toggleCategory = (catId) => {
    const current = filters.categories;
    const updated = current.includes(catId)
      ? current.filter(c => c !== catId)
      : [...current, catId];
    setFilters({ categories: updated });
  };

  return (
    <div className="tx-filters glass-card animate-fade-in-up">
      <div className="tx-filters__top">
        <div className="tx-filters__search">
          <Search size={18} className="tx-filters__search-icon" />
          <input
            id="transaction-search"
            type="text"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={e => setFilters({ search: e.target.value })}
            className="tx-filters__search-input"
          />
          {filters.search && (
            <button
              className="tx-filters__clear-search"
              onClick={() => setFilters({ search: '' })}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="tx-filters__type-toggle">
          {['all', 'income', 'expense'].map(type => (
            <button
              key={type}
              className={`tx-filters__type-btn ${filters.type === type ? 'active' : ''}`}
              onClick={() => setFilters({ type })}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        <button
          className={`tx-filters__advanced-btn ${showAdvanced ? 'active' : ''}`}
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          <SlidersHorizontal size={16} />
          Filters
          {activeCount > 0 && <span className="tx-filters__badge">{activeCount}</span>}
          <ChevronDown size={14} className={`tx-filters__chevron ${showAdvanced ? 'rotated' : ''}`} />
        </button>

        {activeCount > 0 && (
          <button className="tx-filters__reset" onClick={resetFilters}>
            Reset
          </button>
        )}
      </div>

      {showAdvanced && (
        <div className="tx-filters__advanced animate-fade-in">
          <div className="tx-filters__group">
            <label className="tx-filters__label">Categories</label>
            <div className="tx-filters__categories">
              {CATEGORIES.filter(c => !['salary', 'freelance', 'investments'].includes(c.id)).map(cat => (
                <button
                  key={cat.id}
                  className={`tx-filters__category-chip ${filters.categories.includes(cat.id) ? 'active' : ''}`}
                  onClick={() => toggleCategory(cat.id)}
                  style={filters.categories.includes(cat.id) ? { background: `${cat.color}20`, color: cat.color, borderColor: `${cat.color}40` } : {}}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="tx-filters__row">
            <div className="tx-filters__group">
              <label className="tx-filters__label">From</label>
              <input
                type="date"
                className="tx-filters__date-input"
                value={filters.dateRange.start}
                onChange={e => setFilters({ dateRange: { ...filters.dateRange, start: e.target.value } })}
              />
            </div>
            <div className="tx-filters__group">
              <label className="tx-filters__label">To</label>
              <input
                type="date"
                className="tx-filters__date-input"
                value={filters.dateRange.end}
                onChange={e => setFilters({ dateRange: { ...filters.dateRange, end: e.target.value } })}
              />
            </div>
            <div className="tx-filters__group">
              <label className="tx-filters__label">Sort By</label>
              <select
                className="tx-filters__select"
                value={`${filters.sort.field}-${filters.sort.order}`}
                onChange={e => {
                  const [field, order] = e.target.value.split('-');
                  setFilters({ sort: { field, order } });
                }}
              >
                <option value="date-desc">Date (Newest)</option>
                <option value="date-asc">Date (Oldest)</option>
                <option value="amount-desc">Amount (High)</option>
                <option value="amount-asc">Amount (Low)</option>
                <option value="description-asc">Name (A-Z)</option>
                <option value="description-desc">Name (Z-A)</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
