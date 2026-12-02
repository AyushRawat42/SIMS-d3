import { useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { cleanPathname } from '@/lib/seo/urls';

/**
 * Replaces head JSON-LD on client-side SPA route changes.
 * Prerendered HTML already injects the initial route's JSON-LD in <head>,
 * so we avoid bundling page-schemas/blog-posts/labs into the initial homepage JS.
 */
export function RouteJsonLd() {
  const [location] = useLocation();
  const isInitialMount = useRef(true);

  useEffect(() => {
    const clean = cleanPathname(location);
    if (isInitialMount.current) {
      isInitialMount.current = false;
      if (document.querySelector('script[data-seo-jsonld="1"]')) {
        return;
      }
    }

    let cancelled = false;
    Promise.all([import('@/lib/seo/page-schemas'), import('@/lib/seo/schema')]).then(
      ([{ schemasForPath }, { jsonLd }]) => {
        if (cancelled) return;
        document.querySelectorAll('script[data-seo-jsonld="1"]').forEach((node) => node.remove());
        for (const schema of schemasForPath(clean)) {
          const script = document.createElement('script');
          script.type = 'application/ld+json';
          script.dataset.seoJsonld = '1';
          script.text = jsonLd(schema);
          document.head.appendChild(script);
        }
      },
    );

    return () => {
      cancelled = true;
    };
  }, [location]);

  return null;
}
