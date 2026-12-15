import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import IntroSplash from '../components/ui/IntroSplash';
import PreviewSwitch from '../components/ui/PreviewSwitch';
import useScrollReveal from '../hooks/useScrollReveal';
import { useAuth } from '../context/AuthContext';

export default function PublicLayout({ firstVisit }) {
  useScrollReveal();
  const { isAuthenticated } = useAuth();
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      {firstVisit && <IntroSplash />}
      <Navbar />
      <main className={`flex-1 ${pathname === '/' ? 'page-home' : 'page-inner'}`}><Outlet /></main>
      {!isAuthenticated && <Footer />}
      <PreviewSwitch />
      <ScrollRestoration />
    </div>
  );
}
