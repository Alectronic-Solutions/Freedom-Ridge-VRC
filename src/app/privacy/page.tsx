import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import Prose from '@/components/sections/Prose';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Freedom Ridge Veterans Resource Center collects, uses, and protects your information. Your trust and confidentiality come first.',
  alternates: { canonical: '/privacy/' },
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <PageHero
        label="Privacy"
        title="Privacy policy"
        intro="Your story is yours. This policy explains what we collect, why, and how we protect it."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Privacy', href: '/privacy/' }]}
        image="/images/legal-hero-flag.webp"
      />
      <Prose>
        <p><strong>Last updated: July 2026.</strong> This is a demonstration website. The policy below illustrates the kind of privacy commitment a real veterans resource center would publish.</p>

        <h2>Information we collect</h2>
        <p>
          When you contact us through this site, we collect only the information you choose to provide, such as your name,
          email, phone number, and the details of your request. We do not sell or rent your personal information to anyone.
        </p>

        <h2>How we use your information</h2>
        <ul>
          <li>To respond to your request and coordinate the services you ask for.</li>
          <li>To follow up on your progress and check in on your wellbeing.</li>
          <li>To improve our programs in aggregate, using de-identified information.</li>
        </ul>

        <h2>Confidentiality</h2>
        <p>
          Information you share with our benefits, housing, employment, and counseling teams is kept confidential and shared
          only as needed to deliver services, with your consent, or as required by law.
        </p>

        <h2>Cookies and analytics</h2>
        <p>
          This site uses minimal storage in your browser to remember your theme preference and whether you have dismissed the
          crisis line banner. It does not use tracking cookies to build a profile of you.
        </p>

        <h2>Your choices</h2>
        <p>
          You may request access to, correction of, or deletion of the personal information you have shared with us at any
          time by contacting us using the details below.
        </p>

        <h2>Contact</h2>
        <ul>
          <li>Phone: <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a></li>
          <li>Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
          <li>Mail: {siteConfig.address.full}</li>
        </ul>
      </Prose>
    </PageShell>
  );
}
