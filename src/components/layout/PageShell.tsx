import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FadeInit from '@/components/ui/FadeInit';

/** Wraps a page with the navbar, a landmarked <main>, footer, and scroll reveal. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {/* tabIndex={-1} so the skip link actually moves focus here. Without it,
          browsers differ: some move focus, some only scroll, which leaves a
          keyboard user's focus stranded back in the navbar. */}
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
      <FadeInit />
    </>
  );
}
