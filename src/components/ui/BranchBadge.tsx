import type { BranchKey } from '@/lib/siteConfig';

/**
 * Service-branch medallion for a testimonial. Each branch gets its own
 * hand-drawn symbol (star, anchor, wings, etc.) rather than a traced copy
 * of the official government seal — those emblems (esp. the Marine Corps
 * eagle-globe-anchor) are protected under federal statute and reproducing
 * them exactly could misread as a claim of military endorsement.
 *
 * The branch arrives as an explicit key from siteConfig rather than being
 * pattern-matched out of the role text. Regexes over the prose worked only in
 * English: the Spanish roles read "Ejército", "Marina", and "Fuerza Aérea", so
 * three of four Spanish testimonials silently fell back to the generic emblem.
 *
 * Ink is var(--branch-ink), NOT var(--flag-navy). On the dark theme flag-navy
 * (#0E1830) sits on a bg-card of #1B2A48, which is about 1.3:1 and effectively
 * invisible; --branch-ink flips to cream there. See globals.css.
 */

/* Symbols drawn on a shared 48x48 grid, centered on (24,24). */
function BranchSymbol({ symbolKey }: { symbolKey: BranchKey }) {
  switch (symbolKey) {
    case 'army':
      return (
        <path
          d="M24 10.5 27 19.5 36.5 19.5 28.8 25 31.8 34 24 28.4 16.2 34 19.2 25 11.5 19.5 21 19.5Z"
          fill="var(--branch-ink)"
        />
      );
    case 'navy':
      return (
        <g fill="none" stroke="var(--branch-ink)" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="24" cy="14.5" r="3" fill="var(--branch-ink)" stroke="none" />
          <path d="M24 17.5V33" />
          <path d="M17 22h14" />
          <path d="M14 27c1 4.2 5 7.4 10 7.4s9-3.2 10-7.4" />
          <path d="M14 27l2.6-2.4M34 27l-2.6-2.4" />
        </g>
      );
    case 'usmc':
      return (
        <g fill="none" stroke="var(--branch-ink)" strokeWidth="2" strokeLinecap="round">
          <circle cx="24" cy="24" r="9" />
          <path d="M15.5 24h17M24 15v18" opacity="0.6" />
          <path d="M18 18c3 3 9 3 12 0M18 30c3-3 9-3 12 0" opacity="0.6" />
          <path d="M24 9.5V15M20 12l1.6 3M28 12l-1.6 3" strokeWidth="2.4" />
          <path d="M24 33v4.5M24 41l-3-3.5M24 41l3-3.5" strokeWidth="2.4" />
        </g>
      );
    case 'usaf':
      return (
        <g fill="var(--branch-ink)">
          <path d="M24 20a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z" />
          <path d="M22 23 6 20l2 3.4L2 26l7 2-2.6 3 8.6-1.2L22 25Z" />
          <path d="M26 23l16-3-2 3.4L46 26l-7 2 2.6 3-8.6-1.2L26 25Z" />
        </g>
      );
    case 'ussf':
      return (
        <g>
          <path d="M24 11 35 35H13Z" fill="none" stroke="var(--branch-ink)" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M24 18.5 26.4 24.5 32.8 25 27.9 28.9 29.4 35 24 31.4 18.6 35 20.1 28.9 15.2 25 21.6 24.5Z" fill="var(--accent-500)" />
        </g>
      );
    case 'uscg':
      return (
        <g fill="none" stroke="var(--branch-ink)" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="24" cy="14.5" r="2.6" fill="var(--branch-ink)" stroke="none" />
          <path d="M24 17V31" />
          <path d="M18 21h12" />
          <path d="M15.5 25.5c1 3.8 4.4 6.6 8.5 6.6s7.5-2.8 8.5-6.6" />
          <path d="M12 35 36 13" stroke="var(--accent-500)" strokeWidth="3" />
        </g>
      );
    case 'guard':
      return (
        <g fill="none" stroke="var(--branch-ink)" strokeWidth="2" strokeLinecap="round">
          <path d="M12 24c2-6 6-10 12-10s10 4 12 10c-2 6-6 10-12 10s-10-4-12-10Z" opacity="0.55" />
          <path
            d="M24 16 26.2 21.4 32 22 27.6 25.7 29 31.4 24 28.2 19 31.4 20.4 25.7 16 22 21.8 21.4Z"
            fill="var(--accent-500)"
            stroke="none"
          />
        </g>
      );
    default:
      return (
        <path
          d="M24 14 26.3 19.6 32.3 20.2 27.8 24.1 29.2 30 24 26.7 18.8 30 20.2 24.1 15.7 20.2 21.7 19.6Z"
          fill="var(--branch-ink)"
        />
      );
  }
}

/** Short letters under each medallion. Abbreviations, not translated prose. */
const ABBR: Record<BranchKey, string> = {
  army: 'ARMY',
  usmc: 'USMC',
  navy: 'NAVY',
  usaf: 'USAF',
  ussf: 'USSF',
  uscg: 'USCG',
  guard: 'GUARD',
  default: 'VET',
};

export function BranchBadge({
  branch,
  label,
  size = 56,
}: {
  branch: BranchKey;
  /** Already-localized accessible name, e.g. "U.S. Army emblem". */
  label: string;
  size?: number;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}
    >
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="var(--bg-card)" stroke="var(--branch-ink)" strokeWidth="1.6" />
        <circle cx="24" cy="24" r="18.5" fill="none" stroke="var(--accent-500)" strokeWidth="1.2" />
        <BranchSymbol symbolKey={branch} />
      </svg>
      <span
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: '0.08em',
          color: 'var(--accent-500)',
        }}
      >
        {ABBR[branch]}
      </span>
    </div>
  );
}
