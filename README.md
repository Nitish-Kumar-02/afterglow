# Afterglow
Local development video platform using Next.js, Prisma, PostgreSQL, Redis and MinIO.

## Windows quick start
Keep existing Docker containers running. Extract this ZIP into a NEW folder; do not replace the existing Docker project. Open PowerShell in the extracted folder and run `powershell -ExecutionPolicy Bypass -File .\setup.ps1`. Open http://localhost:3000 when Next prints Ready. Register an account and upload a small MP4 or WebM. Subsequent starts: `npm.cmd run dev`.

The .env.example matches the database and storage credentials shown in your existing compose configuration. If different, edit .env locally. Node 22 or 24 LTS is recommended for compatibility. Do not commit .env. The script creates a random signing secret and initializes the schema using Prisma db push; use only a development database. It does not change Docker Compose.

## Features
Accounts, password hashing, signed session cookies, upload and private MinIO objects with temporary playback URLs, search, category filters, trending by views, comments, likes, following feed, channel video lists, creator upload list, Redis view deduplication, responsive interface. Empty feed until real videos are uploaded. Browser-compatible MP4/WebM only; no transcoding or adaptive streaming. Uploads buffered in memory, maximum 100 MB; framework limits may also apply. No production moderation, email verification, rate limiting, password recovery, advanced analytics, or personalized recommendation engine. This is a local development MVP, not a production-ready YouTube replacement. Do not expose it publicly with default database/storage credentials. Restrict Docker database and Redis ports to localhost.

## Troubleshooting
If Prisma cannot connect, verify existing Docker containers with `docker ps`. If MinIO playback fails, check that http://localhost:9000 is reachable and the afterglow bucket exists. If port 3000 is occupied, Next may choose another port. If npm fails on your Node version, install Node 22 or 24 LTS. Use `npm.cmd` rather than npm.ps1 if PowerShell blocks scripts.

## Verification
Source was generated in an offline environment; dependencies, build and end-to-end integration have not been executed here. Run `npm.cmd run build` after setup to check compilation. Test registration, upload, playback, likes, comments and following with two local accounts.
