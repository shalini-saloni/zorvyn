import { useApp } from '../../context/AppContext';
import { getCategoryById } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { Pencil, Trash2, Check, X, Inbox } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES } from '../../data/mockData';
import './Transactions.css';

export default function TransactionsTable() {
  const { filteredTransactions, isAdmin, editTransaction, deleteTransaction } = useApp();
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const startEdit = (tx) => {
    setEditingId(tx.id);
    setEditData({ ...tx });
  };

  const saveEdit = () => {
    editTransaction(editData);
    setEditingId(null);
    setEditData({});
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  const confirmDelete = (id) => {
    deleteTransaction(id);
    setDeleteConfirm(null);
  };

  if (filteredTransactions.length === 0) {
    return (
      <div className="tx-table-empty glass-card animate-fade-in-up stagger-2">
        <div className="tx-table-empty__icon">
          <Inbox size={48} />
        </div>
        <h3>No Transactions Found</h3>
        <p>Try adjusting your filters or add a new transaction.</p>
      </div>
    );
  }

  return (
    <div className="tx-table-wrapper glass-card animate-fade-in-up stagger-2">
      <div className="tx-table-scroll">
        <table className="tx-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th className="tx-table__amount-col">Amount</th>
              {isAdmin && <th className="tx-table__actions-col">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map(tx => {
              const cat = getCategoryById(tx.category);
              const isEditing = editingId === tx.id;

              if (isEditing) {
                return (
                  <tr key={tx.id} className="tx-table__row tx-table__row--editing">
                    <td>
                      <input
                        type="date"
                        className="tx-table__edit-input"
                        value={editData.date}
                        onChange={e => setEditData({ ...editData, date: e.target.value })}
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        className="tx-table__edit-input"
                        value={editData.description}
                        onChange={e => setEditData({ ...editData, description: e.target.value })}
                      />
                    </td>
                    <td>
                      <select
                        className="tx-table__edit-input"
                        value={editData.category}
                        onChange={e => setEditData({ ...editData, category: e.target.value })}
                      >
                        {CATEGORIES.map(c => (
                          <option key={c.id} value={c.id}>{c.label}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <select
                        className="tx-table__edit-input"
                        value={editData.type}
                        onChange={e => setEditData({ ...editData, type: e.target.value })}
                      >
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                      </select>
                    </td>
                    <td>
                      <input
                        type="number"
                        className="tx-table__edit-input"
                        value={editData.amount}
                        onChange={e => setEditData({ ...editData, amount: parseFloat(e.target.value) || 0 })}
                      />
                    </td>
                    <td>
                      <div className="tx-table__edit-actions">
                        <button className="tx-table__action-btn save" onClick={saveEdit} title="Save">
                          <Check size={15} />
                        </button>
                        <button className="tx-table__action-btn cancel" onClick={cancelEdit} title="Cancel">
                          <X size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              }

              return (
                <tr key={tx.id} className="tx-table__row">
                  <td className="tx-table__date">{formatDate(tx.date)}</td>
                  <td className="tx-table__desc">{tx.description}</td>
                  <td>
                    <span
                      className="tx-table__category"
                      style={{ background: `${cat?.color}15`, color: cat?.color }}
                    >
                      {cat?.label || tx.category}
                    </span>
                  </td>
                  <td>
                    <span className={`badge badge-${tx.type}`}>
                      {tx.type}
                    </span>
                  </td>
                  <td className={`tx-table__amount ${tx.type}`}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </td>
                  {isAdmin && (
                    <td>
                      {deleteConfirm === tx.id ? (
                        <div className="tx-table__delete-confirm">
                          <button className="tx-table__action-btn delete" onClick={() => confirmDelete(tx.id)}>Yes</button>
                          <button className="tx-table__action-btn cancel" onClick={() => setDeleteConfirm(null)}>No</button>
                        </div>
                      ) : (
                        <div className="tx-table__actions">
                          <button className="tx-table__action-btn edit" onClick={() => startEdit(tx)} title="Edit">
                            <Pencil size={14} />
                          </button>
                          <button className="tx-table__action-btn delete" onClick={() => setDeleteConfirm(tx.id)} title="Delete">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
