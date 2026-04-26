import Link from 'next/link';
import {
  ArrowRight,
  Compass,
  FolderKanban,
  ListChecks,
  ScanLine,
  Sparkles,
  Target,
} from 'lucide-react';

import { DashboardCard } from '@/components/dashboard/dashboard-card';
import { requireUser } from '@/lib/auth';
import { getLatestUserReportBundle } from '@/lib/data';
import { calculateRoadmapProgress, isPaidPlan, truncateList } from '@/lib/utils';

export default async function DashboardPage() {
  const { profile } = await requireUser();
  const bundle = await getLatestUserReportBundle(profile.id);

  if (!bundle.report) {
    return (
      <div className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-4xl panel p-8 md:p-10">
          <div className="eyebrow">Dashboard</div>
          <h1 className="section-title mt-4">No career report yet.</h1>
          <p className="mt-4 text-base leading-7 text-obsidian/72">
            Start with the assessment so Pathly can generate your career clarity report, skill gap analysis, and task-based roadmap.
          </p>
          <Link href="/assessment" className="mt-8 inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3 text-sm font-semibold text-white transition hover:bg-obsidian/88">
            Start assessment
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  const report = bundle.report.ai_report_json;
  const paid = isPaidPlan(profile.plan);
  const progress = calculateRoadmapProgress(bundle.tasks);
  const completedTasks = bundle.tasks.filter((task) => task.status === 'completed').length;
  const pendingTasks = bundle.tasks.length - completedTasks;
  const prioritySkills = truncateList(report.skill_gap_report.priority_skills, paid ? report.skill_gap_report.priority_skills.length : 3);

  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="panel p-8 md:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="eyebrow">Dashboard</div>
              <h1 className="section-title mt-4">Welcome back, {profile.full_name || 'there'}.</h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-obsidian/72">
                Your strongest current path is <span className="font-semibold text-obsidian">{report.best_fit_path.career_path}</span>. Keep pushing on your roadmap and use the next action below to stay focused.
              </p>
            </div>
            <div className="rounded-3xl bg-obsidian px-6 py-5 text-white shadow-panel">
              <div className="text-xs uppercase tracking-[0.26em] text-white/60">Next action</div>
              <div className="mt-3 max-w-sm text-sm leading-7 text-white/86">{report.next_best_action}</div>
            </div>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <DashboardCard title="Career Path" value={report.best_fit_path.career_path} description={report.best_fit_path.reason} href="/report" icon={Compass} />
          <DashboardCard title="Skill Gap Report" value={report.skill_gap_report.biggest_gap} description="Your biggest gap right now." href="/skill-gap" icon={ScanLine} />
          <DashboardCard title="Roadmap Progress" value={`${progress}%`} description={`${completedTasks} completed tasks, ${pendingTasks} pending.`} href="/roadmap" icon={ListChecks} />
          <DashboardCard title="Priority Skills" value={prioritySkills.join(', ')} description="Focus only on the skill stack that moves your chosen path forward." href="/skill-gap" icon={Target} />
          <DashboardCard title="Portfolio Project" value={paid ? report.portfolio_project.project_title : 'Locked on Free plan'} description={paid ? report.portfolio_project.project_brief : 'Upgrade to unlock the full project brief and submission tracker.'} href="/project" icon={FolderKanban} />
          <DashboardCard title="Next Action" value="This week" description={report.next_best_action} href="/roadmap" icon={Sparkles} />
        </section>
      </div>
    </div>
  );
}