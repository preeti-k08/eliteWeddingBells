import { useEffect, useState } from 'react';
import BrandMark from './BrandMark';

const setCard = (value) => { document.documentElement.dataset.card = value; };

/**
 * Home opening: a wedding invitation card appears, its two doors swing open with the real Home page
 * inside, then the card grows until the page fills the screen.
 */
export default function InviteOpen() {
  const [done, setDone] = useState(() => { setCard('on'); return false; });
  useEffect(() => {
    setCard('on');
    const t = setTimeout(() => {
      setDone(true);
      setCard('off');
      window.dispatchEvent(new Event('ewb-card-done'));
    }, 3500);
    return () => { clearTimeout(t); setCard('off'); };
  }, []);
  const skip = () => {
    setDone(true);
    setCard('off');
    window.dispatchEvent(new Event('ewb-card-done'));
  };
  if (done) return null;
  return (
    <div className="invite" aria-hidden="true" onClick={skip}>
      <div className="iv-card">
        <div className="iv-door iv-left" />
        <div className="iv-door iv-right" />
        <div className="iv-front">
          <span className="iv-medal"><BrandMark size={150} /></span>
          <span className="iv-name">Elite Wedding Bells</span>
          <span className="iv-rule">✦</span>
          <span className="iv-tag">Where Hearts Meet, Legacies Begin.</span>
        </div>
      </div>
    </div>
  );
}
