import {
  FileText,
  Home,
  Briefcase,
  HeartPulse,
  ShieldCheck,
  Users,
  Lock,
  Handshake,
  HeartHandshake,
  Clock,
  Building2,
  type LucideIcon,
} from 'lucide-react';

export const iconMap: Record<string, LucideIcon> = {
  FileText,
  Home,
  Briefcase,
  HeartPulse,
  ShieldCheck,
  Users,
  Lock,
  Handshake,
  HeartHandshake,
  Clock,
  Building2,
};

export function Icon({ name, size = 24 }: { name: string; size?: number }) {
  const Cmp = iconMap[name] ?? FileText;
  return <Cmp size={size} aria-hidden="true" />;
}
