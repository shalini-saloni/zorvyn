import { createContext, useContext, useReducer, useEffect } from 'react';
import { DEFAULT_TRANSACTIONS } from '../data/mockData';
import { generateId } from '../utils/helpers';

const AppContext = createContext();

const STORAGE_KEY = 'zorvyn-app-state';

const initialState = {
  transactions: DEFAULT_TRANSACTIONS,
  role: 'admin',
  filters: {
    search: '',
    categories: [],
    type: 'all',
    dateRange: { start: '', end: '' },
    sort: { field: 'date', order: 'desc' },
  },
};

function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        ...initialState,
        transactions: parsed.transactions || initialState.transactions,
        role: parsed.role || initialState.role,
      };
    }
  } catch (e) {
    console.warn('Failed to load state from localStorage:', e);
  }
  return initialState;
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION': {
      const newTx = { ...action.payload, id: generateId() };
      return { ...state, transactions: [newTx, ...state.transactions] };
    }
    case 'EDIT_TRANSACTION': {
      return {
        ...state,
        transactions: state.transactions.map(tx =>
          tx.id === action.payload.id ? { ...tx, ...action.payload } : tx
        ),
      };
    }
    case 'DELETE_TRANSACTION': {
      return {
        ...state,
        transactions: state.transactions.filter(tx => tx.id !== action.payload),
      };
    }
    case 'SET_ROLE': {
      return { ...state, role: action.payload };
    }
    case 'SET_FILTERS': {
      return { ...state, filters: { ...state.filters, ...action.payload } };
    }
    case 'RESET_FILTERS': {
      return { ...state, filters: initialState.filters };
    }
    case 'RESET_DATA': {
      return { ...initialState };
    }
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, null, loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      transactions: state.transactions,
      role: state.role,
    }));
  }, [state.transactions, state.role]);

  const addTransaction = (tx) => dispatch({ type: 'ADD_TRANSACTION', payload: tx });
  const editTransaction = (tx) => dispatch({ type: 'EDIT_TRANSACTION', payload: tx });
  const deleteTransaction = (id) => dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  const setRole = (role) => dispatch({ type: 'SET_ROLE', payload: role });
  const setFilters = (filters) => dispatch({ type: 'SET_FILTERS', payload: filters });
  const resetFilters = () => dispatch({ type: 'RESET_FILTERS' });
  const resetData = () => dispatch({ type: 'RESET_DATA' });

  const filteredTransactions = getFilteredTransactions(state.transactions, state.filters);

  const totalIncome = state.transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = state.transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalBalance = totalIncome - totalExpenses;

  return (
    <AppContext.Provider value={{
      transactions: state.transactions,
      filteredTransactions,
      filters: state.filters,
      role: state.role,
      totalIncome,
      totalExpenses,
      totalBalance,
      addTransaction,
      editTransaction,
      deleteTransaction,
      setRole,
      setFilters,
      resetFilters,
      resetData,
      isAdmin: state.role === 'admin',
    }}>
      {children}
    </AppContext.Provider>
  );
}

function getFilteredTransactions(transactions, filters) {
  let result = [...transactions];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(tx =>
      tx.description.toLowerCase().includes(q) ||
      tx.category.toLowerCase().includes(q)
    );
  }

  if (filters.categories.length > 0) {
    result = result.filter(tx => filters.categories.includes(tx.category));
  }

  if (filters.type !== 'all') {
    result = result.filter(tx => tx.type === filters.type);
  }

  if (filters.dateRange.start) {
    result = result.filter(tx => tx.date >= filters.dateRange.start);
  }
  if (filters.dateRange.end) {
    result = result.filter(tx => tx.date <= filters.dateRange.end);
  }

  const { field, order } = filters.sort;
  result.sort((a, b) => {
    let valA = a[field];
    let valB = b[field];
    if (field === 'date') {
      valA = new Date(valA);
      valB = new Date(valB);
    }
    if (field === 'amount') {
      valA = Number(valA);
      valB = Number(valB);
    }
    if (valA < valB) return order === 'asc' ? -1 : 1;
    if (valA > valB) return order === 'asc' ? 1 : -1;
    return 0;
  });

  return result;
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
