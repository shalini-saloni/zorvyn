import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Shield, Eye } from 'lucide-react';
import './Layout.css';

export default function Header() {
  const { role, setRole, isAdmin } = useApp();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="header__left">
        <h2 className="header__greeting">
          Welcome back
        </h2>
        <p className="header__subtitle">Here's your financial overview</p>
      </div>

      <div className="header__right">
        <div className="header__role-selector">
          <div className={`role-badge ${isAdmin ? 'badge-admin' : 'badge-viewer'}`}>
            {isAdmin ? <Shield size={14} /> : <Eye size={14} />}
            <span>{isAdmin ? 'Admin' : 'Viewer'}</span>
          </div>
          <select
            id="role-select"
            className="header__role-dropdown"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
        </div>

        <button
          className="header__theme-toggle"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
