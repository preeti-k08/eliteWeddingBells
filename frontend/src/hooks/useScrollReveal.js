import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TARGETS = '.section-heading, .steps > div, .planning-inner > *, .newsletter .page-shell, .empty-state, .venue-grid > *, .trust-inner, .auth-form';

/** Fades elements in as they scroll into view. Re-runs on every route change. */
export default function useScrollReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = [...document.querySelectorAll(TARGETS)];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => { el.classList.add('rv'); io.observe(el); });
    return () => io.disconnect();
  }, [pathname]);
}
