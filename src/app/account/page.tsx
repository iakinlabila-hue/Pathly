import Link from 'next/link';

import { requireUser } from '@/lib/auth';
import { getPlanLabel } from '@/lib/utils';

export default async function AccountPage() {
  const { profile } = await requireUser();

  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <section className="panel p-8 md:p-10">
          <div className="eyebrow">Account</div>
          <h1 className="section-title mt-4">Manage your Pathly account.</h1>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-panel">
              <div className="text-sm font-semibold text-obsidian">Full name</div>
              <div className="mt-3 text-base text-obsidian/76">{profile.full_name || 'Not set'}</div>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-panel">
              <div className="text-sm font-semibold text-obsidian">Email</div>
              <div className="mt-3 text-base text-obsidian/76">{profile.email}</div>
            </div>
            <div className="rounded-3xl bg-jade/10 p-6">
              <div className="text-sm font-semibold text-jade">Current plan</div>
              <div className="mt-3 text-2xl font-semibold text-obsidian">{getPlanLabel(profile.plan)}</div>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-panel">
              <div className="text-sm font-semibold text-obsidian">Upgrade access</div>
              <p className="mt-3 text-sm leading-7 text-obsidian/72">
                Move to Pro or Premium Review to unlock the full roadmap, project brief, and human review options.
              </p>
              <Link href="/pricing" className="mt-4 inline-flex text-sm font-semibold text-jade">
                View pricing
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}