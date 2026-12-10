import Link from "next/link";

export function BrandMark({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <Link href="/" className={`brand ${light ? "brand-light" : ""}`} aria-label="Clientoza Digital home">
      <svg className="brand-symbol" viewBox="0 0 48 48" fill="none" role="img" aria-label="Clientoza Digital symbol">
        <rect width="48" height="48" rx="11" fill="#092B3A" stroke={light ? "#42606B" : "none"}/>
        <path d="M33 12H21C14.4 12 10 17.1 10 24S14.4 36 21 36H33" stroke="#FFFFFF" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="29" y="20" width="9" height="9" rx="2" fill="#FFB000"/>
      </svg>
      {!compact && <span className="brand-copy"><strong>CLIENTOZA</strong><small>DIGITAL</small></span>}
    </Link>
  );
}
