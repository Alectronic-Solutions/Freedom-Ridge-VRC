import { Info, AlertTriangle, XCircle, CheckCircle2, AlertOctagon } from 'lucide-react';

export type AlertVariant = 'info' | 'warning' | 'error' | 'success' | 'emergency';

const icons = {
  info: Info,
  warning: AlertTriangle,
  error: XCircle,
  success: CheckCircle2,
  emergency: AlertOctagon,
} as const;

/**
 * USWDS-style alert box. Each variant has its own icon shape as well as its
 * own colour, and the heading states what happened, so the meaning never
 * rests on colour alone (WCAG 1.4.1).
 *
 * `role` is opt-in. A static notice rendered with the page needs no live
 * region; pass role="alert" only for something that appears in response to
 * an action (a form error summary) and role="status" for a quiet update.
 */
export default function Alert({
  variant = 'info',
  heading,
  headingLevel = 2,
  children,
  role,
  slim = false,
  id,
  tabIndex,
  className,
}: {
  variant?: AlertVariant;
  heading?: React.ReactNode;
  headingLevel?: 2 | 3 | 4;
  children?: React.ReactNode;
  role?: 'alert' | 'status';
  slim?: boolean;
  id?: string;
  tabIndex?: number;
  className?: string;
}) {
  const Icon = icons[variant];
  const H = `h${headingLevel}` as 'h2' | 'h3' | 'h4';
  return (
    <div
      id={id}
      role={role}
      tabIndex={tabIndex}
      className={['alert', `alert-${variant}`, slim ? 'alert-slim' : '', className ?? ''].filter(Boolean).join(' ')}
    >
      <Icon className="alert-icon" size={slim ? 20 : 24} aria-hidden="true" />
      <div className="alert-body">
        {heading && <H className="alert-heading">{heading}</H>}
        {children && <div className="alert-text">{children}</div>}
      </div>
    </div>
  );
}
