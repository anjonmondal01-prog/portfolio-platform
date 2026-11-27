# Architecture

The application follows the seven layers in the supplied architecture diagram.

1. **Delivery:** Next.js production output, platform CDN/HTTPS, and `next.config.ts` security headers/CSP.
2. **Application:** App Router pages, server-side Payload reads, contact route handler, metadata, robots and sitemap.
3. **Design system:** shared CSS variables, semantic UI patterns, theme preference and the homepage-only curved glass navigation.
4. **Content:** Payload collections and globals backed by PostgreSQL, rich text/MDX, relationship fields, drafts, server access rules, and Zod contact validation.
5. **Visualization:** per-scene educational components, mathematical logic modules, WebGL quality selection, lazy scene loading and explanatory fallbacks.
6. **Services:** contact service, Turnstile verification, PostgreSQL rate limiting, Resend and S3-compatible media storage.
7. **Quality & operations:** npm scripts, Vitest and Playwright configuration, CI workflow, migration/setup guides and verification matrix.

The data diagram's core entities and named junction relationships are preserved. Profile, article, experiment, user, contact/social and site settings data are additional CMS features required by the written specification. Payload creates relational tables and foreign keys from collection relationships; generated SQL migrations must be reviewed and committed whenever the schema changes.

No existing website was supplied in the workspace, so there was no existing page design or 3D experience to preserve. New public page families use a restrained editorial/scientific style. The pronounced purple-black curved-glass treatment is scoped to the homepage navigation experience.
