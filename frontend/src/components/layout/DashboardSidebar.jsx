import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, UserRound, PenLine, HeartHandshake, Bookmark, Send, Settings, LogOut } from 'lucide-react';
import { DASHBOARD_NAV, ROUTES } from '../../constants/routes';
import Avatar from '../ui/Avatar';
import { useAuth } from '../../context/AuthContext';

const Icons = { LayoutDashboard, UserRound, PenLine, HeartHandshake, Bookmark, Send, Settings };

export default function DashboardSidebar() {
  const { user, account, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <nav aria-label="Account" className="dashboard-sidebar">
      {user?.displayName && (
        <div className="side-user"><Avatar name={user.displayName} size={56} /><div><strong>{user.displayName}</strong><span>{user.plan} · since {user.memberSince}</span></div></div>
      )}
      {DASHBOARD_NAV.map(({ label, to, icon }) => {
        const Icon = Icons[icon];
        return (
          <NavLink key={to} to={to} end className={({ isActive }) => `flex shrink-0 items-center gap-2.5 rounded-[3px] px-3.5 py-2.5 dash-link font-medium ${isActive ? 'bg-primary text-white' : 'text-ink hover:bg-secondary'}`}>
            <Icon size={16} />{label}
          </NavLink>
        );
      })}
      {account && (
        <button type="button" onClick={async () => { await logout(); navigate(ROUTES.home); }} className="flex shrink-0 items-center gap-2.5 rounded-[3px] px-3.5 py-2.5 dash-link font-medium text-ink hover:bg-secondary">
          <LogOut size={16} />Log out
        </button>
      )}
    </nav>
  );
}
