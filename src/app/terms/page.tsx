import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import Prose from '@/components/sections/Prose';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The terms that govern use of the Freedom Ridge Veterans Resource Center website.',
  alternates: { canonical: '/terms/' },
};

export default function TermsPage() {
  return (
    <PageShell>
      <PageHero
        label="Terms"
        title="Terms of use"
        intro="The basics of using this website. Plain language, no fine-print traps."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Terms', href: '/terms/' }]}
        image="/images/legal-hero-flag.webp"
      />
      <Prose>
        <p><strong>Last updated: July 2026.</strong> This is a demonstration website created for portfolio purposes.</p>

        <h2>Acceptance of terms</h2>
        <p>
          By using this website, you agree to these terms. If you do not agree, please do not use the site.
        </p>

        <h2>Informational purpose</h2>
        <p>
          Content on this site is provided for general informational purposes and does not constitute legal, medical,
          financial, or benefits advice. For advice about your specific situation, please contact our team directly or a
          qualified professional.
        </p>

        <h2>No emergency service</h2>
        <p>
          This website is not monitored around the clock and is not a substitute for emergency services. If you are in
          crisis, call the Veterans Crisis Line at 988 and press 1, text 838255, or dial 911.
        </p>

        <h2>External links</h2>
        <p>
          We link to third-party resources we believe are trustworthy, but we do not control and are not responsible for
          their content or availability.
        </p>

        <h2>Changes</h2>
        <p>
          We may update these terms from time to time. Continued use of the site after changes means you accept the updated
          terms.
        </p>

        <h2>Contact</h2>
        <ul>
          <li>Phone: <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a></li>
          <li>Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
        </ul>
      </Prose>
    </PageShell>
  );
}
