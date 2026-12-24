'use client';

import type { ReactNode } from 'react';

/**
 * Put this between a plain element and the page content passed into it.
 *
 * The React build inside Next 15 has a bug: if a plain element has to wait for its children while
 * the page hydrates, React retries it from the wrong place in the HTML and throws error 418. This
 * component does the waiting instead, and it has no HTML of its own to lose track of.
 * It can go once Next ships React 19.3 or later (facebook/react#35494).
 */
export function HydrationSlot({ children }: { children: ReactNode }) {
  return children;
}
