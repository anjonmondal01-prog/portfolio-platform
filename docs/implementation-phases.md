# Implementation and release gates

1. Architecture/schema: review seven layers and ER model; generate and inspect migrations.
2. Design: inspect both themes, sidebar, keyboard operation and all target viewport sizes.
3. Foundation: lint, typecheck, and build the application against configured PostgreSQL.
4. CMS: verify create/read/update/delete, authorization, server validation, relationships, media, publish/unpublish and public rendering for every collection.
5. Public routes: verify every required route with actual published/draft content and empty/error cases.
6. Visualizations: test scientific calculations, controls, reduced motion, quality tiers and fallback behavior.
7. Security/SEO: test contact abuse controls, headers, metadata, sitemap and structured data.
8. Regression: run lint, typecheck, relevant unit/integration/E2E tests, build, accessibility checks and UI inspection. Do not proceed past critical failures.
9. Delivery: update the traceability matrix and report exactly what executed and what awaits external configuration.

The current automated check set is a starter. Before production release it must be expanded to cover every route and CMS workflow in the traceability matrix.
