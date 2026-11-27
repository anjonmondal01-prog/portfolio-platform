# Media storage

Payload's Media collection accepts JPEG, PNG, WebP, AVIF, GIF, PDF, MP4, and WebM, limits files to 25 MB, and stores alt text/caption/category metadata. Images can produce a 640×480 thumbnail. The Payload S3 storage adapter targets AWS S3 or another S3-compatible provider such as Cloudflare R2.

For production set `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`, and `S3_SECRET_ACCESS_KEY`. R2 uses `S3_REGION=auto`, the S3 API endpoint, and path-style requests. Keep the bucket private and serve through Payload's access-controlled media route unless the access implications of a public CDN are explicitly accepted. The app does not embed provider credentials.

Without complete S3 settings, local development uses Payload's local filesystem storage. This is an actual local adapter for development, not production object storage. Production upload, download permissions, CORS, preview, and deletion must be exercised against the chosen account before the media requirement is marked verified.
