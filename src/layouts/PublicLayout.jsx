import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import IntroSplash from '../components/ui/IntroSplash';
import PreviewSwitch from '../components/ui/PreviewSwitch';
import useScrollReveal from '../hooks/useScrollReveal';
import { useAuth } from '../context/AuthContext';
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
      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="wa-fab" aria-label="Chat with us on WhatsApp" title="Chat with us on WhatsApp">
        <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path fill="#fff" d="M16.04 3C9.4 3 4 8.38 4 15.01c0 2.12.56 4.19 1.62 6.01L4 28l7.17-1.88a12.05 12.05 0 0 0 4.87 1.02h.01C22.68 27.14 28 21.76 28 15.13 28 8.5 22.68 3 16.04 3Zm0 21.98h-.01a10 10 0 0 1-5.1-1.4l-.37-.22-4.25 1.11 1.13-4.14-.24-.38a9.96 9.96 0 0 1-1.54-5.31c0-5.5 4.5-9.97 10.03-9.97 5.52 0 10.02 4.47 10.02 9.98 0 5.5-4.5 9.96-10.04 9.96Zm5.5-7.46c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.64-.93-2.25-.25-.58-.5-.5-.68-.5h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.1 3.2 5.1 4.5.7.3 1.27.5 1.7.62.72.23 1.37.2 1.88.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z"/></svg>
        <span className="wa-tip">Chat with us</span>
      </a>
      <PreviewSwitch />
      <ScrollRestoration />
    </div>
  );
}
