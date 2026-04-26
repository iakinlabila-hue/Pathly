import Link from 'next/link';

import { loginAction } from '@/app/actions/auth';

interface LoginPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const error = typeof params.error === 'string' ? params.error : null;
  const message = typeof params.message === 'string' ? params.message : null;
  const next = typeof params.next === 'string' ? params.next : '/dashboard';

  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="panel p-8 md:p-10">
          <div className="eyebrow">Welcome back</div>
          <h1 className="section-title mt-4">Log in and continue your career roadmap.</h1>
          <p className="mt-4 text-base leading-7 text-obsidian/72">
            Access your latest clarity report, roadmap progress, and portfolio guidance.
          </p>
          <div className="mt-8 rounded-3xl bg-jade/10 p-5 text-sm leading-7 text-obsidian/72">
            Pathly is designed for people who need direction first. Once you sign in, you can generate or revisit your AI career clarity report.
          </div>
        </section>

        <section className="panel p-8 md:p-10">
          <h2 className="font-display text-3xl font-semibold text-obsidian">Log in</h2>
          <p className="mt-2 text-sm text-obsidian/65">Use your email and password to continue.</p>

          {error ? (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          {message ? (
            <div className="mt-6 rounded-2xl border border-jade/20 bg-jade/10 px-4 py-3 text-sm text-jade">
              {message}
            </div>
          ) : null}

          <form action={loginAction} className="mt-8 space-y-5">
            <input type="hidden" name="next" value={next} />
            <div>
              <label className="mb-2 block text-sm font-medium text-obsidian">Email</label>
              <input
                required
                name="email"
                type="email"
                className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-obsidian">Password</label>
              <input
                required
                name="password"
                type="password"
                className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm"
                placeholder="Enter your password"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-obsidian px-5 py-3 text-sm font-semibold text-white transition hover:bg-obsidian/88"
            >
              Log In
            </button>
          </form>

          <p className="mt-6 text-sm text-obsidian/70">
            No account yet?{' '}
            <Link href="/signup" className="font-semibold text-jade">
              Create one here
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}