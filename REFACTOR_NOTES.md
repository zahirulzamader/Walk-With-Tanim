# Refactoring notes

- Moved the homepage, root layout and global stylesheet into `app/`, where the Next.js App Router expects them.
- Added `tsconfig.json` with the `@/*` import alias used by the source files.
- Rewrote README with four easy sections: Website structure, CSS, Development logic and Backend.
- Removed the hard-coded admin passcode fallback. Set `JOURNAL_PASSCODE` in `.env` and Vercel before using admin login.
- Stopped ignoring `prisma/migrations/`, so future database migrations can be committed.

No portfolio content, photos, page sections, API routes or database schema were intentionally removed.

Validation note: this archive has been structurally reorganized, but dependency installation, linting and a production build have not been run in this environment. Run `npm install`, `npm run lint` and `npm run build` before deploying.
