/** Opal UI mark: a faceted opal gem, drawn in the current colour. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M6.5 4h11l4 5.5L12 20.5 2.5 9.5z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M2.5 9.5h19M9.5 4 8 9.5l4 11 4-11L14.5 4" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" opacity=".75" />
    </svg>
  );
}

/** The full colour opal gem, for the docs site and social images. */
export function OpalMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="opal-a" x1="2" y1="4" x2="22" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#a99ff8" />
          <stop offset=".5" stopColor="#7fe0d6" />
          <stop offset="1" stopColor="#ffb3cc" />
        </linearGradient>
      </defs>
      <path d="M6.5 4h11l4 5.5L12 20.5 2.5 9.5z" fill="url(#opal-a)" />
      <path d="M2.5 9.5h19M9.5 4 8 9.5l4 11 4-11L14.5 4" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1" strokeLinejoin="round" />
      <path d="M6.5 4h11l4 5.5L12 20.5 2.5 9.5z" fill="none" stroke="#1d1b2e" strokeOpacity=".15" strokeWidth="1" strokeLinejoin="round" />
    </svg>
  );
}
