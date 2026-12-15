import { useEffect, useState } from 'react';
import BrandMark from './BrandMark';
import { BRAND } from '../../constants/brand';

/** Shown once per browser session on first load, then removed. */
export default function IntroSplash() {
  const [show, setShow] = useState(true);
  useEffect(() => { const t = setTimeout(() => setShow(false), 1350); return () => clearTimeout(t); }, []);
  if (!show) return null;
  return (
    <div className="intro-splash" aria-hidden="true">
      <span className="splash-brand"><BrandMark size={110} /><span>Elite Wedding Bells<sup>™</sup></span><em>{BRAND.tagline}</em></span>
      <span className="intro-line" />
    </div>
  );
}
