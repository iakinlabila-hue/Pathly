import { redirect } from 'next/navigation';

import { isAdminEmail, requireUser } from '@/lib/auth';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';

export default async function AdminPage() {
  const { user } = await requireUser();

  if (!isAdminEmail(user.email)) {
    redirect('/dashboard');
  }

  let totalUsers = 0;
  let totalAssessments = 0;
  let totalReports = 0;
  let totalPaidUsers = 0;
  let totalSubmissions = 0;
  let users: Array<{ id: string; full_name: string | null; email: string; plan: string }> = [];
  let assessments: Array<{ id: string; career_status: string; learning_timeline: string; created_at: string; user_id: string }> = [];
  let reports: Array<{ id: string; best_fit_path: string; created_at: string; user_id: string }> = [];
  let submissions: Array<{ id: string; project_title: string; status: string; created_at: string }> = [];
  let roadmapProgress: Array<{ reportId: string; total: number; completed: number; userId: string }> = [];
  let configError: string | null = null;

  try {
    const admin = createAdminSupabaseClient();
    const [
      usersCount,
      assessmentsCount,
      reportsCount,
      paidUsersCount,
      submissionsCount,
      usersResult,
      assessmentsResult,
      reportsResult,
      submissionsResult,
      roadmapTasksResult,
    ] = await Promise.all([
      admin.from('users').select('*', { count: 'exact', head: true }),
      admin.from('career_assessments').select('*', { count: 'exact', head: true }),
      admin.from('career_reports').select('*', { count: 'exact', head: true }),
      admin.from('users').select('*', { count: 'exact', head: true }).neq('plan', 'free'),
      admin.from('project_submissions').select('*', { count: 'exact', head: true }),
      admin.from('users').select('id, full_name, email, plan').order('created_at', { ascending: false }).limit(10),
      admin.from('career_assessments').select('id, career_status, learning_timeline, created_at, user_id').order('created_at', { ascending: false }).limit(10),
      admin.from('career_reports').select('id, best_fit_path, created_at, user_id').order('created_at', { ascending: false }).limit(10),
      admin.from('project_submissions').select('id, project_title, status, created_at').order('created_at', { ascending: false }).limit(10),
      admin.from('roadmap_tasks').select('report_id, user_id, status').order('created_at', { ascending: false }).limit(200),
    ]);

    totalUsers = usersCount.count || 0;
    totalAssessments = assessmentsCount.count || 0;
    totalReports = reportsCount.count || 0;
    totalPaidUsers = paidUsersCount.count || 0;
    totalSubmissions = submissionsCount.count || 0;
    users = usersResult.data || [];
    assessments = assessmentsResult.data || [];
    reports = reportsResult.data || [];
    submissions = submissionsResult.data || [];

    const groupedProgress = new Map<string, { reportId: string; total: number; completed: number; userId: string }>();

    for (const task of roadmapTasksResult.data || []) {
      const existing = groupedProgress.get(task.report_id) || {
        reportId: task.report_id,
        total: 0,
        completed: 0,
        userId: task.user_id,
      };

      existing.total += 1;
      if (task.status === 'completed') {
        existing.completed += 1;
      }

      groupedProgress.set(task.report_id, existing);
    }

    roadmapProgress = Array.from(groupedProgress.values()).slice(0, 10);
  } catch (error) {
    configError = error instanceof Error ? error.message : 'Admin configuration is incomplete.';
  }

  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="panel p-8 md:p-10">
          <div className="eyebrow">Admin</div>
          <h1 className="section-title mt-4">Platform overview</h1>
          {configError ? (
            <p className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{configError}</p>
          ) : null}
        </section>

        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {[
            ['Total users', totalUsers],
            ['Total assessments', totalAssessments],
            ['Total reports', totalReports],
            ['Total paid users', totalPaidUsers],
            ['Total project submissions', totalSubmissions],
          ].map(([label, value]) => (
            <article key={label} className="panel p-6">
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-jade">{label}</div>
              <div className="mt-4 font-display text-4xl font-semibold text-obsidian">{value}</div>
            </article>
          ))}
        </section>

        <section className="grid gap-5 xl:grid-cols-3">
          <article className="panel p-6">
            <h2 className="font-display text-2xl font-semibold text-obsidian">Recent users</h2>
            <div className="mt-5 space-y-4">
              {users.map((entry) => (
                <div key={entry.id} className="rounded-3xl bg-white p-4 shadow-panel">
                  <div className="font-semibold text-obsidian">{entry.full_name || 'Unnamed user'}</div>
                  <div className="mt-1 text-sm text-obsidian/68">{entry.email}</div>
                  <div className="mt-2 text-xs uppercase tracking-[0.24em] text-jade">{entry.plan}</div>
                </div>
              ))}
            </div>
          </article>

          <article className="panel p-6">
            <h2 className="font-display text-2xl font-semibold text-obsidian">Recent assessments</h2>
            <div className="mt-5 space-y-4">
              {assessments.map((entry) => (
                <div key={entry.id} className="rounded-3xl bg-white p-4 shadow-panel">
                  <div className="font-semibold text-obsidian">{entry.career_status}</div>
                  <div className="mt-1 text-sm text-obsidian/68">Timeline: {entry.learning_timeline}</div>
                  <div className="mt-2 text-xs uppercase tracking-[0.24em] text-jade">{new Date(entry.created_at).toLocaleDateString()}</div>
                </div>
              ))}
            </div>
          </article>

          <article className="panel p-6">
            <h2 className="font-display text-2xl font-semibold text-obsidian">Recent reports</h2>
            <div className="mt-5 space-y-4">
              {reports.map((entry) => (
                <div key={entry.id} className="rounded-3xl bg-white p-4 shadow-panel">
                  <div className="font-semibold text-obsidian">{entry.best_fit_path}</div>
                  <div className="mt-1 text-sm text-obsidian/68">User: {entry.user_id}</div>
                  <div className="mt-2 text-xs uppercase tracking-[0.24em] text-jade">{new Date(entry.created_at).toLocaleDateString()}</div>
                </div>
              ))}
            </div>
          </article>

          <article className="panel p-6">
            <h2 className="font-display text-2xl font-semibold text-obsidian">Roadmap progress</h2>
            <div className="mt-5 space-y-4">
              {roadmapProgress.map((entry) => (
                <div key={entry.reportId} className="rounded-3xl bg-white p-4 shadow-panel">
                  <div className="font-semibold text-obsidian">Report {entry.reportId.slice(0, 8)}</div>
                  <div className="mt-1 text-sm text-obsidian/68">User: {entry.userId}</div>
                  <div className="mt-3 h-2 rounded-full bg-obsidian/8">
                    <div className="h-2 rounded-full bg-jade" style={{ width: `${entry.total ? Math.round((entry.completed / entry.total) * 100) : 0}%` }} />
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-[0.24em] text-jade">
                    {entry.completed}/{entry.total} completed
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="panel p-6">
            <h2 className="font-display text-2xl font-semibold text-obsidian">Project submissions</h2>
            <div className="mt-5 space-y-4">
              {submissions.map((entry) => (
                <div key={entry.id} className="rounded-3xl bg-white p-4 shadow-panel">
                  <div className="font-semibold text-obsidian">{entry.project_title}</div>
                  <div className="mt-2 text-xs uppercase tracking-[0.24em] text-jade">{entry.status}</div>
                  <div className="mt-2 text-sm text-obsidian/68">{new Date(entry.created_at).toLocaleDateString()}</div>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}