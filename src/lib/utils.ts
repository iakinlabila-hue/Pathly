import { clsx, type ClassValue } from 'clsx';

import type { Plan, RoadmapTaskRecord } from '@/lib/types';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function splitList(value: string) {
  return value
    .split(/\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function isPaidPlan(plan: Plan | null | undefined) {
  return plan === 'pro' || plan === 'premium';
}

export function getPlanLabel(plan: Plan | null | undefined) {
  switch (plan) {
    case 'pro':
      return 'Pro';
    case 'premium':
      return 'Premium';
    default:
      return 'Free';
  }
}

export function calculateRoadmapProgress(tasks: RoadmapTaskRecord[]) {
  if (!tasks.length) {
    return 0;
  }

  const completed = tasks.filter((task) => task.status === 'completed').length;
  return Math.round((completed / tasks.length) * 100);
}

export function groupTasksByWeek(tasks: RoadmapTaskRecord[]) {
  return tasks.reduce<Record<string, RoadmapTaskRecord[]>>((accumulator, task) => {
    accumulator[task.week] = accumulator[task.week] || [];
    accumulator[task.week].push(task);
    return accumulator;
  }, {});
}

export function truncateList(items: string[], limit: number) {
  return items.slice(0, limit);
}