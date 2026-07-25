/**
 * Freedom Ridge VRC emblem: a heraldic shield carrying three service
 * stripes (rank chevrons) beneath a single star. Hand-built geometry.
 * Shield outline uses `currentColor` so it stays visible on parchment
 * (navy ink) and on the dark navy field (cream ink) alike.
 * Decorative when paired with visible text, so aria-hidden by default.
 */
export default function Logo({ size = 44 }: { size?: number }) {
  const w = Math.round((size * 46) / 52);
  return (
    <svg
      width={w}
      height={size}
      viewBox="0 0 46 52"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Shield body */}
      <path
        d="M23 1.5 3 7v18.5C3 38 11.6 46.6 23 50.5 34.4 46.6 43 38 43 25.5V7L23 1.5Z"
        fill="var(--bg-card)"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Star cresting the field */}
      <path
        d="M23 8.5l1.9 3.9 4.3.6-3.1 3 .74 4.3L23 22.3l-3.84 2-.74-4.3-3.1-3 4.3-.6L23 8.5Z"
        fill="var(--flag-red)"
      />
      {/* Three service stripes (chevrons) */}
      <g fill="var(--flag-red)">
        <path d="M11 30 23 25.4 35 30l0 3.1L23 28.5 11 33.1Z" />
        <path d="M11 35.4 23 30.8 35 35.4l0 3.1L23 33.9 11 38.5Z" />
        <path d="M11 40.8 23 36.2 35 40.8l0 3.1L23 39.3 11 43.9Z" />
      </g>
    </svg>
  );
}
