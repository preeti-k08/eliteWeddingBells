import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import DashboardSidebar from '../components/layout/DashboardSidebar';
import BackButton from '../components/ui/BackButton';
import Notice from '../components/ui/Notice';
import CardOpen from '../components/ui/CardOpen';
import PreviewSwitch from '../components/ui/PreviewSwitch';
import useScrollReveal from '../hooks/useScrollReveal';
import { useAuth } from '../context/AuthContext';

/** Member area: sidebar flush to the left edge, no footer once inside the account. */
export default function DashboardLayout() {
  useScrollReveal();
  const { isAuthenticated } = useAuth();
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <CardOpen />
      <Navbar />
      <div className="dash-wrap flex-1">
        <aside className="dash-aside"><DashboardSidebar /></aside>
        <main className="dash-main min-w-0">
          {!isAuthenticated && <Notice className="mb-8">Preview mode: in Phase 1 the member area opens without logging in so the design can be reviewed. Nothing here is saved.</Notice>}
          {pathname.replace(/\/$/, "") !== "/dashboard" && <BackButton className="back-in-page" />}
          <Outlet />
        </main>
      </div>
      <PreviewSwitch />
    </div>
  );
}
