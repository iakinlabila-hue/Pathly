'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';

export function ProjectSubmissionForm({ reportId }: { reportId: string }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);
    setError(null);

    const formData = new FormData(event.currentTarget);
    formData.set('report_id', reportId);

    try {
      const response = await fetch('/api/project-submissions', {
        method: 'POST',
        body: formData,
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error || 'Could not save your submission.');
      }

      setMessage('Project submission saved.');
      (event.currentTarget as HTMLFormElement).reset();
      router.refresh();
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : 'Could not save your submission.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="panel p-6 md:p-8">
      <h3 className="font-display text-2xl font-semibold text-obsidian">Submit your project</h3>
      <p className="mt-2 text-sm leading-7 text-obsidian/68">
        Add your project link, notes, or upload the file so you can keep a record of your proof-of-work progress.
      </p>

      {message ? (
        <div className="mt-5 rounded-2xl border border-jade/20 bg-jade/10 px-4 py-3 text-sm text-jade">
          {message}
        </div>
      ) : null}

      {error ? (
        <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-obsidian">Project title</label>
          <input name="project_title" required className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="My portfolio project" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-obsidian">Project link</label>
          <input name="project_link" className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="https://..." />
        </div>
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-obsidian">Project description</label>
          <textarea name="project_description" required rows={5} className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Describe the problem, what you built, and what you learned." />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-obsidian">Upload file</label>
          <input name="file" type="file" className="w-full rounded-2xl border border-dashed border-obsidian/20 bg-white px-4 py-3 text-sm" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-obsidian">Notes</label>
          <textarea name="notes" rows={4} className="w-full rounded-2xl border border-obsidian/10 bg-white px-4 py-3 text-sm" placeholder="Anything you want to remember for later review." />
        </div>
      </div>

      <button type="submit" disabled={isSubmitting} className="mt-6 rounded-full bg-obsidian px-5 py-3 text-sm font-semibold text-white transition hover:bg-obsidian/88 disabled:cursor-not-allowed disabled:opacity-60">
        {isSubmitting ? 'Saving submission...' : 'Save project submission'}
      </button>
    </form>
  );
}