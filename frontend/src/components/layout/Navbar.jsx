import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import { MAIN_NAV, ROUTES } from '../../constants/routes';
import { useAuth } from '../../context/AuthContext';
import { applyIntro } from '../../utils/intro';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { isAuthenticated } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  applyIntro(pathname); // timings for this page's navbar line
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`glass-nav sticky top-0 z-40${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-nav page-shell">
        <Logo />
        <nav className="nav-links" aria-label="Main navigation">
          {MAIN_NAV.map((n) => <NavLink key={n.to} to={n.to} end className={({ isActive }) => (isActive ? 'active' : '')}>{n.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-4">
          <Link to={isAuthenticated ? ROUTES.dashboard : ROUTES.login} className="hidden text-xs md:block">{isAuthenticated ? "My account" : "Log in"}</Link>
          <Button to={isAuthenticated ? ROUTES.browse : ROUTES.register} size="lg" className="hidden md:inline-flex">{isAuthenticated ? "Explore Matches" : "Register Free"} <ArrowRight /></Button>
          <button className="p-2 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      <span key={pathname} className="nav-sweep" aria-hidden="true" />
      {open && (
        <nav className="page-shell grid gap-4 pb-6 md:hidden" aria-label="Mobile navigation">
          {MAIN_NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>{n.label}</Link>)}
          <Link to={isAuthenticated ? ROUTES.dashboard : ROUTES.login} onClick={() => setOpen(false)}>{isAuthenticated ? "My account" : "Log in"}</Link>
          <Button to={isAuthenticated ? ROUTES.browse : ROUTES.register} onClick={() => setOpen(false)}>{isAuthenticated ? "Explore Matches" : "Register Free"}</Button>
        </nav>
      )}
    </header>
  );
}
