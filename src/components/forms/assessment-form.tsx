'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';

import type {
  CareerStatus,
  LearningBudget,
  LearningTimeline,
  PreferredWorkStyle,
  UserProfile,
} from '@/lib/types';

const careerStatusOptions: CareerStatus[] = [
  'Student',
  'Fresh graduate',
  'Employed',
  'Unemployed',
  'Career switcher',
  'Freelancer',
  'Founder',
];

const workStyleOptions: PreferredWorkStyle[] = [
  'Remote',
  'Hybrid',
  'Onsite',
  'Freelance',
  'Full-time',
  'Flexible',
];

const timelineOptions: LearningTimeline[] = ['30 days', '60 days', '90 days'];

const budgetOptions: LearningBudget[] = ['Free only', 'Low budget', 'Paid courses allowed'];

const loadingSteps = [
  'Understanding your background',
  'Reviewing your skills',
  'Comparing possible career paths',
  'Finding your skill gaps',
  'Building your roadmap',
  'Preparing your next steps',
];

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <label className="mb-2 block text-sm font-medium text-obsidian">{children}</label>;
}

export function AssessmentForm({ profile }: { profile: UserProfile }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch('/api/assessments', {
        method: 'POST',
        body: formData,
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error || 'Could not generate your report.');
      }

      router.push('/report');
      router.refresh();
    } catch (submissionError) {
      setIsSubmitting(false);
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : 'Could not generate your report.',
      );
    }
  }

  if (isSubmitting) {
    return (
      <div className="panel p-8 md:p-10">
        <div className="eyebrow">Analyzing your career direction…</div>
        <h2 className="section-title mt-4">Pathly is building your report.</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-obsidian/72">
          This usually takes a short moment. The system is diagnosing your direction, finding the clearest path, and generating your roadmap.
        </p>
        <div className="mt-8 space-y-4">
          {loadingSteps.map((step, index) => (
            <div key={step} className="flex items-center gap-4 rounded-3xl bg-white px-5 py-4 shadow-panel">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-jade/10 font-display text-lg font-semibold text-jade">
                {index + 1}
              </div>
              <div className="text-sm font-medium text-obsidian/78">{step}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <section className="panel p-6 md:p-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <FieldLabel>Full name</FieldLabel>
            <input name="full_name" defaultValue={profile.full_name || ''} required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" />
          </div>
          <div>
            <FieldLabel>Email</FieldLabel>
            <input name="email" defaultValue={profile.email} readOnly className="w-full rounded-2xl border border-obsidian/10 bg-slate-50 px-4 py-3 text-sm text-obsidian/70" />
          </div>
          <div>
            <FieldLabel>Current career status</FieldLabel>
            <select name="career_status" required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm">
              {careerStatusOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div>
            <FieldLabel>Highest education level</FieldLabel>
            <input name="education_level" required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="BSc, HND, MSc, Self-taught, etc." />
          </div>
          <div>
            <FieldLabel>Course studied</FieldLabel>
            <input name="course_studied" required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Computer Science, Accounting, Marketing..." />
          </div>
          <div>
            <FieldLabel>Current role</FieldLabel>
            <input name="current_role" className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Intern, freelancer, support rep..." />
          </div>
          <div className="md:col-span-2">
            <FieldLabel>Work experience</FieldLabel>
            <textarea name="work_experience" rows={4} className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Briefly describe your work history, internships, freelance work, or major school responsibilities." />
          </div>
        </div>
      </section>

      <section className="panel p-6 md:p-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <FieldLabel>Skills you currently have</FieldLabel>
            <textarea name="current_skills" rows={4} required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Use commas or new lines: communication, research, Excel..." />
          </div>
          <div>
            <FieldLabel>Tools you know</FieldLabel>
            <textarea name="tools_known" rows={4} className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Google Sheets, Canva, Figma, SQL..." />
          </div>
          <div>
            <FieldLabel>Things you enjoy doing</FieldLabel>
            <textarea name="enjoys_doing" rows={4} required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Problem-solving, writing, helping people, visuals..." />
          </div>
          <div>
            <FieldLabel>Things you dislike doing</FieldLabel>
            <textarea name="dislikes_doing" rows={4} className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Cold calling, repetitive admin tasks, heavy sales..." />
          </div>
          <div>
            <FieldLabel>Strengths</FieldLabel>
            <textarea name="strengths" rows={4} required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Persistence, communication, organization..." />
          </div>
          <div>
            <FieldLabel>Weaknesses</FieldLabel>
            <textarea name="weaknesses" rows={4} className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Overthinking, inconsistent focus, low confidence..." />
          </div>
          <div>
            <FieldLabel>Career paths you are considering</FieldLabel>
            <textarea name="career_paths_considered" rows={4} required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Data analyst, UX designer, project manager..." />
          </div>
          <div>
            <FieldLabel>Career goal</FieldLabel>
            <textarea name="career_goal" rows={4} required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Describe the type of work and life outcome you want over the next year." />
          </div>
        </div>
      </section>

      <section className="panel p-6 md:p-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <FieldLabel>Preferred work style</FieldLabel>
            <select name="preferred_work_style" required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm">
              {workStyleOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div>
            <FieldLabel>Income goal</FieldLabel>
            <input name="income_goal" required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="₦300,000/month, $1,000/month, etc." />
          </div>
          <div>
            <FieldLabel>Preferred job market or country</FieldLabel>
            <input name="job_market" required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Nigeria, Kenya, remote global market..." />
          </div>
          <div>
            <FieldLabel>Learning timeline</FieldLabel>
            <select name="learning_timeline" required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm">
              {timelineOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div>
            <FieldLabel>Hours available weekly</FieldLabel>
            <input name="hours_available" required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="5 hours, 10 hours, weekends only..." />
          </div>
          <div>
            <FieldLabel>Learning budget</FieldLabel>
            <select name="learning_budget" required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm">
              {budgetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="panel p-6 md:p-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <FieldLabel>CV upload</FieldLabel>
            <input name="cv_file" type="file" accept=".pdf,.doc,.docx,.txt" className="w-full rounded-2xl border border-dashed border-obsidian/20 bg-white px-4 py-3 text-sm" />
            <p className="mt-2 text-xs text-obsidian/55">Optional. You can also paste your CV text below for AI analysis.</p>
          </div>
          <div>
            <FieldLabel>LinkedIn or profile text</FieldLabel>
            <textarea name="linkedin_text" rows={5} className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Paste your LinkedIn summary, project list, or profile text if available." />
          </div>
          <div className="md:col-span-2">
            <FieldLabel>CV text</FieldLabel>
            <textarea name="cv_text" rows={6} className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Paste your CV content here if you want the AI to analyze it directly." />
          </div>
        </div>
      </section>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-sm leading-6 text-obsidian/64">
          Your report will include a clarity summary, best-fit career path, skill gaps, roadmap, and portfolio project suggestion.
        </p>
        <button type="submit" className="rounded-full bg-obsidian px-6 py-3 text-sm font-semibold text-white transition hover:bg-obsidian/88">
          Generate My Career Report
        </button>
      </div>
    </form>
  );
}