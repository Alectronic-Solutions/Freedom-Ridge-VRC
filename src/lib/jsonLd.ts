/**
 * Serialize structured data for injection into a <script type="application/ld+json">.
 *
 * JSON.stringify does not escape `<`, so a string containing `</script>` would
 * close the block early and everything after it would be parsed as HTML. All of
 * our schema data is build-time constant from siteConfig, so this is
 * defense-in-depth rather than a live hole, but it costs nothing and means a
 * future copy edit can never turn into markup injection.
 */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}
