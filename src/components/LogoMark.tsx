/** Marca do escritório: balança estilizada. */
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden className="text-gold">
      <circle cx="20" cy="20" r="19" stroke="currentColor" strokeOpacity=".5" />
      <path d="M20 8v21M13 30h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10 13h20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10 13l-4 8a4 4 0 0 0 8 0l-4-8ZM30 13l-4 8a4 4 0 0 0 8 0l-4-8Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}
