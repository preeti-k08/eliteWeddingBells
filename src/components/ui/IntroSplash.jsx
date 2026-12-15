import { useEffect, useState } from 'react';

/** Shown once per browser session on first load, then removed. */
export default function IntroSplash() {
  const [show, setShow] = useState(true);
  useEffect(() => { const t = setTimeout(() => setShow(false), 2500); return () => clearTimeout(t); }, []);
  if (!show) return null;
  return (
    <div className="intro-splash" aria-hidden="true">
      <span className="wordmark"><em>elite</em>Weddingbells</span>
      <span className="intro-line" />
    </div>
  );
}
