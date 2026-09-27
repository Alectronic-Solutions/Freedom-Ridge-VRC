'use client';

import { useEffect, useState } from 'react';
import Alert from '@/components/ui/Alert';

/**
 * Site-wide "office closed" notice. The closure and its wording are resolved
 * at build time (upcomingClosure in src/lib/content.ts) and rendered into the
 * static HTML. The only thing this client wrapper does is hide the notice once
 * the closure date has passed, because the weekly rebuild can otherwise leave
 * a "closed Monday" alert up until the following Monday. It never computes a
 * date to show, so the build-date rule in CLAUDE.md still holds.
 */
export default function ClosureAlert({
  date,
  heading,
  body,
}: {
  /** ISO date of the closure (YYYY-MM-DD). */
  date: string;
  heading: string;
  body: React.ReactNode;
}) {
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    setExpired(today > date);
  }, [date]);

  if (expired) return null;

  return (
    <div className="site-alert-wrap">
      <div className="section-inner">
        <Alert variant="info" slim heading={heading} headingLevel={2}>
          {body}
        </Alert>
      </div>
    </div>
  );
}
