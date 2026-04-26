import type { LucideIcon } from 'lucide-react';
import type { Route } from 'next';
import Link from 'next/link';

interface DashboardCardProps {
    title: string;
    value: string;
    description: string;
    href?: Route;
    icon: LucideIcon;
}

export function DashboardCard({ title, value, description, href, icon: Icon }: DashboardCardProps) {
    const content = (
        <article className="panel h-full p-6 transition hover:-translate-y-0.5">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.3em] text-jade">{title}</div>
                    <div className="mt-4 font-display text-3xl font-semibold text-obsidian">{value}</div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-obsidian text-white">
                    <Icon className="h-5 w-5" />
                </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-obsidian/70">{description}</p>
        </article>
    );

    if (!href) {
        return content;
    }

    return <Link href={href}>{content}</Link>;
}