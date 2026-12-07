/**
 * Permanent (301) redirects for documentation URLs that no longer exist.
 *
 * Why these exist: the data-table docs used to have one page per feature
 * (power-search, column-filter, ...). They were consolidated into a single
 * long page per locale (`/docs/components/data-table/` and
 * `/pt/docs/components/data-table/`), but Google still had the old
 * sub-routes, which started returning 404 ("Not found (404)" in Google
 * Search Console, Dec 2026). These redirects send visitors — and Google —
 * to the page that replaced them.
 *
 * Only the `power-search` sub-route has a matching section anchor on the
 * parent page (`id="power-search"` in the component doc view), so only it
 * redirects to an anchor. The remaining sub-routes have no matching
 * section and redirect to the parent page itself.
 *
 * `/changelog` has no changelog content anywhere in the repo (no
 * CHANGELOG.md, no GitHub releases, no changelog page), so it redirects
 * to the docs home, the closest sensible target. The Badge "As Link" code
 * example links to `/changelog`; that link now resolves via this redirect.
 *
 * Deliberately NOT redirected: `/r/` and `/r/{name}.json`. They are not
 * real pages — `/r/<name>.json` is the shadcn registry endpoint (real
 * files live in `public/r/`) and `{name}` is only a placeholder in the
 * documented registry URL template (`components.json` examples,
 * `llms.txt`). A 404 is the correct answer for them, and they are not
 * listed in the sitemap, so Google will drop them on its own.
 */

const PARENT_EN = "/docs/components/data-table/";
const PARENT_PT = "/pt/docs/components/data-table/";

// Sub-routes without a matching section anchor on the parent page.
const EN_PLAIN_SUBROUTES = [
  "locale",
  "column-filter",
  "export-utils",
  "persistence",
] as const;

const PT_PLAIN_SUBROUTES = [
  "header-cell",
  "column-filter",
  "bulk-bar",
  "toolbar-controls",
  "pagination",
  "export-utils",
  "persistence",
  "locale",
  "filter-utils",
  "types",
] as const;

function buildRedirects(): Readonly<Record<string, string>> {
  const redirects: Record<string, string> = {};

  for (const sub of EN_PLAIN_SUBROUTES) {
    redirects[`/docs/components/data-table/${sub}`] = PARENT_EN;
  }
  for (const sub of PT_PLAIN_SUBROUTES) {
    redirects[`/pt/docs/components/data-table/${sub}`] = PARENT_PT;
  }

  // power-search is the only sub-route with a matching section anchor.
  redirects["/docs/components/data-table/power-search"] =
    `${PARENT_EN}#power-search`;
  redirects["/pt/docs/components/data-table/power-search"] =
    `${PARENT_PT}#power-search`;

  // No changelog content exists in the repo; send readers to the docs home.
  redirects["/changelog"] = "/docs/";

  return redirects;
}

export const REDIRECTS = buildRedirects();

/**
 * Returns the redirect target for a request path, or `undefined` when the
 * path should be served normally. Matches with or without a trailing slash.
 */
export function resolveRedirect(pathname: string): string | undefined {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;
  return REDIRECTS[normalized];
}
