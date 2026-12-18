/** Initials for a name — the neutral fallback, never a photograph. */
export const initialsOf = (name = '') => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

export default function Avatar({ name, src, className = '', size = 64 }) {
  if (src) return <img src={src} alt="" className={`avatar ${className}`} style={{ width: size, height: size, objectFit: 'cover' }} />;
  return (
    <div className={`avatar ${className}`} style={{ width: size, height: size, fontSize: size * 0.38 }} aria-hidden="true">
      {initialsOf(name) || '•'}
    </div>
  );
}
