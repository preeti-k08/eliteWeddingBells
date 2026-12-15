/** Small gold lotus-and-line divider used under headings. */
export default function Ornament({ className = '' }) {
  return (
    <svg className={`mx-auto my-3 block ${className}`} width="120" height="20" viewBox="0 0 120 20" fill="none" stroke="#C3A56A" strokeWidth="1" aria-hidden="true">
      <path d="M2 10 H44 M76 10 H118" strokeOpacity=".7" />
      <path d="M60 3 C64 7 64 13 60 17 C56 13 56 7 60 3Z" fill="#C3A56A" fillOpacity=".25" />
      <path d="M60 17 C52 16 49 11 49 7 C54 8 58 11 60 17Z M60 17 C68 16 71 11 71 7 C66 8 62 11 60 17Z" />
      <circle cx="47" cy="10" r="1.5" fill="#C3A56A" /><circle cx="73" cy="10" r="1.5" fill="#C3A56A" />
    </svg>
  );
}
