import { AssessmentForm } from '@/components/forms/assessment-form';
import { requireUser } from '@/lib/auth';

export default async function AssessmentPage() {
  const { profile } = await requireUser();

  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 max-w-3xl">
          <div className="eyebrow">Career Clarity Assessment</div>
          <h1 className="section-title mt-4">Tell Pathly where you are so it can tell you where to go next.</h1>
          <p className="mt-4 text-base leading-7 text-obsidian/72">
            This assessment helps Pathly understand your background, strengths, learning constraints, and possible directions. The more specific you are, the more practical the report becomes.
          </p>
        </div>
        <AssessmentForm profile={profile} />
      </div>
    </div>
  );
}