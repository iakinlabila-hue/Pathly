import { createServerSupabaseClient } from '@/lib/supabase/server';
import type {
  CareerAssessmentRecord,
  CareerReportRecord,
  ProjectSubmissionRecord,
  RoadmapTaskRecord,
} from '@/lib/types';

export async function getLatestUserReportBundle(userId: string) {
  const supabase = await createServerSupabaseClient();

  const { data: reportData } = await supabase
    .from('career_reports')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  const report = (reportData as CareerReportRecord | null) ?? null;

  if (!report) {
    return {
      assessment: null,
      report: null,
      tasks: [] as RoadmapTaskRecord[],
      submissions: [] as ProjectSubmissionRecord[],
    };
  }

  const [{ data: assessmentData }, { data: taskData }, { data: submissionData }] = await Promise.all([
    supabase.from('career_assessments').select('*').eq('id', report.assessment_id).maybeSingle(),
    supabase
      .from('roadmap_tasks')
      .select('*')
      .eq('report_id', report.id)
      .order('created_at', { ascending: true }),
    supabase
      .from('project_submissions')
      .select('*')
      .eq('report_id', report.id)
      .order('created_at', { ascending: false }),
  ]);

  return {
    assessment: (assessmentData as CareerAssessmentRecord | null) ?? null,
    report,
    tasks: (taskData as RoadmapTaskRecord[] | null) ?? [],
    submissions: (submissionData as ProjectSubmissionRecord[] | null) ?? [],
  };
}