import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import DashboardSidebar from '../components/layout/DashboardSidebar';
import Notice from '../components/ui/Notice';
import PreviewSwitch from '../components/ui/PreviewSwitch';
import useScrollReveal from '../hooks/useScrollReveal';
import { useAuth } from '../context/AuthContext';

/** Member area: sidebar flush to the left edge, no footer once inside the account. */
export default function DashboardLayout() {
  useScrollReveal();
  const { isAuthenticated } = useAuth();
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="dash-wrap flex-1">
        <aside className="dash-aside"><DashboardSidebar /></aside>
        <main className="dash-main min-w-0">
          {!isAuthenticated && <Notice className="mb-8">Preview mode: in Phase 1 the member area opens without logging in so the design can be reviewed. Nothing here is saved.</Notice>}
          <Outlet />
        </main>
      </div>
      <PreviewSwitch />
    </div>
  );
}
