import { NavLink } from 'react-router-dom';
import { LayoutDashboard, UserRound, PenLine, HeartHandshake, Bookmark, Send, Settings } from 'lucide-react';
import { DASHBOARD_NAV } from '../../constants/routes';

const Icons = { LayoutDashboard, UserRound, PenLine, HeartHandshake, Bookmark, Send, Settings };

export default function DashboardSidebar() {
  return (
    <nav aria-label="Account" className="dashboard-sidebar">
      {DASHBOARD_NAV.map(({ label, to, icon }) => {
        const Icon = Icons[icon];
        return (
          <NavLink key={to} to={to} end className={({ isActive }) => `flex shrink-0 items-center gap-2.5 rounded-[3px] px-3.5 py-2.5 dash-link font-medium ${isActive ? 'bg-primary text-white' : 'text-ink hover:bg-secondary'}`}>
            <Icon size={16} />{label}
          </NavLink>
        );
      })}
    </nav>
  );
}
