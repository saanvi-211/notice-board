# Notice Board

A full CRUD Notice Board built with **Next.js (Pages Router)**, **Prisma**, and a hosted **MySQL** database, deployed on **Vercel**.

- Live app: `<add your Vercel URL here>`
- Repo: `<add your GitHub URL here>`

## Features

- List all notices as responsive cards (phone + desktop), each with **Edit** and **Delete** (delete asks for confirmation first).
- One shared form for **creating** and **editing** a notice, pre-filled with existing values when editing.
- Fields: `title`, `body`, `category` (Exam / Event / General), `priority` (Normal / Urgent), `publishDate`, and an optional `image` (see "Design decisions" below).
- **Urgent notices always sort above Normal notices**, done via Prisma's `orderBy` in the database query (not client-side sorting), with a visible red "Urgent" badge.
- All writes go through API routes under `pages/api/notices/`, with **server-side validation** independent of the browser.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14, Pages Router |
| ORM | Prisma |
| Database | MySQL-compatible, hosted (TiDB Cloud free tier) |
| Hosting | Vercel (Hobby/free tier) |
| Styling | Tailwind CSS |

## Project structure

```
pages/
  index.js                 # Notice list (getServerSideProps)
  notices/new.js            # Create form
  notices/[id]/edit.js      # Edit form (server-loaded notice)
  api/notices/index.js      # GET (list, ordered) / POST (create)
  api/notices/[id].js       # GET (one) / PUT / DELETE
components/
  NoticeCard.js
  NoticeForm.js
lib/
  prisma.js                 # Prisma client singleton
  validateNotice.js          # Server-side validation, shared by both API routes
prisma/
  schema.prisma
  seed.js                   # optional sample data
```

## Running locally

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up a free hosted database** (TiDB Cloud, MySQL-compatible):
   - Create a free cluster at https://tidbcloud.com
   - Get the connection string from the cluster's "Connect" panel (standard connection, with password).
   - It looks like: `mysql://<user>:<password>@<host>:4000/<database>?sslaccept=strict`

   (Neon or Supabase Postgres also work — just change `provider = "mysql"` to `"postgresql"` in `prisma/schema.prisma` and use their connection string.)

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   # then edit .env and paste your real DATABASE_URL
   ```

4. **Push the schema to the database**
   ```bash
   npx prisma db push
   ```

5. **(Optional) seed some sample notices**
   ```bash
   npx prisma db seed
   ```

6. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

## Deploying — Vercel from VS Code

You can ship straight from VS Code without touching the Vercel website:

1. **Push this repo to GitHub first** (Vercel deploys from a Git repo):
   ```bash
   git init
   git add .
   git commit -m "Notice board: initial implementation"
   git branch -M main
   git remote add origin https://github.com/<you>/notice-board.git
   git push -u origin main
   ```

2. **Install the Vercel CLI** (in the VS Code integrated terminal — `Ctrl+\`` / `Cmd+\``):
   ```bash
   npm i -g vercel
   ```

3. **Log in** (opens a browser once to authenticate):
   ```bash
   vercel login
   ```

4. **Link and deploy a preview** from the project root:
   ```bash
   vercel
   ```
   Answer the prompts (set up new project, link to your GitHub repo, keep default build settings — Vercel auto-detects Next.js).

5. **Add your database env var to the Vercel project** (do this before the first real deploy, or the build/runtime will fail):
   ```bash
   vercel env add DATABASE_URL
   ```
   Paste the same connection string from your `.env`, and select all three environments (Production, Preview, Development) when prompted.

6. **Deploy to production:**
   ```bash
   vercel --prod
   ```
   This prints your public `https://<project>.vercel.app` URL — that's the link to submit.

   From then on, every `git push` to `main` also auto-deploys if you connected the GitHub repo in step 4 (Vercel does this automatically once a project is linked to a repo) — or you can keep deploying manually with `vercel --prod` from VS Code.

   Alternative (equally valid, GUI-based): install the **Vercel** extension in VS Code, sign in from the sidebar, and click "Deploy" — it does the same thing as the CLI steps above.

7. **Double-check before submitting:** open the Vercel URL in an incognito window (make sure it doesn't require login), and confirm the GitHub repo is public.

## Design decisions (left unspecified in the brief)

- **Image field**: implemented as an optional **image URL** input rather than a file upload. Vercel's serverless functions have an ephemeral/read-only filesystem, so saving uploaded files to disk would not persist between requests or deploys. Storing a URL keeps the app fully working on the free tier without needing a separate object-storage service (S3/Cloudinary etc.), which felt like the right trade-off for this assignment's scope.
- **Normal-notice ordering**: notices with `Normal` priority are ordered by `publishDate` descending (most recent first) as a secondary sort key.
- **Category/Priority as Prisma enums**: enforces valid values at the database layer in addition to the API-level validation.
- **Delete confirmation**: implemented as an inline "Confirm / Cancel" step on the card itself (no separate modal), to keep the interaction fast on mobile.

## One thing I'd improve with more time

Add optimistic UI updates and a proper toast/notification system for create/update/delete actions, plus pagination or infinite scroll for the notice list once it grows large (right now every notice is fetched in a single `getServerSideProps` call).

## Where and how AI was used

AI (Claude) was used to scaffold the Next.js Pages Router project structure, generate the Prisma schema and API route boilerplate, and help write the Tailwind styling for the card/form components. All generated code was reviewed and adjusted, in particular the server-side validation logic in `lib/validateNotice.js` and the Prisma `orderBy` approach used to guarantee Urgent notices sort above Normal notices at the database level.

LINK -https://notice-board-kf3y.vercel.app/
