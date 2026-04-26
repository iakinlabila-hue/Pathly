import { NextResponse } from 'next/server';

import { generateCareerReport } from '@/lib/ai';
import { getStorageBucket } from '@/lib/env';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { AssessmentInput, CareerAssessmentRecord, CareerReportRecord } from '@/lib/types';
import { splitList } from '@/lib/utils';

function readString(formData: FormData, field: string) {
  const value = formData.get(field);
  return typeof value === 'string' ? value.trim() : '';
}

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const input: AssessmentInput = {
      full_name: readString(formData, 'full_name'),
      email: readString(formData, 'email') || user.email || '',
      career_status: readString(formData, 'career_status') as AssessmentInput['career_status'],
      education_level: readString(formData, 'education_level'),
      course_studied: readString(formData, 'course_studied'),
      current_role: readString(formData, 'current_role'),
      work_experience: readString(formData, 'work_experience'),
      current_skills: readString(formData, 'current_skills'),
      tools_known: readString(formData, 'tools_known'),
      enjoys_doing: readString(formData, 'enjoys_doing'),
      dislikes_doing: readString(formData, 'dislikes_doing'),
      strengths: readString(formData, 'strengths'),
      weaknesses: readString(formData, 'weaknesses'),
      career_paths_considered: readString(formData, 'career_paths_considered'),
      preferred_work_style: readString(formData, 'preferred_work_style') as AssessmentInput['preferred_work_style'],
      income_goal: readString(formData, 'income_goal'),
      job_market: readString(formData, 'job_market'),
      learning_timeline: readString(formData, 'learning_timeline') as AssessmentInput['learning_timeline'],
      hours_available: readString(formData, 'hours_available'),
      learning_budget: readString(formData, 'learning_budget') as AssessmentInput['learning_budget'],
      career_goal: readString(formData, 'career_goal'),
      cv_text: readString(formData, 'cv_text'),
      linkedin_text: readString(formData, 'linkedin_text'),
    };

    let cvFileUrl: string | null = null;
    const cvFile = formData.get('cv_file');

    if (cvFile instanceof File && cvFile.size > 0) {
      const storagePath = `${user.id}/${Date.now()}-${cvFile.name}`;
      const bucket = getStorageBucket();
      const { error: uploadError } = await supabase.storage.from(bucket).upload(storagePath, cvFile, {
        contentType: cvFile.type || 'application/octet-stream',
      });

      if (!uploadError) {
        const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(storagePath);
        cvFileUrl = urlData.publicUrl;
      }
    }

    await supabase.from('users').upsert(
      {
        id: user.id,
        email: user.email,
        full_name: input.full_name,
        plan: 'free',
      },
      { onConflict: 'id', ignoreDuplicates: false },
    );

    const { data: assessmentData, error: assessmentError } = await supabase
      .from('career_assessments')
      .insert({
        user_id: user.id,
        career_status: input.career_status,
        education_level: input.education_level,
        course_studied: input.course_studied,
        current_role: input.current_role,
        work_experience: input.work_experience,
        current_skills: splitList(input.current_skills),
        tools_known: splitList(input.tools_known),
        enjoys_doing: splitList(input.enjoys_doing),
        dislikes_doing: splitList(input.dislikes_doing),
        strengths: splitList(input.strengths),
        weaknesses: splitList(input.weaknesses),
        career_paths_considered: splitList(input.career_paths_considered),
        preferred_work_style: input.preferred_work_style,
        income_goal: input.income_goal,
        job_market: input.job_market,
        learning_timeline: input.learning_timeline,
        hours_available: input.hours_available,
        learning_budget: input.learning_budget,
        career_goal: input.career_goal,
        cv_text: input.cv_text || null,
        linkedin_text: input.linkedin_text || null,
        cv_file_url: cvFileUrl,
      })
      .select('*')
      .single();

    if (assessmentError || !assessmentData) {
      throw new Error(assessmentError?.message || 'Could not save the assessment.');
    }

    const assessment = assessmentData as CareerAssessmentRecord;
    const report = await generateCareerReport(input);

    const { data: reportData, error: reportError } = await supabase
      .from('career_reports')
      .insert({
        user_id: user.id,
        assessment_id: assessment.id,
        ai_report_json: report,
        best_fit_path: report.best_fit_path.career_path,
      })
      .select('*')
      .single();

    if (reportError || !reportData) {
      throw new Error(reportError?.message || 'Could not save the AI report.');
    }

    const savedReport = reportData as CareerReportRecord;
    const roadmapTasks = report.career_roadmap.flatMap((week) =>
      week.tasks.map((task) => ({
        user_id: user.id,
        report_id: savedReport.id,
        week: week.week,
        theme: week.theme,
        task,
        status: 'not_started',
      })),
    );

    if (roadmapTasks.length) {
      const { error: taskError } = await supabase.from('roadmap_tasks').insert(roadmapTasks);

      if (taskError) {
        throw new Error(taskError.message);
      }
    }

    return NextResponse.json({ reportId: savedReport.id });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Could not generate your report.',
      },
      { status: 500 },
    );
  }
}