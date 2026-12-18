/** Opening sequence timings (CSS variables): invitation card, then hero logo sparkle, then the navbar gold line. */
export const normPath = (p) => p.replace(/\/+$/, '') || '/';

export function applyIntro(pathname) {
  const home = normPath(pathname) === '/';
  const s = document.documentElement.style;
  s.setProperty('--intro', '0s');
  s.setProperty('--spark', '0s');
  s.setProperty('--nav-at', home ? '8.4s' : '.55s'); // on Home the line waits for the logo sparkle to finish
}
