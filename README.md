# LaraLand 🌈

A tiny, cheerful touch-first game site for Lara. Built with Next.js 16 (App Router),
React 19, TypeScript, and Tailwind CSS v4. No database, no auth — just happy games.

## Games
- **Catch!** (`/games/catch`) — swipe left/right to move the basket and catch falling friends.
- **Pop!** (`/games/pop`) — poke the floaty balloons to pop them.
- **Sort!** (`/games/sort`) — drag each shape into its matching outline.

All games are finger/touch friendly (pointer events), with large tap targets, a
sound toggle, and confetti celebrations. Works in portrait on a phone.

## Local development
```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

## Deploy (Coolify on Hetzner VPS)
1. Push this repo to GitHub and merge to `main` (your existing hook auto-redeploys).
2. In Coolify create a new application from the GitHub repo:
   - **Build pack:** `Dockerfile`
   - **Port:** `3000`
   - **Domain:** `ll.qcfailed.com` (Coolify handles SSL)
3. The `Dockerfile` builds the Next.js standalone output and serves it on port 3000.
   No environment variables are required.
