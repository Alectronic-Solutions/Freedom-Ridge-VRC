/**
 * The date every schedule resolves against.
 *
 * Evaluated once per build. Keep it out of client components: it must be a
 * single value baked into the exported HTML, not something the browser
 * recomputes, or hydration would disagree with the prerendered markup the
 * moment a visitor's clock crossed midnight relative to the build machine's.
 *
 * SITE_NOW pins it to a fixed instant, which is how the schedule tests and any
 * "what will the site look like in December" check stay reproducible.
 */
export const BUILD_DATE: Date = process.env.SITE_NOW ? new Date(process.env.SITE_NOW) : new Date();
