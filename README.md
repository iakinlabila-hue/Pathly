# Pathly

Pathly is an AI career clarity platform that helps users stop guessing their next move.

The MVP focuses on:

- Career Clarity Report
- Skill Gap Analysis
- Personalized Career Roadmap
- Weekly Task Tracker
- Portfolio Project Suggestions
- Pricing and plan-based content locking
- Admin visibility for users, reports, assessments, and submissions

## Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS
- Supabase Auth, Database, and Storage
- OpenAI-compatible AI layer with structured JSON output

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create your local environment file

```bash
cp .env.example .env.local
```

Fill in these values:

- `NEXT_PUBLIC_APP_NAME`
- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_STORAGE_BUCKET`
- `OPENAI_API_KEY`
- `OPENAI_MODEL`
- `OPENAI_BASE_URL`
- `AI_PROVIDER`
- `ADMIN_EMAILS`

If `OPENAI_API_KEY` is missing, the app falls back to a deterministic mock AI report so the product flow still works during setup.

### 3. Create the Supabase schema

Run the SQL in:

- `supabase/migrations/0001_initial_schema.sql`

This creates:

- `users`
- `career_assessments`
- `career_reports`
- `roadmap_tasks`
- `project_submissions`
- storage bucket and policies for uploaded files

### 4. Start the app

```bash
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` starts the development server
- `npm run build` creates a production build
- `npm run start` starts the production server
- `npm run typecheck` runs TypeScript checks

## Main Routes

- `/` landing page
- `/signup` create account
- `/login` log in
- `/assessment` protected career clarity assessment
- `/dashboard` protected user dashboard
- `/report` protected career clarity report
- `/skill-gap` protected skill gap view
- `/roadmap` protected roadmap and task tracker
- `/project` protected portfolio project page
- `/pricing` pricing tiers
- `/account` account overview
- `/admin` admin dashboard for configured admin emails

## Auth and Access Model

- Authentication uses Supabase email/password auth.
- Protected routes are enforced by middleware and server-side checks.
- Free plan users see preview content.
- Pro and Premium users see the full report, roadmap, project brief, and task tracker.

## Notes

- Uploaded CVs and project files use Supabase Storage.
- The admin page requires the signed-in user email to be listed in `ADMIN_EMAILS`.
- The app uses typed routes, so internal navigation should use known app paths.

## Recommended Next Steps

- Connect a real payment provider for plan upgrades
- Add email confirmation and password reset flows
- Add seeded demo data for faster QA
- Deploy to Vercel with Supabase environment variables