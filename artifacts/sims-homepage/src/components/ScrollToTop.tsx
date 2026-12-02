import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'wouter';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Resets window scroll on route pathname changes (SPA navigation).
 * Preserves in-page hash targets (e.g. /#programs) when a hash is present.
 */
export function ScrollToTop() {
  const [pathname] = useLocation();
  const isInitialMount = useRef(true);

  useIsomorphicLayoutEffect(() => {
    const hash = window.location.hash;

    if (hash.length > 1) {
      const id = decodeURIComponent(hash.slice(1));
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
        isInitialMount.current = false;
        return;
      }
    }

    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    // Instant jump — overrides html { scroll-behavior: smooth } for route changes.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
