# YouClone — minimal YouTube-like clone

This is a small demo project: an Express backend serving a static frontend. It stores video metadata in a simple JSON file (`db.json`). Intended as a starting point for learning and extension.

Features
- List videos (GET /api/videos)
- View single video metadata (GET /api/videos/:id)
- Add video metadata (POST /api/videos)
- Static frontend (`/public`) with a tiny SPA to browse and add videos

Quick start

1. Install dependencies

```bash
cd '/Users/neil/Desktop/Youtube Clone'
npm install
```

2. Start server

```bash
node server.js
```

3. Open http://localhost:4000 in your browser

Notes & next steps
- This uses a JSON file for storage — migrate to a real DB (SQLite/Postgres) before production.
- Add file uploads and a streaming solution for actual videos (e.g., S3 + CloudFront).
- Add authentication for uploading and editing.
- Add pagination, comments, likes, and video processing (thumbnails, transcoding).

Security
- Do not expose `db.json` in production and validate inputs carefully.

Enjoy and tell me what feature you want next!
