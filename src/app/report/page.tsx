import Link from 'next/link';

import { requireUser } from '@/lib/auth';
import { getLatestUserReportBundle } from '@/lib/data';
import { isPaidPlan } from '@/lib/utils';

export default async function ReportPage() {
  const { profile } = await requireUser();
  const bundle = await getLatestUserReportBundle(profile.id);

  if (!bundle.report) {
    return (
      <div className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-4xl panel p-8 md:p-10">
          <h1 className="section-title">No report generated yet.</h1>
          <Link href="/assessment" className="mt-6 inline-flex rounded-full bg-obsidian px-5 py-3 text-sm font-semibold text-white">
            Start assessment
          </Link>
        </div>
      </div>
    );
  }

  const paid = isPaidPlan(profile.plan);
  const report = bundle.report.ai_report_json;
  const recommendedPaths = paid ? report.recommended_paths : report.recommended_paths.slice(0, 1);

  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="panel p-8 md:p-10">
          <div className="eyebrow">Career Clarity Report</div>
          <h1 className="section-title mt-4">Your best-fit path is {report.best_fit_path.career_path}.</h1>
          <p className="mt-4 text-base leading-7 text-obsidian/72">{report.career_clarity_summary}</p>
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-panel">
              <div className="text-sm font-semibold text-obsidian">Career confusion diagnosis</div>
              <p className="mt-3 text-sm leading-7 text-obsidian/72">{report.career_confusion_diagnosis}</p>
            </div>
            <div className="rounded-3xl bg-jade/10 p-6">
              <div className="text-sm font-semibold text-jade">Next best action</div>
              <p className="mt-3 text-sm leading-7 text-obsidian/72">{report.next_best_action}</p>
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <div>
            <div className="eyebrow">Recommended paths</div>
            <h2 className="section-title mt-3">Top career paths ranked for fit.</h2>
          </div>
          <div className="grid gap-5 xl:grid-cols-3">
            {recommendedPaths.map((path) => (
              <article key={path.career_path} className="panel p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-semibold text-obsidian">{path.career_path}</h3>
                  <span className="rounded-full bg-obsidian px-3 py-2 text-sm font-semibold text-white">{path.fit_score}% fit</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-obsidian/72">{path.why_it_fits}</p>
                <div className="mt-5 space-y-4 text-sm text-obsidian/72">
                  <div>
                    <div className="font-semibold text-obsidian">Existing strengths</div>
                    <p className="mt-2">{path.existing_strengths.join(', ')}</p>
                  </div>
                  <div>
                    <div className="font-semibold text-obsidian">Skills to build</div>
                    <p className="mt-2">{path.skills_to_build.join(', ')}</p>
                  </div>
                  <div>
                    <div className="font-semibold text-obsidian">Tools to learn</div>
                    <p className="mt-2">{path.tools_to_learn.join(', ')}</p>
                  </div>
                  <div>
                    <div className="font-semibold text-obsidian">Entry-level roles</div>
                    <p className="mt-2">{path.entry_level_roles.join(', ')}</p>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div>
                      <div className="font-semibold text-obsidian">Difficulty</div>
                      <p className="mt-2">{path.difficulty_level}</p>
                    </div>
                    <div>
                      <div className="font-semibold text-obsidian">Readiness time</div>
                      <p className="mt-2">{path.estimated_time_to_readiness}</p>
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-obsidian">First step</div>
                    <p className="mt-2">{path.first_step}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {!paid ? (
            <div className="panel p-6 text-sm leading-7 text-obsidian/72">
              Free plan shows your best-fit path preview. Upgrade to unlock all 3 recommended paths and the full report breakdown.
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}