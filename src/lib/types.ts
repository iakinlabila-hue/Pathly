export type Plan = 'free' | 'pro' | 'premium';

export type TaskStatus = 'not_started' | 'in_progress' | 'completed';

export type CareerStatus =
  | 'Student'
  | 'Fresh graduate'
  | 'Employed'
  | 'Unemployed'
  | 'Career switcher'
  | 'Freelancer'
  | 'Founder';

export type PreferredWorkStyle =
  | 'Remote'
  | 'Hybrid'
  | 'Onsite'
  | 'Freelance'
  | 'Full-time'
  | 'Flexible';

export type LearningTimeline = '30 days' | '60 days' | '90 days';

export type LearningBudget =
  | 'Free only'
  | 'Low budget'
  | 'Paid courses allowed';

export interface UserProfile {
  id: string;
  full_name: string | null;
  email: string;
  plan: Plan;
  created_at: string;
}

export interface AssessmentInput {
  full_name: string;
  email: string;
  career_status: CareerStatus;
  education_level: string;
  course_studied: string;
  current_role: string;
  work_experience: string;
  current_skills: string;
  tools_known: string;
  enjoys_doing: string;
  dislikes_doing: string;
  strengths: string;
  weaknesses: string;
  career_paths_considered: string;
  preferred_work_style: PreferredWorkStyle;
  income_goal: string;
  job_market: string;
  learning_timeline: LearningTimeline;
  hours_available: string;
  learning_budget: LearningBudget;
  career_goal: string;
  cv_text: string;
  linkedin_text: string;
}

export interface CareerAssessmentRecord {
  id: string;
  user_id: string;
  career_status: string;
  education_level: string;
  course_studied: string;
  current_role: string;
  work_experience: string;
  current_skills: string[];
  tools_known: string[];
  enjoys_doing: string[];
  dislikes_doing: string[];
  strengths: string[];
  weaknesses: string[];
  career_paths_considered: string[];
  preferred_work_style: string;
  income_goal: string;
  job_market: string;
  learning_timeline: string;
  hours_available: string;
  learning_budget: string;
  career_goal: string;
  cv_text: string | null;
  linkedin_text: string | null;
  cv_file_url?: string | null;
  created_at: string;
}

export interface RecommendedPath {
  career_path: string;
  fit_score: number;
  why_it_fits: string;
  existing_strengths: string[];
  skills_to_build: string[];
  tools_to_learn: string[];
  entry_level_roles: string[];
  difficulty_level: string;
  estimated_time_to_readiness: string;
  first_step: string;
}

export interface SkillGapReport {
  current_skills: string[];
  transferable_skills: string[];
  missing_core_skills: string[];
  missing_tools: string[];
  missing_portfolio_proof: string[];
  priority_skills: string[];
  skills_to_ignore_for_now: string[];
  biggest_gap: string;
}

export interface CareerRoadmapWeek {
  week: string;
  theme: string;
  learning_goals: string[];
  tasks: string[];
  practical_exercise: string;
  expected_output: string;
  completion_metric: string;
}

export interface PortfolioProject {
  project_title: string;
  project_brief: string;
  skills_practiced: string[];
  tools_needed: string[];
  deliverables: string[];
  submission_checklist: string[];
  portfolio_description: string;
}

export interface CareerReportPayload {
  career_clarity_summary: string;
  career_confusion_diagnosis: string;
  recommended_paths: RecommendedPath[];
  best_fit_path: {
    career_path: string;
    reason: string;
  };
  skill_gap_report: SkillGapReport;
  career_roadmap: CareerRoadmapWeek[];
  portfolio_project: PortfolioProject;
  next_best_action: string;
}

export interface CareerReportRecord {
  id: string;
  user_id: string;
  assessment_id: string;
  ai_report_json: CareerReportPayload;
  best_fit_path: string;
  created_at: string;
}

export interface RoadmapTaskRecord {
  id: string;
  user_id: string;
  report_id: string;
  week: string;
  theme: string;
  task: string;
  status: TaskStatus;
  created_at: string;
  updated_at: string;
}

export interface ProjectSubmissionRecord {
  id: string;
  user_id: string;
  report_id: string;
  project_title: string;
  project_description: string;
  project_link: string | null;
  file_url: string | null;
  notes: string | null;
  status: string;
  created_at: string;
}