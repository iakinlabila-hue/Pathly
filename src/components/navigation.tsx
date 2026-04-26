import type { Route } from 'next';
import Link from 'next/link';

import { logoutAction } from '@/app/actions/auth';
import type { UserProfile } from '@/lib/types';
import { cn, getPlanLabel } from '@/lib/utils';

interface NavigationProps {
    isLoggedIn: boolean;
    profile: UserProfile | null;
}

interface NavLink {
    href: string;
    label: string;
    useAnchor?: boolean;
}

const loggedOutLinks: NavLink[] = [
    { href: '/', label: 'Home' },
    { href: '/#how-it-works', label: 'How It Works', useAnchor: true },
    { href: '/pricing', label: 'Pricing' },
    { href: '/login', label: 'Login' },
];

const loggedInLinks: NavLink[] = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/report', label: 'Career Report' },
    { href: '/skill-gap', label: 'Skill Gap' },
    { href: '/roadmap', label: 'Roadmap' },
    { href: '/project', label: 'Project' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/account', label: 'Account' },
];

export function Navigation({ isLoggedIn, profile }: NavigationProps) {
    const links = isLoggedIn ? loggedInLinks : loggedOutLinks;

    return (
        <header className="sticky top-0 z-40 border-b border-white/20 bg-sand/85 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
                <Link href="/" className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-obsidian text-lg font-semibold text-white">
                        P
                    </div>
                    <div>
                        <div className="font-display text-lg font-bold text-obsidian">Pathly</div>
                        <div className="text-xs uppercase tracking-[0.24em] text-obsidian/55">
                            AI Career Navigator
                        </div>
                    </div>
                </Link>

                <nav className="hidden items-center gap-2 lg:flex">
                    {links.map((link) => (
                        link.useAnchor ? (
                            <a
                                key={link.href}
                                href={link.href}
                                className="rounded-full px-4 py-2 text-sm font-medium text-obsidian/78 transition hover:bg-white/80 hover:text-obsidian"
                            >
                                {link.label}
                            </a>
                        ) : (
                            <Link
                                key={link.href}
                                href={link.href as Route}
                                className="rounded-full px-4 py-2 text-sm font-medium text-obsidian/78 transition hover:bg-white/80 hover:text-obsidian"
                            >
                                {link.label}
                            </Link>
                        )
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    {isLoggedIn && profile ? (
                        <>
                            <div className="hidden rounded-full bg-white px-4 py-2 text-sm text-obsidian/78 shadow-panel sm:block">
                                <span className="font-semibold text-obsidian">{profile.full_name || 'Your account'}</span>
                                <span className="ml-2 text-xs uppercase tracking-[0.2em] text-jade">
                                    {getPlanLabel(profile.plan)}
                                </span>
                            </div>
                            <form action={logoutAction}>
                                <button
                                    type="submit"
                                    className={cn(
                                        'rounded-full border border-obsidian/10 bg-white px-4 py-2 text-sm font-semibold text-obsidian transition',
                                        'hover:border-obsidian/20 hover:bg-obsidian hover:text-white',
                                    )}
                                >
                                    Logout
                                </button>
                            </form>
                        </>
                    ) : (
                        <Link
                            href="/signup"
                            className="rounded-full bg-obsidian px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-obsidian/85"
                        >
                            Get Started
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
}