import { useId } from "react";

/** Opal UI mark in one colour (for the dark tile in the app): an O with a light streak. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="3.6" />
      <path d="M7.4 8.6a6 6 0 0 1 4.6-2.6" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.4" strokeLinecap="round" transform="translate(-0.6 -0.6)" />
    </svg>
  );
}

/** The wavy outer edge of the ring: a circle with soft, uneven waves like the theme switch, plus a round hole. */
const RING = (() => {
  const pts: string[] = [];
  for (let i = 0; i < 112; i++) {
    const t = (i / 112) * Math.PI * 2;
    const r = 25 + 1.5 * (0.7 * Math.sin(6 * t) + 0.3 * Math.sin(3 * t + 1.1));
    pts.push(`${(32 + r * Math.cos(t)).toFixed(2)} ${(32 + r * Math.sin(t)).toFixed(2)}`);
  }
  return `M${pts.join(" L")}Z M32 16.5a15.5 15.5 0 1 0 0 31a15.5 15.5 0 1 0 0-31z`;
})();

/**
 * The Opal UI logo: a thin opal ring with a soft wavy edge, filled with blended
 * colour. The waves slowly travel around the ring (the colours stay put);
 * pass `animated={false}` for a still mark. Reduced motion stops it too.
 */
export function OpalMark({ className = "", animated = true }: { className?: string; animated?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <linearGradient id={`${id}g`} x1="0" y1="6" x2="0" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity=".8" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <path d={RING} fillRule="evenodd" />
        </clipPath>
      </defs>
      <g className={animated ? "op-logo-spin" : undefined}>
        <g clipPath={`url(#${id}c)`}>
          <g className={animated ? "op-logo-counter" : undefined}>
            <rect width="64" height="64" fill="#b8aefc" />
            <g filter={`url(#${id}b)`}>
              <circle cx="16" cy="16" r="16" fill="#7fe0d6" />
              <circle cx="50" cy="18" r="15" fill="#ffb3cc" />
              <circle cx="46" cy="50" r="16" fill="#8fd9ff" />
              <circle cx="14" cy="50" r="12" fill="#ffd0a8" />
              <circle cx="32" cy="32" r="8" fill="#c9c1ff" />
            </g>
            <path d="M0 0h64v22C46 14 18 14 0 22z" fill={`url(#${id}g)`} />
          </g>
        </g>
      </g>
      <path d="M12.27 24.82A21 21 0 0 1 24.13 12.53" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".9" />
    </svg>
  );
}
