export const UNLISTED_BLOG_SLUGS = new Set([
  'bsc-nursing-gnm-fee-structure-dehradun-2026-27',
]);

/** Hide footer / in-article links that point at unpublished or unlisted blog URLs. */
export function isPublicSiteHref(href: string): boolean {
  if (!href.startsWith('/blog/')) return true;
  const slug = href.slice('/blog/'.length).split(/[?#]/)[0];
  if (!slug) return true;
  return !UNLISTED_BLOG_SLUGS.has(slug);
}
