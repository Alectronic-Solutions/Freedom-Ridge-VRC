'use client';

import { useFadeIn } from '@/lib/useFadeIn';

/** Mount once per page to reveal `.fade-section` elements on scroll. Renders nothing. */
export default function FadeInit() {
  useFadeIn();
  return null;
}
