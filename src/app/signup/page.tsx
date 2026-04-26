import Link from 'next/link';

import { signupAction } from '@/app/actions/auth';

interface SignupPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function SignupPage({ searchParams }: SignupPageProps) {
  const params = await searchParams;
  const error = typeof params.error === 'string' ? params.error : null;

  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="panel p-8 md:p-10">
          <div className="eyebrow">Start with clarity</div>
          <h1 className="section-title mt-4">Create your account and stop guessing what to learn next.</h1>
          <p className="mt-4 text-base leading-7 text-obsidian/72">
            Build your account to generate a career clarity report, unlock skill gap insights, and track your roadmap from one place.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {['AI career fit diagnosis', 'Practical skill gap report', '30, 60, or 90-day roadmap', 'Portfolio project suggestions'].map((item) => (
              <div key={item} className="rounded-3xl bg-white p-5 shadow-panel">
                <p className="text-sm font-medium text-obsidian">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="panel p-8 md:p-10">
          <h2 className="font-display text-3xl font-semibold text-obsidian">Create account</h2>
          <p className="mt-2 text-sm text-obsidian/65">Use your email and password to get started.</p>

          {error ? (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          <form action={signupAction} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-obsidian">Full name</label>
              <input
                required
                name="full_name"
                type="text"
                className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm"
                placeholder="Your full name"
              />
            </div>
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
                minLength={8}
                className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm"
                placeholder="At least 8 characters"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-obsidian px-5 py-3 text-sm font-semibold text-white transition hover:bg-obsidian/88"
            >
              Create Account
            </button>
          </form>

          <p className="mt-6 text-sm text-obsidian/70">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-jade">
              Log in
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}