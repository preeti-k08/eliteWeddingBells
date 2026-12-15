import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import IntroSplash from '../components/ui/IntroSplash';
import PreviewSwitch from '../components/ui/PreviewSwitch';
import useScrollReveal from '../hooks/useScrollReveal';
import { useAuth } from '../context/AuthContext';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../constants/brand';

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
      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="wa-fab" aria-label="Chat with us on WhatsApp"><MessageCircle size={28} /><span>WhatsApp</span></a>
      <PreviewSwitch />
      <ScrollRestoration />
    </div>
  );
}
