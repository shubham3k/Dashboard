# TaskFlow — Project Management Dashboard

A minimal, modern project management dashboard built with Next.js 14, Prisma, and Supabase.

## Features
- Create, edit, delete, and view tasks
- Filter tasks by status and priority
- Search tasks by title or description
- Responsive layout for desktop, tablet, and mobile
- Dark mode with preference persistence
- Toast notifications for all operations
- Loading states throughout

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL via Supabase
- **ORM:** Prisma
- **Deployment:** Vercel

## Getting Started

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd <repo-name>
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Copy the example env file and fill in your Supabase credentials:
```bash
cp .env.example .env.local
```

Required variables:
- `DATABASE_URL` — Your Supabase pooled connection string (port 6543)
- `DIRECT_URL` — Your Supabase direct connection string (port 5432)

Both are available in your Supabase project under: Settings → Database → Connection string

### 4. Push the database schema
```bash
npx prisma db push
```

### 5. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploying to Vercel
1. Push your repository to GitHub
2. Import the project in Vercel
3. Add `DATABASE_URL` and `DIRECT_URL` to Vercel Environment Variables
4. Deploy — Vercel handles the build automatically

## Project Structure
```
src/
├── app/
│   ├── api/
│   │   └── tasks/
│   │       ├── route.ts          # GET all, POST
│   │       └── [id]/route.ts     # GET one, PATCH, DELETE
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                  # Dashboard (main page)
├── components/
│   ├── TaskCard.tsx
│   ├── TaskModal.tsx
│   ├── FilterBar.tsx
│   ├── LoadingSpinner.tsx
│   └── EmptyState.tsx
└── lib/
    ├── prisma.ts
    └── types.ts
```


## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
