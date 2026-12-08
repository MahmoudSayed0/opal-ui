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

/**
 * The Opal UI logo: a soft, hand polished opal O filled with blended colour,
 * with a glossy top light and a highlight that follows the ring.
 */
export function OpalMark({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <linearGradient id={`${id}g`} x1="0" y1="8" x2="0" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <path
            d="M33 8c14 0 24 10 24 23 0 14-11 25-26 25C18 56 7 46 7 33 7 19 19 8 33 8zm-1 13c-6.5 0-11 5-11 11.3 0 6.1 4.6 10.7 10.8 10.7 6.5 0 11.2-4.9 11.2-11.2C43 25.6 38.4 21 32 21z"
            fillRule="evenodd"
          />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect width="64" height="64" fill="#b8aefc" />
        <g filter={`url(#${id}b)`}>
          <circle cx="16" cy="16" r="16" fill="#7fe0d6" />
          <circle cx="50" cy="18" r="15" fill="#ffb3cc" />
          <circle cx="46" cy="50" r="16" fill="#8fd9ff" />
          <circle cx="14" cy="50" r="12" fill="#ffd0a8" />
          <circle cx="32" cy="32" r="8" fill="#c9c1ff" />
        </g>
        <path d="M4 4h56v20C46 16 18 16 4 24z" fill={`url(#${id}g)`} />
      </g>
      <path d="M14.15 25.5A19 19 0 0 1 26.13 13.93" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" opacity=".9" />
    </svg>
  );
}
