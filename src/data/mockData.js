export const CATEGORIES = [
  { id: 'salary', label: 'Salary', color: '#10b981', icon: 'Briefcase' },
  { id: 'freelance', label: 'Freelance', color: '#06d6a0', icon: 'Laptop' },
  { id: 'investments', label: 'Investments', color: '#00d4aa', icon: 'TrendingUp' },
  { id: 'housing', label: 'Housing', color: '#6366f1', icon: 'Home' },
  { id: 'food', label: 'Food & Dining', color: '#f59e0b', icon: 'UtensilsCrossed' },
  { id: 'transport', label: 'Transportation', color: '#3b82f6', icon: 'Car' },
  { id: 'shopping', label: 'Shopping', color: '#ec4899', icon: 'ShoppingBag' },
  { id: 'entertainment', label: 'Entertainment', color: '#8b5cf6', icon: 'Film' },
  { id: 'healthcare', label: 'Healthcare', color: '#ef4444', icon: 'Heart' },
  { id: 'utilities', label: 'Utilities', color: '#14b8a6', icon: 'Zap' },
  { id: 'education', label: 'Education', color: '#f97316', icon: 'GraduationCap' },
  { id: 'savings', label: 'Savings', color: '#22d3ee', icon: 'PiggyBank' },
];

export const getCategoryById = (id) => CATEGORIES.find(c => c.id === id);

let txId = 1;
const tx = (date, description, amount, category, type) => ({
  id: txId++,
  date,
  description,
  amount,
  category,
  type,
});

