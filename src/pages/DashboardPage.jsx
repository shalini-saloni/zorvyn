import SummaryCards from '../components/Dashboard/SummaryCards';
import BalanceTrendChart from '../components/Dashboard/BalanceTrendChart';
import SpendingBreakdown from '../components/Dashboard/SpendingBreakdown';
import RecentTransactions from '../components/Dashboard/RecentTransactions';

export default function DashboardPage() {
  return (
    <div className="page-dashboard">
      <SummaryCards />
      <div className="dashboard-grid">
        <BalanceTrendChart />
        <SpendingBreakdown />
      </div>
      <div style={{ marginTop: 20 }}>
        <RecentTransactions />
      </div>
    </div>
  );
}
