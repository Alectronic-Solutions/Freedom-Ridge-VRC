import type { CSSProperties } from 'react';
import type { SiteConfig } from '@/lib/siteConfig';

/**
 * The office address, allowed to wrap only between its parts. Left to the
 * browser it splits anywhere ("Suite 200, Sacramento, CA / 95814"). Each part
 * ("1450 Sample Address Drive", "Suite 200", "Sacramento, CA 95814") stays
 * whole. The block form puts the city line on its own line, like an envelope;
 * `inline` runs it into a sentence.
 */
export default function PostalAddress({
  address,
  inline = false,
  className,
  style,
}: {
  address: SiteConfig['address'];
  inline?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const streetParts = address.street.split(', ');
  const street = streetParts.map((part, i) => (
    <span key={part}>
      {i > 0 && ' '}
      <span className="nowrap">{part}{i < streetParts.length - 1 && ','}</span>
    </span>
  ));
  const cityLine = <span className="nowrap">{address.city}, {address.region} {address.postalCode}</span>;

  if (inline) {
    return <span className={className} style={style}>{street}, {cityLine}</span>;
  }
  return (
    <address className={className} style={style}>
      {street}
      <br />
      {cityLine}
    </address>
  );
}
