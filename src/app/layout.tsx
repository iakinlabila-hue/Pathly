import type { Metadata } from 'next';
import { DM_Sans, Space_Grotesk } from 'next/font/google';

import { Navigation } from '@/components/navigation';
import { publicEnv } from '@/lib/env';
import { getOptionalAuth } from '@/lib/auth';

import './globals.css';

const bodyFont = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
});

const displayFont = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: `${publicEnv.appName} | AI Career Clarity Platform`,
  description:
    'AI-powered career clarity reports, skill gap analysis, and action-based roadmaps for people who need direction before taking another course.',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, profile } = await getOptionalAuth();

  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body className="font-sans antialiased">
        <Navigation isLoggedIn={Boolean(user)} profile={profile} />
        <main>{children}</main>
      </body>
    </html>
  );
}