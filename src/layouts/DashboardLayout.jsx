import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import DashboardSidebar from '../components/layout/DashboardSidebar';
import BackButton from '../components/ui/BackButton';
import Notice from '../components/ui/Notice';
import PreviewSwitch from '../components/ui/PreviewSwitch';
import useScrollReveal from '../hooks/useScrollReveal';
import { useAuth } from '../context/AuthContext';

/** Member area: sidebar flush to the left edge, site footer below. */
export default function DashboardLayout() {
  useScrollReveal();
  const { isAuthenticated } = useAuth();
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="dash-wrap flex-1">
        <aside className="dash-aside"><DashboardSidebar /></aside>
        <main className="dash-main min-w-0">
          {!isAuthenticated && <Notice className="mb-8">Preview mode: in Phase 1 the member area opens without logging in so the design can be reviewed. Nothing here is saved.</Notice>}
          {pathname.replace(/\/$/, "") !== "/dashboard" && <BackButton className="back-in-page" />}
          <Outlet />
        </main>
      </div>
      <Footer />
      <PreviewSwitch />
    </div>
  );
}
