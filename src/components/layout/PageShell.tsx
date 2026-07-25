import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FadeInit from '@/components/ui/FadeInit';

/** Wraps a page with the navbar, a landmarked <main>, footer, and scroll reveal. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <FadeInit />
    </>
  );
}
