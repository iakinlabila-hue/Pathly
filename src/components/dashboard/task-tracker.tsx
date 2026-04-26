'use client';

import { useMemo, useState } from 'react';

import type { CareerRoadmapWeek, RoadmapTaskRecord, TaskStatus } from '@/lib/types';
import { calculateRoadmapProgress, groupTasksByWeek } from '@/lib/utils';

interface TaskTrackerProps {
  weeks: CareerRoadmapWeek[];
  initialTasks: RoadmapTaskRecord[];
  interactive: boolean;
}

const statuses: { label: string; value: TaskStatus }[] = [
  { label: 'Not started', value: 'not_started' },
  { label: 'In progress', value: 'in_progress' },
  { label: 'Completed', value: 'completed' },
];

export function TaskTracker({ weeks, initialTasks, interactive }: TaskTrackerProps) {
  const [tasks, setTasks] = useState(initialTasks);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const grouped = useMemo(() => groupTasksByWeek(tasks), [tasks]);
  const progress = calculateRoadmapProgress(tasks);

  async function updateTask(taskId: string, status: TaskStatus) {
    if (!interactive) {
      return;
    }

    const previous = tasks;
    setPendingId(taskId);
    setTasks((current) =>
      current.map((task) => (task.id === taskId ? { ...task, status } : task)),
    );

    const response = await fetch(`/api/tasks/${taskId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      setTasks(previous);
    }

    setPendingId(null);
  }

  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="eyebrow">Roadmap progress</div>
            <h2 className="font-display text-3xl font-semibold text-obsidian">{progress}% complete</h2>
          </div>
          <div className="h-3 w-full rounded-full bg-obsidian/8 md:max-w-sm">
            <div className="h-3 rounded-full bg-jade transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {weeks.map((week) => {
        const weekTasks = grouped[week.week] || [];

        return (
          <article key={week.week} className="panel p-6 md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="eyebrow">{week.week}</div>
                <h3 className="font-display text-2xl font-semibold text-obsidian">{week.theme}</h3>
              </div>
              <div className="rounded-full bg-jade/10 px-4 py-2 text-sm font-medium text-jade">
                {week.completion_metric}
              </div>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="space-y-5">
                <div>
                  <div className="text-sm font-semibold text-obsidian">Learning goals</div>
                  <ul className="mt-3 space-y-2 text-sm leading-7 text-obsidian/72">
                    {week.learning_goals.map((goal) => (
                      <li key={goal}>{goal}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-sm font-semibold text-obsidian">Practical exercise</div>
                  <p className="mt-3 text-sm leading-7 text-obsidian/72">{week.practical_exercise}</p>
                </div>
                <div>
                  <div className="text-sm font-semibold text-obsidian">Expected output</div>
                  <p className="mt-3 text-sm leading-7 text-obsidian/72">{week.expected_output}</p>
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-obsidian">Weekly tasks</div>
                <div className="mt-4 space-y-4">
                  {week.tasks.map((taskText, index) => {
                    const task = weekTasks[index];

                    return (
                      <div key={`${week.week}-${taskText}`} className="rounded-3xl bg-white p-5 shadow-panel">
                        <p className="text-sm leading-7 text-obsidian/76">{taskText}</p>
                        {interactive && task ? (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {statuses.map((status) => (
                              <button
                                key={status.value}
                                type="button"
                                disabled={pendingId === task.id}
                                onClick={() => updateTask(task.id, status.value)}
                                className={`rounded-full px-3 py-2 text-xs font-semibold transition ${
                                  task.status === status.value
                                    ? 'bg-obsidian text-white'
                                    : 'border border-obsidian/10 bg-white text-obsidian/70'
                                }`}
                              >
                                {status.label}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="mt-4 rounded-full bg-obsidian/5 px-3 py-2 text-xs font-medium text-obsidian/60">
                            Preview only on Free plan
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}