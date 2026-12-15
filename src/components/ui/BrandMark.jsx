/** Crown + EWB monogram. A drawn approximation of the client's logo — swap for the original logo file when supplied. */
export default function BrandMark({ size = 56, className = '' }) {
  return (
    <svg viewBox="0 0 120 110" width={size} height={size * (110 / 120)} className={className} role="img" aria-label="Elite Wedding Bells monogram">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F3DC93" /><stop offset=".5" stopColor="#CFA34A" /><stop offset="1" stopColor="#9C7425" /></linearGradient>
      </defs>
      <path d="M22 96 C4 74 8 40 38 26" fill="none" stroke="url(#gold)" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M38 30 L44 12 L53 24 L60 6 L67 24 L76 12 L82 30 Z" fill="url(#gold)" />
      <path d="M38 30 H82 V34 H38Z" fill="#9C7425" />
      <path d="M52 34 L60 43 L68 34Z" fill="#fff" stroke="#CFA34A" strokeWidth="1.2" />
      <circle cx="60" cy="6" r="2.6" fill="#fff" stroke="#CFA34A" strokeWidth="1" />
      <text x="60" y="88" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="700" fontSize="46" fill="url(#gold)" letterSpacing="-2">EWB</text>
      <path d="M30 100 C50 108 80 106 98 94" fill="none" stroke="url(#gold)" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
