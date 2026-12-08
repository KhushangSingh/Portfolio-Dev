import { siGeeksforgeeks, siUdemy } from 'simple-icons';

/**
 * Shared company and certificate provider brand logos rendered crisply across
 * Experience, Credentials and modal headers.
 */
export function BrandLogo({ brand, className = 'h-7 w-7' }) {
  if (brand === 'aws') {
    return (
      <svg
        viewBox="0 0 40 24"
        className={`h-8 w-12 shrink-0 text-[var(--ink)] ${className}`}
        aria-hidden="true"
      >
        <text
          x="20"
          y="12.5"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="Inter, sans-serif"
          fontWeight="800"
          fontSize="12.5"
          letterSpacing="-0.4"
        >
          aws
        </text>
        <path
          fill="#FF9900"
          d="M7 16.5c6.5 3.6 18.8 3.7 25.5.2.6-.3.2-1-.4-.8-6.4 2.6-17.8 2.5-24.4-.5-.7-.3-1.3.7-.7 1.1zm26.3-1.4c-.4-.5-2.6-.2-3.6-.1-.3 0-.3-.2-.1-.4 1.7-1.2 4.6-.9 4.9-.5.3.4-.1 3.3-1.7 4.7-.2.2-.5.1-.4-.2.4-.9 1.2-3 .9-3.5z"
        />
      </svg>
    );
  }

  if (brand === 'udemy') {
    return (
      <svg viewBox="0 0 24 24" className={`h-8 w-8 shrink-0 ${className}`} aria-hidden="true">
        <path fill={`#${siUdemy.hex}`} d={siUdemy.path} />
      </svg>
    );
  }

  if (brand === 'google') {
    return (
      <svg viewBox="0 0 24 24" className={`h-8 w-8 shrink-0 ${className}`} aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.8c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
        />
      </svg>
    );
  }

  if (brand === 'geeksforgeeks') {
    return (
      <span className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] ${className}`}>
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" aria-hidden="true">
          <path fill={`#${siGeeksforgeeks.hex}`} d={siGeeksforgeeks.path} />
        </svg>
      </span>
    );
  }

  if (brand === 'mponline') {
    return (
      <span className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-white px-2.5 py-1.5 ${className}`}>
        <img
          src="/images/logos/mponline.png"
          alt="MPOnline Limited"
          draggable={false}
          className="h-6 w-auto object-contain"
          loading="lazy"
        />
      </span>
    );
  }

  if (brand === 'vitb') {
    return (
      <span className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-white px-2.5 py-1.5 ${className}`}>
        <img
          src="/images/logos/vit-bhopal.png"
          alt="VIT Bhopal University"
          draggable={false}
          className="h-8 w-auto object-contain"
          loading="lazy"
        />
      </span>
    );
  }

  if (brand === 'evclub') {
    return (
      <span className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] ${className}`}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            fill="#10B981"
            d="M13.5 2L5 13.5h6l-1.5 8.5L19 10.5h-6L13.5 2z"
          />
        </svg>
      </span>
    );
  }

  return null;
}