export const DEFAULT_TRANSACTIONS = [
  // November 2025
  tx('2025-11-01', 'Monthly Salary', 5200, 'salary', 'income'),
  tx('2025-11-03', 'Rent Payment', 1400, 'housing', 'expense'),
  tx('2025-11-04', 'Grocery Store', 85.50, 'food', 'expense'),
  tx('2025-11-06', 'Electric Bill', 95, 'utilities', 'expense'),
  tx('2025-11-08', 'Freelance Web Project', 800, 'freelance', 'income'),
  tx('2025-11-10', 'Gas Station', 45, 'transport', 'expense'),
  tx('2025-11-12', 'Netflix Subscription', 15.99, 'entertainment', 'expense'),
  tx('2025-11-14', 'Online Course - React', 49.99, 'education', 'expense'),
  tx('2025-11-16', 'Restaurant Dinner', 62, 'food', 'expense'),
  tx('2025-11-20', 'New Running Shoes', 129.99, 'shopping', 'expense'),
  tx('2025-11-22', 'Doctor Visit', 150, 'healthcare', 'expense'),
  tx('2025-11-25', 'Investment Dividend', 120, 'investments', 'income'),
  tx('2025-11-28', 'Savings Transfer', 500, 'savings', 'expense'),
  
  // December 2025
  tx('2025-12-01', 'Monthly Salary', 5200, 'salary', 'income'),
  tx('2025-12-02', 'Rent Payment', 1400, 'housing', 'expense'),
  tx('2025-12-04', 'Grocery Store', 120, 'food', 'expense'),
  tx('2025-12-05', 'Internet Bill', 60, 'utilities', 'expense'),
  tx('2025-12-07', 'Holiday Shopping - Gifts', 350, 'shopping', 'expense'),
  tx('2025-12-10', 'Uber Rides', 28.50, 'transport', 'expense'),
  tx('2025-12-12', 'Concert Tickets', 95, 'entertainment', 'expense'),
  tx('2025-12-15', 'Freelance Design Work', 550, 'freelance', 'income'),
  tx('2025-12-18', 'Pharmacy', 35, 'healthcare', 'expense'),
  tx('2025-12-20', 'Coffee Shops', 42, 'food', 'expense'),
  tx('2025-12-24', 'Christmas Dinner Out', 88, 'food', 'expense'),
  tx('2025-12-27', 'Savings Transfer', 400, 'savings', 'expense'),
  tx('2025-12-30', 'Year-end Bonus', 2000, 'salary', 'income'),

  // January 2026
  tx('2026-01-01', 'Monthly Salary', 5400, 'salary', 'income'),
  tx('2026-01-02', 'Rent Payment', 1400, 'housing', 'expense'),
  tx('2026-01-04', 'Grocery Store', 95, 'food', 'expense'),
  tx('2026-01-06', 'Gym Membership', 50, 'healthcare', 'expense'),
  tx('2026-01-08', 'Electric Bill', 110, 'utilities', 'expense'),
  tx('2026-01-10', 'Gas Station', 52, 'transport', 'expense'),
  tx('2026-01-12', 'Spotify Premium', 11.99, 'entertainment', 'expense'),
  tx('2026-01-15', 'Freelance Consulting', 1200, 'freelance', 'income'),
  tx('2026-01-18', 'Winter Jacket', 189, 'shopping', 'expense'),
  tx('2026-01-20', 'Restaurant Lunch', 35, 'food', 'expense'),
  tx('2026-01-22', 'Online Workshop', 79, 'education', 'expense'),
  tx('2026-01-25', 'Investment Returns', 200, 'investments', 'income'),
  tx('2026-01-28', 'Savings Transfer', 600, 'savings', 'expense'),

  // February 2026
  tx('2026-02-01', 'Monthly Salary', 5400, 'salary', 'income'),
  tx('2026-02-02', 'Rent Payment', 1400, 'housing', 'expense'),
  tx('2026-02-04', 'Grocery Store', 78, 'food', 'expense'),
  tx('2026-02-06', 'Water Bill', 40, 'utilities', 'expense'),
  tx('2026-02-08', 'Valentine Dinner', 120, 'food', 'expense'),
  tx('2026-02-10', 'Freelance App Dev', 950, 'freelance', 'income'),
  tx('2026-02-12', 'Movie Tickets', 32, 'entertainment', 'expense'),
  tx('2026-02-14', 'Valentine Gift', 75, 'shopping', 'expense'),
  tx('2026-02-18', 'Car Service', 280, 'transport', 'expense'),
  tx('2026-02-20', 'Dentist Visit', 200, 'healthcare', 'expense'),
  tx('2026-02-22', 'Book Purchase', 24.99, 'education', 'expense'),
  tx('2026-02-25', 'Savings Transfer', 500, 'savings', 'expense'),

  // March 2026
  tx('2026-03-01', 'Monthly Salary', 5400, 'salary', 'income'),
  tx('2026-03-02', 'Rent Payment', 1400, 'housing', 'expense'),
  tx('2026-03-04', 'Grocery Store', 110, 'food', 'expense'),
  tx('2026-03-06', 'Electric Bill', 88, 'utilities', 'expense'),
  tx('2026-03-08', 'Bus Pass', 65, 'transport', 'expense'),
  tx('2026-03-10', 'Gaming Subscription', 14.99, 'entertainment', 'expense'),
  tx('2026-03-12', 'Freelance Logo Design', 400, 'freelance', 'income'),
  tx('2026-03-15', 'New Headphones', 199, 'shopping', 'expense'),
  tx('2026-03-18', 'Sushi Restaurant', 55, 'food', 'expense'),
  tx('2026-03-20', 'Health Insurance', 180, 'healthcare', 'expense'),
  tx('2026-03-22', 'Coding Bootcamp', 299, 'education', 'expense'),
  tx('2026-03-25', 'Stock Dividend', 150, 'investments', 'income'),
  tx('2026-03-28', 'Savings Transfer', 550, 'savings', 'expense'),

  // April 2026
  tx('2026-04-01', 'Monthly Salary', 5600, 'salary', 'income'),
  tx('2026-04-02', 'Rent Payment', 1450, 'housing', 'expense'),
  tx('2026-04-03', 'Grocery Store', 92, 'food', 'expense'),
  tx('2026-04-04', 'Internet Bill', 65, 'utilities', 'expense'),
];

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
