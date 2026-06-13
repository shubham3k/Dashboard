# Next Steps to Make the Project Live

This document explains the TaskFlow project and lists the exact next steps you need to take to make the website fully live (deployable and functioning). Keep this as your checklist while finishing setup and deployment.

---

**Project Summary**

TaskFlow is a minimal project-management dashboard built with:
- Next.js 14 (App Router), TypeScript, Tailwind CSS
- Prisma ORM and PostgreSQL (Supabase managed DB)
- Server API routes under `src/app/api/tasks` for full CRUD
- Client components (`TaskCard`, `TaskModal`, `FilterBar`, etc.) for UI
- `react-hot-toast` for notifications and dark-mode support via `class` on `<html>`

The app supports creating, editing, deleting, searching, and filtering tasks. It is ready to be connected to a Supabase PostgreSQL instance and deployed to Vercel.

---

## Priority Next Steps (do these in order)

1. Add production database credentials

   - Open `.env.local` and replace placeholders with your Supabase connection strings.
   - Required variables:
     - `DATABASE_URL` — pooled connection (port 6543)
     - `DIRECT_URL` — direct connection (port 5432)

   Example (fill with your real values):

   ```bash
   DATABASE_URL="postgresql://user:password@db-host:6543/database?schema=public"
   DIRECT_URL="postgresql://user:password@db-host:5432/database?schema=public"
   ```

2. Push Prisma schema to the database

   - Run:

   ```bash
   npx prisma db push
   ```

   - This creates the `Task` table defined in `prisma/schema.prisma`.

3. Verify Prisma client is generated (should already be done, but re-run if needed)

   ```bash
   npx prisma generate
   ```

4. Run the app locally and test all flows

   ```bash
   npm run dev
   ```

   - Visit `http://localhost:3000`
   - Test: create task, edit task, delete task, use filters and search
   - Check API endpoints manually (optional):
     - `GET /api/tasks`
     - `POST /api/tasks`
     - `PATCH /api/tasks/{id}`
     - `DELETE /api/tasks/{id}`

5. Fix any issues found in local testing

   - Look at terminal and browser console for errors
   - Common issues: missing env vars, CORS or DB connection errors, date parsing

6. Prepare for Vercel deployment

   - Create a GitHub repo and push the project (you were asked not to push earlier; now push when ready).
   - In Vercel dashboard, import the project and add environment variables `DATABASE_URL` and `DIRECT_URL` with the same values used locally.
   - Vercel build command: default (`npm run build`) and output directory not needed (App Router).

7. Deploy and verify

   - After deployment, open the live URL and test the same flows as locally.
   - Check Vercel build logs and runtime logs for issues.

---

## Helpful Commands (copyable)

```bash
# install deps
npm install

# generate Prisma client
npx prisma generate

# push schema to DB
npx prisma db push

# run dev server
npm run dev

# build (Vercel runs this during deploy)
npm run build
```

---

## Post-Deployment / Production Checklist

- [ ] Environment variables set in Vercel (`DATABASE_URL`, `DIRECT_URL`)
- [ ] Confirm database tables exist and tasks can be created on production
- [ ] Monitor runtime logs for errors
- [ ] Configure daily backups for your Supabase DB (Supabase provides restore points)
- [ ] Set up a basic uptime monitor (UptimeRobot / Vercel monitoring)

---

## Optional Improvements (recommended after launch)

- Add authentication (Supabase Auth or third-party) if you need user accounts
- Add server-side validation and stricter input checks
- Add tests (unit tests for utilities, integration tests for API routes)
- Add pagination for large task lists
- Add CI (GitHub Actions) to run `npx prisma validate`, `npm run lint`, and tests on PRs
- Add feature flags or environment-specific settings

---

## Troubleshooting Tips

- DB connection errors: verify host, port, user, password, and that the DB accepts connections from Vercel (Supabase does by default).
- Prisma errors: run `npx prisma format` and `npx prisma validate` to detect schema issues.
- TypeScript or build errors: run `npm run build` locally to reproduce and fix before deploying.

---

## Quick Summary for Non-Technical Actions

- Create Supabase project and copy the connection strings.
- Put strings into `.env.local` and Vercel's Environment Variables.
- Push DB schema with Prisma and deploy to Vercel.

---

If you want, I can:
- create a short GitHub Actions CI file to validate schema and run lint on PRs,
- prepare a `VERCEL.md` checklist with screenshots and where to paste env values,
- or walk through connecting a Supabase project interactively.

File saved as `NEXT_STEPS.md` in the project root.
