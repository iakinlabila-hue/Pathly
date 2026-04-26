import Link from 'next/link';

import { requireUser } from '@/lib/auth';
import { getLatestUserReportBundle } from '@/lib/data';
import { isPaidPlan } from '@/lib/utils';

function SkillList({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="panel p-6">
      <h3 className="font-display text-xl font-semibold text-obsidian">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm leading-7 text-obsidian/72">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

export default async function SkillGapPage() {
  const { profile } = await requireUser();
  const bundle = await getLatestUserReportBundle(profile.id);

  if (!bundle.report) {
    return (
      <div className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-4xl panel p-8 md:p-10">
          <h1 className="section-title">No skill gap report yet.</h1>
          <Link href="/assessment" className="mt-6 inline-flex rounded-full bg-obsidian px-5 py-3 text-sm font-semibold text-white">
            Start assessment
          </Link>
        </div>
      </div>
    );
  }

  const paid = isPaidPlan(profile.plan);
  const gaps = bundle.report.ai_report_json.skill_gap_report;

  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="panel p-8 md:p-10">
          <div className="eyebrow">Skill Gap Report</div>
          <h1 className="section-title mt-4">Focus on what matters for your chosen path.</h1>
          <p className="mt-4 text-base leading-7 text-obsidian/72">{gaps.biggest_gap}</p>
        </section>

        {paid ? (
          <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <SkillList title="Current skills" items={gaps.current_skills} />
            <SkillList title="Transferable skills" items={gaps.transferable_skills} />
            <SkillList title="Missing core skills" items={gaps.missing_core_skills} />
            <SkillList title="Missing tools" items={gaps.missing_tools} />
            <SkillList title="Missing portfolio proof" items={gaps.missing_portfolio_proof} />
            <SkillList title="Priority skills" items={gaps.priority_skills} />
            <SkillList title="Ignore for now" items={gaps.skills_to_ignore_for_now} />
          </section>
        ) : (
          <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <SkillList title="Top 3 skill gaps" items={gaps.missing_core_skills.slice(0, 3)} />
            <SkillList title="Top 3 tools" items={gaps.missing_tools.slice(0, 3)} />
            <SkillList title="Priority skills" items={gaps.priority_skills.slice(0, 3)} />
            <article className="panel p-6 text-sm leading-7 text-obsidian/72">
              Upgrade to unlock the full skill gap report, portfolio proof recommendations, and what to ignore for now.
            </article>
          </section>
        )}
      </div>
    </div>
  );
}