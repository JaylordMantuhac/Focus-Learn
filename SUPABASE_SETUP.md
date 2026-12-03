# Supabase setup

The Vite app now reads the FocusLearn data from Supabase when the frontend environment variables are present. Without them, it continues to use the local sample data.

## 1. Create the tables and seed data

Open the Supabase project SQL Editor and run:

```text
supabase/schema.sql
```

The script creates and seeds these tables:

- `users`
- `courses`
- `modules`
- `content_pages`
- `user_accessibility`

## 2. Configure the frontend

Copy `frontend/.env.example` to `frontend/.env.local` and set the two Vite variables:

```env
VITE_SUPABASE_URL=https://inamwukhfhbubomuvfvw.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Only the publishable key belongs in the Vite app. Do not put `SUPABASE_SECRET_KEY` in `.env.local`, a `VITE_*` variable, frontend source code, or GitHub. A secret key can only be used by a trusted backend or Supabase Edge Function.

## 3. Install and run

```powershell
cd frontend
npm install
npm run dev
```

When the tables are available, the app loads users, courses, modules, lesson pages, and accessibility profiles from Supabase. Accessibility changes are also saved to `user_accessibility`. If the variables are absent or the tables have not been created, the app reports the issue in the console and uses the local sample data.
