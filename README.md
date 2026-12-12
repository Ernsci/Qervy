# StudyFlow Website

Static download site for StudyFlow (`flow.itsazstudio.xyz`).

## Stack
- Vite + React + TypeScript + Tailwind v4
- Static build (`dist/`)

## Local dev
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Cloudflare Pages
- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `website` (if deploying from the AzStudioApp repo)

Set the custom domain to `flow.itsazstudio.xyz` in Cloudflare Pages.

## Environment variables (Cloudflare Pages)
Set these in Cloudflare Pages (Build & deployments → Environment variables):

- `VITE_DOWNLOAD_URL` (or `DOWNLOAD_URL`) = latest StudyFlow APK/build URL (default: GitHub Releases latest `StudyFlow.apk`)
- `VITE_VERSION` (or `VERSION`) = latest version (e.g. `1.0.5`)

Both name forms work (vite config maps them). Values are injected at build time — after changing them, trigger a redeploy in Cloudflare Pages.

Local fallback defaults exist in `src/App.tsx`; see `.env.example` for local dev.

> Note: don’t put real secrets in `VITE_*`/client env vars — they end up in the public JS bundle. The download URL and version are safe.
