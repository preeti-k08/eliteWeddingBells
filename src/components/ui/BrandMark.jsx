import { useState } from 'react';

const rand = (a, b) => a + Math.random() * (b - a);

// Centre line of the crescent in the logo, as fractions of the image (0..1), from the top tip round to the right tip.
const CURVE = [[0.336, 0.148], [0.234, 0.234], [0.148, 0.352], [0.109, 0.484], [0.133, 0.609], [0.211, 0.711], [0.328, 0.781], [0.469, 0.816], [0.625, 0.813], [0.766, 0.773], [0.859, 0.703], [0.903, 0.641]];
const N = CURVE.length - 1;

function pointAt(t) {
  const f = Math.min(t, 0.9999) * N;
  const i = Math.floor(f);
  const u = f - i;
  const p0 = CURVE[Math.max(i - 1, 0)], p1 = CURVE[i], p2 = CURVE[i + 1], p3 = CURVE[Math.min(i + 2, N)];
  const cr = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u);
  return [cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1])];
}

// The same curve as an SVG path, so the bright light can travel along it (CSS offset-path).
function curvePath(size) {
  const P = (p) => `${(p[0] * size).toFixed(1)} ${(p[1] * size).toFixed(1)}`;
  let d = `M ${P(CURVE[0])}`;
  for (let i = 0; i < N; i += 1) {
    const p0 = CURVE[Math.max(i - 1, 0)], p1 = CURVE[i], p2 = CURVE[i + 1], p3 = CURVE[Math.min(i + 2, N)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${P(c1)} ${P(c2)} ${P(p2)}`;
  }
  return d;
}

/**
 * Client EWB logo. With `sprinkle`, a bright light runs along the crescent on every page load (about 4s) and
 * leaves a trail of golden glitter: dots and tiny stars that swirl outward, then dissipate.
 */
export default function BrandMark({ size = 56, className = '', sprinkle = '' }) {
  const [fx] = useState(() => {
    if (!sprinkle) return null;
    const dots = Array.from({ length: 110 }, (_, k) => {
      const t = k / 109;
      const [px, py] = pointAt(t);
      let ox = px - 0.5, oy = py - 0.5;
      const len = Math.hypot(ox, oy) || 1;
      ox /= len; oy /= len;
      const px2 = -oy, py2 = ox; // perpendicular, for the swirl
      const out = rand(0.16, 0.42) * size;
      const sw = rand(-0.2, 0.2) * size;
      const fall = rand(0.04, 0.2) * size;
      return {
        x: (px + rand(-0.01, 0.01)) * size,
        y: (py + rand(-0.01, 0.01)) * size,
        mx: ox * out * 0.45 + px2 * sw,
        my: oy * out * 0.45 + py2 * sw,
        dx: ox * out + px2 * sw * 0.4,
        dy: oy * out + py2 * sw * 0.4 + fall,
        s: Math.max(1.6, size * rand(0.018, 0.065)),
        d: rand(1.0, 1.7),
        t: t * 2.7 + rand(0, 0.2),
        star: Math.random() > 0.55,
      };
    });
    return { dots, path: curvePath(size) };
  });
  return (
    <span className={`ewb-wrap ${className}`} style={{ width: size, height: size }}>
      <img src="/media/ewb-logo.png" width={size} height={size} alt="Elite Wedding Bells logo" className="ewb-mark" />
      {fx && (
        <span className="ewb-sprinkle" aria-hidden="true">
          <b className="ewb-head" style={{ offsetPath: `path('${fx.path}')`, '--hs': `${Math.max(7, size * 0.09)}px` }} />
          {fx.dots.map((p, i) => (
            <i key={i} className={p.star ? 'is-star' : ''} style={{ left: p.x, top: p.y, '--mx': `${p.mx}px`, '--my': `${p.my}px`, '--dx': `${p.dx}px`, '--dy': `${p.dy}px`, '--s': `${p.s}px`, '--d': `${p.d}s`, '--t': `${p.t}s` }} />
          ))}
        </span>
      )}
    </span>
  );
}
