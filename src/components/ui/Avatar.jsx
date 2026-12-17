import { useId } from 'react';
import { DEMO_AVATARS } from '../../data/demoData';

/** Initials for a name — the neutral fallback, never a photograph. */
export const initialsOf = (name = '') => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

const shade = (hex, amt) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, v + amt));
  return `#${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => c(v).toString(16).padStart(2, '0')).join('')}`;
};

/** A drawn (illustrated) portrait: no photograph, no external image. */
function Portrait({ t, size }) {
  const id = useId().replace(/:/g, '');
  const skin = t.skin, dark = shade(skin, -28), hair = t.hair;
  const female = t.gender === 'f';
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-hidden="true" className="portrait" style={{ borderRadius: '999px' }}>
      <defs>
        <linearGradient id={`bg${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={t.bg[0]} /><stop offset="1" stopColor={t.bg[1]} /></linearGradient>
        <clipPath id={`c${id}`}><circle cx="50" cy="50" r="50" /></clipPath>
      </defs>
      <g clipPath={`url(#c${id})`}>
        <rect width="100" height="100" fill={`url(#bg${id})`} />
        {female && <path d="M26 46 C22 18 40 10 50 10 C60 10 78 18 74 46 C76 66 74 84 70 100 L30 100 C26 84 24 66 26 46Z" fill={hair} />}
        <path d="M8 100 C10 78 30 70 50 70 C70 70 90 78 92 100Z" fill={t.shirt} />
        <path d="M40 70 L50 84 L60 70Z" fill={skin} />
        <rect x="43" y="56" width="14" height="18" rx="5" fill={dark} />
        <ellipse cx="32.5" cy="46" rx="3.6" ry="5" fill={dark} /><ellipse cx="67.5" cy="46" rx="3.6" ry="5" fill={dark} />
        {t.beard === 'full' && <path d="M33 46 C32 68 68 68 67 46 C64 58 58 60 50 60 C42 60 36 58 33 46Z" fill={hair} />}
        <ellipse cx="50" cy="45" rx="17.5" ry="21" fill={skin} />
        {t.beard === 'full' && <path d="M33.5 47 C33 67 67 67 66.5 47 C63 59 57 61 50 61 C43 61 37 59 33.5 47Z" fill={hair} />}
        {t.beard === 'stubble' && <path d="M33.5 48 C34 66 66 66 66.5 48 C63 60 57 62 50 62 C43 62 37 60 33.5 48Z" fill={hair} opacity=".28" />}
        {!female && t.style === 'short' && <path d="M32 43 C29 21 41 15 50 15 C60 15 71 21 68 43 C66 34 60 28 50 28 C40 28 34 34 32 43Z" fill={hair} />}
        {!female && t.style === 'side' && <path d="M32 44 C28 20 42 13 52 14 C64 15 71 24 68 44 C67 35 62 27 47 28 C40 29 35 35 32 44Z" fill={hair} />}
        {female && <path d="M32 46 C30 24 42 17 50 17 C60 17 70 24 68 46 C67 36 62 28 52 27 C44 30 36 34 32 46Z" fill={hair} />}
        {t.style === 'turban' && (
          <g><path d="M30 40 C26 14 44 7 52 8 C66 9 74 20 70 40 C66 28 58 24 50 24 C42 24 34 28 30 40Z" fill={t.turban} />
            <path d="M32 34 C44 22 60 22 70 34 M31 28 C44 16 62 16 71 28" stroke={shade(t.turban, -35)} strokeWidth="1.4" fill="none" /></g>
        )}
        <ellipse cx="43" cy="46" rx="2" ry="2.3" fill="#1d1512" /><ellipse cx="57" cy="46" rx="2" ry="2.3" fill="#1d1512" />
        <path d="M38.5 40.5 C41 38.8 44 38.8 46.5 40.5 M53.5 40.5 C56 38.8 59 38.8 61.5 40.5" stroke={hair} strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M50 47 C49 51 48.5 53 50.5 53.5" stroke={dark} strokeWidth="1.3" strokeLinecap="round" fill="none" />
        <path d="M43.5 56.5 C47 59.5 53 59.5 56.5 56.5" stroke={t.beard === 'full' ? '#f4e4dc' : '#9b4b4b'} strokeWidth="1.8" strokeLinecap="round" fill="none" />
        {t.bindi && <circle cx="50" cy="35.5" r="1.5" fill="#B3262E" />}
        {t.glasses && <g stroke="#2a2a2a" strokeWidth="1.5" fill="none"><circle cx="43" cy="46" r="5.6" /><circle cx="57" cy="46" r="5.6" /><path d="M48.6 46 L51.4 46 M37.4 45 L33 43.8 M62.6 45 L67 43.8" /></g>}
      </g>
    </svg>
  );
}

export default function Avatar({ name, src, className = '', size = 64 }) {
  if (src) return <img src={src} alt="" className={`avatar ${className}`} style={{ width: size, height: size, objectFit: 'cover' }} />;
  const traits = DEMO_AVATARS[name];
  if (traits) return <div className={`avatar avatar-portrait ${className}`} style={{ width: size, height: size }} aria-hidden="true"><Portrait t={traits} size={size} /></div>;
  return (
    <div className={`avatar ${className}`} style={{ width: size, height: size, fontSize: size * 0.38 }} aria-hidden="true">
      {initialsOf(name) || '•'}
    </div>
  );
}
