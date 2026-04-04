import { useState } from 'react';
import { useApp } from '../context/AppContext';
import TransactionFilters from '../components/Transactions/TransactionFilters';
import TransactionsTable from '../components/Transactions/TransactionsTable';
import AddTransactionModal from '../components/Transactions/AddTransactionModal';
import '../components/Transactions/Transactions.css';
import { Plus, Download } from 'lucide-react';
import { exportToCSV, exportToJSON } from '../utils/helpers';

export default function TransactionsPage() {
  const { isAdmin, filteredTransactions } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [showExport, setShowExport] = useState(false);

  return (
    <div className="page-transactions">
      <div className="tx-page-header animate-fade-in-up">
        <div className="tx-page-header__left">
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">{filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''} found</p>
        </div>
        <div className="tx-page-header__right">
          <div style={{ position: 'relative' }}>
            <button
              className="tx-page-btn tx-page-btn--secondary"
              onClick={() => setShowExport(!showExport)}
            >
              <Download size={16} /> Export
            </button>
            {showExport && (
              <div className="export-dropdown glass-card animate-fade-in" style={{
                position: 'absolute', top: '110%', right: 0, zIndex: 10,
                padding: '8px', minWidth: '140px', display: 'flex', flexDirection: 'column', gap: '4px'
              }}>
                <button
                  className="export-dropdown__item"
                  onClick={() => { exportToCSV(filteredTransactions); setShowExport(false); }}
                  style={{
                    padding: '8px 14px', borderRadius: '8px', fontSize: '0.85rem',
                    textAlign: 'left', color: 'var(--text-secondary)', transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={e => e.target.style.background = 'var(--bg-card-hover)'}
                  onMouseLeave={e => e.target.style.background = 'transparent'}
                >
                  Export CSV
                </button>
                <button
                  className="export-dropdown__item"
                  onClick={() => { exportToJSON(filteredTransactions); setShowExport(false); }}
                  style={{
                    padding: '8px 14px', borderRadius: '8px', fontSize: '0.85rem',
                    textAlign: 'left', color: 'var(--text-secondary)', transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={e => e.target.style.background = 'var(--bg-card-hover)'}
                  onMouseLeave={e => e.target.style.background = 'transparent'}
                >
                  Export JSON
                </button>
              </div>
            )}
          </div>
          {isAdmin && (
            <button
              className="tx-page-btn tx-page-btn--primary"
              onClick={() => setShowModal(true)}
            >
              <Plus size={16} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      <TransactionFilters />
      <TransactionsTable />

      <AddTransactionModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}
