# File upload safety

Uploaded study materials are untrusted input.

## Validation
- Allow only formats the extraction pipeline supports.
- Check file size before reading the entire payload into memory.
- Do not trust the browser-provided MIME type alone; inspect the file signature where feasible.
- Generate server-side storage names instead of trusting user-supplied paths.
- Store uploads outside publicly served directories.
- Apply per-user quotas and request rate limits.

## Processing
Run parsers with bounded resource use. Handle malformed, encrypted, empty, and unexpectedly large files gracefully. Never execute uploaded files.

## Privacy
Enforce ownership checks on download, retrieval, and deletion. Remove temporary files after processing and document the retention behavior for stored uploads.