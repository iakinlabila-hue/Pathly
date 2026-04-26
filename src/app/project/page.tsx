import Link from 'next/link';

import { ProjectSubmissionForm } from '@/components/forms/project-submission-form';
import { requireUser } from '@/lib/auth';
import { getLatestUserReportBundle } from '@/lib/data';
import { isPaidPlan } from '@/lib/utils';

function ProjectList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-panel">
      <div className="text-sm font-semibold text-obsidian">{title}</div>
      <ul className="mt-4 space-y-3 text-sm leading-7 text-obsidian/72">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProjectPage() {
  const { profile } = await requireUser();
  const bundle = await getLatestUserReportBundle(profile.id);

  if (!bundle.report) {
    return (
      <div className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-4xl panel p-8 md:p-10">
          <h1 className="section-title">No portfolio project yet.</h1>
          <Link href="/assessment" className="mt-6 inline-flex rounded-full bg-obsidian px-5 py-3 text-sm font-semibold text-white">
            Start assessment
          </Link>
        </div>
      </div>
    );
  }

  const paid = isPaidPlan(profile.plan);
  const project = bundle.report.ai_report_json.portfolio_project;

  if (!paid) {
    return (
      <div className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-5xl panel p-8 md:p-10">
          <div className="eyebrow">Portfolio Project</div>
          <h1 className="section-title mt-4">Unlock your tailored project brief.</h1>
          <p className="mt-4 text-base leading-7 text-obsidian/72">
            Free users can preview the career path and roadmap. Upgrade to access your full project brief, deliverables, checklist, and submission tracker.
          </p>
          <Link href="/pricing" className="mt-8 inline-flex rounded-full bg-obsidian px-5 py-3 text-sm font-semibold text-white">
            View pricing
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="panel p-8 md:p-10">
          <div className="eyebrow">Portfolio Project</div>
          <h1 className="section-title mt-4">{project.project_title}</h1>
          <p className="mt-4 text-base leading-7 text-obsidian/72">{project.project_brief}</p>
          <p className="mt-4 rounded-3xl bg-jade/10 p-5 text-sm leading-7 text-obsidian/72">{project.portfolio_description}</p>
        </section>

        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <ProjectList title="Skills practiced" items={project.skills_practiced} />
          <ProjectList title="Tools needed" items={project.tools_needed} />
          <ProjectList title="Deliverables" items={project.deliverables} />
          <ProjectList title="Submission checklist" items={project.submission_checklist} />
        </section>

        <ProjectSubmissionForm reportId={bundle.report.id} />

        <section className="panel p-6 md:p-8">
          <h2 className="font-display text-2xl font-semibold text-obsidian">Previous submissions</h2>
          <div className="mt-6 space-y-4">
            {bundle.submissions.length ? (
              bundle.submissions.map((submission) => (
                <article key={submission.id} className="rounded-3xl bg-white p-5 shadow-panel">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div className="font-semibold text-obsidian">{submission.project_title}</div>
                    <div className="text-xs uppercase tracking-[0.24em] text-jade">{submission.status}</div>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-obsidian/72">{submission.project_description}</p>
                  {submission.project_link ? (
                    <a href={submission.project_link} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-semibold text-jade">
                      Open project link
                    </a>
                  ) : null}
                </article>
              ))
            ) : (
              <div className="rounded-3xl bg-white p-5 text-sm leading-7 text-obsidian/72 shadow-panel">
                No submissions yet. Use the form above to start tracking your proof-of-work.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}