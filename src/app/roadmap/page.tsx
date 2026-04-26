import Link from 'next/link';

import { TaskTracker } from '@/components/dashboard/task-tracker';
import { requireUser } from '@/lib/auth';
import { getLatestUserReportBundle } from '@/lib/data';
import { isPaidPlan } from '@/lib/utils';

export default async function RoadmapPage() {
  const { profile } = await requireUser();
  const bundle = await getLatestUserReportBundle(profile.id);

  if (!bundle.report) {
    return (
      <div className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-4xl panel p-8 md:p-10">
          <h1 className="section-title">No roadmap yet.</h1>
          <Link href="/assessment" className="mt-6 inline-flex rounded-full bg-obsidian px-5 py-3 text-sm font-semibold text-white">
            Start assessment
          </Link>
        </div>
      </div>
    );
  }

  const paid = isPaidPlan(profile.plan);
  const weeks = paid
    ? bundle.report.ai_report_json.career_roadmap
    : bundle.report.ai_report_json.career_roadmap.slice(0, 1);
  const visibleTasks = paid
    ? bundle.tasks
    : bundle.tasks.filter((task) => task.week === weeks[0]?.week);

  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {!paid ? (
          <div className="panel p-6 text-sm leading-7 text-obsidian/72">
            Free plan includes the first week of your roadmap. Upgrade to unlock all weeks and interactive task tracking.
          </div>
        ) : null}
        <TaskTracker weeks={weeks} initialTasks={visibleTasks} interactive={paid} />
      </div>
    </div>
  );
}