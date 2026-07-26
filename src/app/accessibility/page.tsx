import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import Prose from '@/components/sections/Prose';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Accessibility Statement',
  description:
    'Freedom Ridge Veterans Resource Center is committed to WCAG 2.1 AA accessibility for all veterans. Read our conformance commitment and how to report a barrier.',
  alternates: { canonical: '/accessibility/' },
};

export default function AccessibilityPage() {
  return (
    <PageShell>
      <PageHero
        label="Accessibility"
        title="Accessibility statement"
        intro="Access is part of respect. We are committed to making this website usable by every veteran, including those who use assistive technology."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Accessibility', href: '/accessibility/' }]}
        image="/images/legal-hero-flag.webp"
      />
      <Prose>
        <p><strong>Last updated: July 2026.</strong></p>

        <h2>Our commitment</h2>
        <p>
          {siteConfig.name} is committed to ensuring digital accessibility for people with disabilities. We are continually
          improving the user experience for everyone and applying the relevant accessibility standards.
        </p>

        <h2>Conformance status</h2>
        <p>
          This website is designed to conform to the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA. These
          guidelines explain how to make web content more accessible for people with a wide range of disabilities,
          including visual, auditory, physical, speech, cognitive, and neurological disabilities.
        </p>

        <h2>Measures we take</h2>
        <ul>
          <li>Semantic HTML landmarks and a logical heading structure on every page.</li>
          <li>A visible skip-to-content link for keyboard users.</li>
          <li>Full keyboard operability, with a clearly visible focus indicator on all interactive elements.</li>
          <li>Color contrast that meets or exceeds WCAG AA ratios in both light and dark themes.</li>
          <li>Text alternatives for meaningful images and icons; decorative graphics are hidden from screen readers.</li>
          <li>Form fields with clear labels, helpful hints, and error messages that do not rely on color alone.</li>
          <li>Respect for the &ldquo;reduce motion&rdquo; setting, which calms or disables animation.</li>
          <li>Responsive layouts that reflow to a single column and support zoom up to 200 percent.</li>
        </ul>

        <h2>Compatibility</h2>
        <p>
          This site is designed to work with recent versions of major browsers (Chrome, Edge, Firefox, and Safari) and with
          common assistive technologies, including screen readers such as NVDA, JAWS, and VoiceOver.
        </p>

        <h2>Known limitations</h2>
        <p>
          Despite our best efforts, some content may not yet be fully accessible. We review the site regularly and welcome
          your feedback so we can prioritize fixes.
        </p>

        <h2>Report a barrier or request help</h2>
        <p>
          If you encounter an accessibility barrier, or need information from this site in an alternative format, please
          tell us. We aim to respond within two business days.
        </p>
        <ul>
          <li>Phone: <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a></li>
          <li>Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
          <li>Mail: {siteConfig.address.full}</li>
        </ul>
        <p>
          This statement reflects our commitment to accessibility as a demonstration site and will be reviewed and updated
          as the site evolves.
        </p>
      </Prose>
    </PageShell>
  );
}
