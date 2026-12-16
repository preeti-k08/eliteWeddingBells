import { useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import BrandMark from './BrandMark';

/**
 * The Login and Register pages open like a wedding card: a purple satin ribbon is tied around a lavender card,
 * the ribbon slips away, then the two halves swing open and reveal the page.
 */
const AUTH_PATHS = ['/login', '/register'];
const isAuthPath = (p) => AUTH_PATHS.includes(p.replace(/\/$/, ''));

export default function CardOpen() {
  const { pathname } = useLocation();
  const prev = useRef(null);
  // plays only on Login / Register, and not when jumping from one of them to the other
  const play = isAuthPath(pathname) && !(prev.current !== null && isAuthPath(prev.current));
  const [done, setDone] = useState(!play);
  document.documentElement.style.setProperty('--intro', play ? '1.5s' : '0s');
  useLayoutEffect(() => {
    prev.current = pathname;
    if (!play) { setDone(true); return undefined; }
    setDone(false);
    const t = setTimeout(() => setDone(true), 2700);
    return () => clearTimeout(t);
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  if (done || !play) return null;
  return (
    <div className="card-open" key={pathname} aria-hidden="true">
      <div className="co-panel co-left"><span className="co-band" /></div>
      <div className="co-panel co-right"><span className="co-band" /></div>
      <div className="co-center">
        <span className="co-medal"><BrandMark size={96} /></span>
        <span className="co-name">Elite Wedding Bells</span>
      </div>
      <img className="co-ribbon" src="/media/ewb-ribbon.png" alt="" />
    </div>
  );
}
