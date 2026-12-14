# Walk With Tanim

Personal travel portfolio built with Next.js. The project is ready for GitHub and Vercel; no manual HTML build or custom server is needed.

Live site: https://walkwithtanim.vercel.app/

## The few files you need to know

- `app/page.tsx` — homepage section order.
- `app/components/` — the visible site sections (hero, about, journey, skills, gallery, journal, and more).
- `app/globals.css` — shared styles and theme.
- `lib/content/defaults.ts` — default text, language levels, destinations, and other portfolio content.
- `app/admin/` — private content editor at `/admin`.
- `app/api/` — backend endpoints required by Next.js for login, content, journal, and forms.
- `lib/` and `prisma/` — database, authentication, and optional image-storage helpers.
- `public/` — images and other static files.

The folders under `app/` are part of Next.js routing conventions. Keeping them in place lets Vercel build the site automatically; you can edit the text and site sections through `/admin` instead of moving code between files.

## Upload to GitHub and deploy on Vercel

1. Create a GitHub repository and upload the contents of this project folder.
2. Do not upload `.env.local`, `.env` files with real values, `node_modules/`, or `.next/`. They are excluded by `.gitignore`.
3. In Vercel, choose **Add New → Project**, import your GitHub repository, and deploy it. Keep the detected Next.js framework and default build settings.
4. In the Vercel project’s **Settings → Environment Variables**, add:
   - `DATABASE_URL` — a PostgreSQL connection string. Required for saved section edits and journal entries.
   - `JOURNAL_PASSCODE` — choose the private password used to sign in at `/admin`.
5. Before using the editor, create the database tables once from your computer, with `DATABASE_URL` set to the same database:

   ```powershell
   corepack yarn install
   corepack yarn prisma db push
   ```

6. Redeploy on Vercel. Open `https://your-site.vercel.app/admin` to sign in and edit sections. One login gives access to all sections.

Image uploads through the editor are optional and need AWS S3 settings (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `AWS_BUCKET_NAME`, and optionally `AWS_FOLDER_PREFIX`). Without these, use an existing image URL instead. Email notification variables are also optional.

## Run it on your computer

Requires Node.js 20.9 or newer and Corepack (included with Node.js).

```powershell
Copy-Item .env.example .env.local
corepack yarn install
corepack yarn dev
```

Set `DATABASE_URL` and `JOURNAL_PASSCODE` in `.env.local` before using the editor. If setting up a new local database, run `corepack yarn prisma db push` after configuring `DATABASE_URL`. Then open http://localhost:3000.

## Where to make common edits

- Change default text or destinations: `lib/content/defaults.ts`, or sign in at `/admin` to edit and save them in the database.
- Change a section’s layout: its component in `app/components/`.
- Change colors and styling: `app/globals.css`.
- Add or change server endpoints: `app/api/`.

Never commit passwords, database URLs, or AWS credentials. Use `.env.local` locally and Vercel Environment Variables when deployed.
