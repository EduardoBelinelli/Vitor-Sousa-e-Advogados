/** Anéis dourados girando devagar ao fundo (decoração; CSS puro, só transform). */
export function Orbit({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 600"
      fill="none"
      className={`pointer-events-none absolute text-gold ${className}`}
    >
      <circle cx="300" cy="300" r="290" stroke="currentColor" strokeOpacity=".22" strokeDasharray="2 12" strokeWidth="2" className="spin-slow origin-center" />
      <g className="spin-slow-rev origin-center">
        <circle cx="300" cy="300" r="225" stroke="#00a9a5" strokeOpacity=".3" strokeDasharray="36 20" />
        <circle cx="525" cy="300" r="6" fill="#00a9a5" fillOpacity=".85" />
      </g>
      <circle cx="300" cy="300" r="160" stroke="currentColor" strokeOpacity=".1" />
    </svg>
  );
}
