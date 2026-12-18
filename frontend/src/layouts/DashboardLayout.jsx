import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import DashboardSidebar from '../components/layout/DashboardSidebar';
import BackButton from '../components/ui/BackButton';
import useScrollReveal from '../hooks/useScrollReveal';

/** Member area: sidebar flush to the left edge, site footer below. */
export default function DashboardLayout() {
  useScrollReveal();
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="dash-wrap flex-1">
        <aside className="dash-aside"><DashboardSidebar /></aside>
        <main className="dash-main min-w-0">
          {pathname.replace(/\/$/, "") !== "/dashboard" && <BackButton className="back-in-page" />}
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
