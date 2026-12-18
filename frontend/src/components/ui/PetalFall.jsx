import { useEffect, useState } from 'react';

const rand = (a, b) => a + Math.random() * (b - a);
const COLOURS = ['#F6C9DD', '#DDBCF2', '#FFF3EF', '#E9A9C9'];

/** A wedding "flower shower": rose petals and gold flecks drift down once, then disappear. */
export default function PetalFall({ count = 34 }) {
  const [done, setDone] = useState(false);
  const [petals] = useState(() => Array.from({ length: count }, (_, i) => ({
    left: (i / count) * 100 + rand(-2, 2),
    size: rand(11, 22),
    duration: rand(5, 8),
    delay: rand(0.2, 3.2),
    drift: rand(-90, 90),
    spin: rand(180, 520) * (i % 2 ? 1 : -1),
    colour: COLOURS[i % COLOURS.length],
    gold: i % 5 === 0,
  })));
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 15000);
    return () => clearTimeout(t);
  }, []);
  if (done) return null;
  return (
    <div className="petal-fall" aria-hidden="true">
      {petals.map((p, i) => (
        <span key={i} className="petal" style={{ left: `${p.left}%`, '--dur': `${p.duration}s`, '--delay': `${p.delay}s`, '--drift': `${p.drift}px` }}>
          <i className={p.gold ? 'gold' : ''} style={{ '--s': `${p.gold ? p.size * 0.45 : p.size}px`, '--c': p.colour, '--spin': `${p.spin}deg` }} />
        </span>
      ))}
    </div>
  );
}
