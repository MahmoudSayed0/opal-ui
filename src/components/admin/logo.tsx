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
 * The Opal UI logo, "play of colour": a dark tile holding a glowing O filled
 * with soft colour fields, like the flash inside a real opal.
 */
export function OpalMark({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <clipPath id={`${id}o`}>
          <path d="M32 12a20 20 0 1 1 0 40a20 20 0 1 1 0-40zm0 10a10 10 0 1 0 0 20a10 10 0 1 0 0-20z" fillRule="evenodd" />
        </clipPath>
        <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="18" fill="#1d1b2e" />
      <g clipPath={`url(#${id}o)`}>
        <rect width="64" height="64" fill="#a99ff8" />
        <g filter={`url(#${id}b)`}>
          <circle cx="18" cy="20" r="12" fill="#7fe0d6" />
          <circle cx="46" cy="24" r="11" fill="#ffb3cc" />
          <circle cx="40" cy="48" r="12" fill="#8fd9ff" />
          <circle cx="20" cy="46" r="9" fill="#ffd0a8" />
        </g>
      </g>
      <path d="M20 22a16 16 0 0 1 14-8" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".85" />
    </svg>
  );
}
