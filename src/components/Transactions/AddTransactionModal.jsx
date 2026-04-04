import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';
import { X } from 'lucide-react';
import './Transactions.css';

export default function AddTransactionModal({ isOpen, onClose }) {
  const { addTransaction } = useApp();
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    amount: '',
    category: 'food',
    type: 'expense',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.date) errs.date = 'Date is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.amount || parseFloat(form.amount) <= 0) errs.amount = 'Enter a valid amount';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    addTransaction({
      ...form,
      amount: parseFloat(form.amount),
    });
    onClose();
    setForm({
      date: new Date().toISOString().split('T')[0],
      description: '',
      amount: '',
      category: 'food',
      type: 'expense',
    });
    setErrors({});
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay animate-fade-in" onClick={onClose}>
      <div className="modal glass-card animate-fade-in-up" onClick={e => e.stopPropagation()}>
        <div className="modal__header">
          <h3>Add Transaction</h3>
          <button className="modal__close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form className="modal__form" onSubmit={handleSubmit}>
          <div className="modal__type-toggle">
            <button
              type="button"
              className={`modal__type-btn ${form.type === 'expense' ? 'active expense' : ''}`}
              onClick={() => setForm({ ...form, type: 'expense' })}
            >
              Expense
            </button>
            <button
              type="button"
              className={`modal__type-btn ${form.type === 'income' ? 'active income' : ''}`}
              onClick={() => setForm({ ...form, type: 'income' })}
            >
              Income
            </button>
          </div>

          <div className="modal__field">
            <label>Description</label>
            <input
              type="text"
              placeholder="e.g., Grocery shopping"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              className={errors.description ? 'error' : ''}
            />
            {errors.description && <span className="modal__error">{errors.description}</span>}
          </div>

          <div className="modal__row">
            <div className="modal__field">
              <label>Amount ($)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={form.amount}
                onChange={e => setForm({ ...form, amount: e.target.value })}
                className={errors.amount ? 'error' : ''}
              />
              {errors.amount && <span className="modal__error">{errors.amount}</span>}
            </div>
            <div className="modal__field">
              <label>Date</label>
              <input
                type="date"
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                className={errors.date ? 'error' : ''}
              />
              {errors.date && <span className="modal__error">{errors.date}</span>}
            </div>
          </div>

          <div className="modal__field">
            <label>Category</label>
            <select
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
            >
              {CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.label}</option>
              ))}
            </select>
          </div>

          <button type="submit" className="modal__submit">
            Add Transaction
          </button>
        </form>
      </div>
    </div>
  );
}
