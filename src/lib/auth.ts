import { cache } from 'react';
import { redirect } from 'next/navigation';
import type { User } from '@supabase/supabase-js';

import { getAdminEmails } from '@/lib/env';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { UserProfile } from '@/lib/types';

export const protectedRoutePrefixes = [
  '/dashboard',
  '/assessment',
  '/report',
  '/skill-gap',
  '/roadmap',
  '/project',
  '/account',
  '/admin',
];

export const getOptionalAuth = cache(async () => {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      user: null,
      profile: null,
    };
  }

  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .maybeSingle<UserProfile>();

  return {
    user,
    profile: profile ?? null,
  };
});

export async function ensureUserProfile(user: User, fullName?: string | null) {
  const supabase = await createServerSupabaseClient();

  await supabase.from('users').upsert(
    {
      id: user.id,
      email: user.email,
      full_name:
        fullName ||
        (typeof user.user_metadata?.full_name === 'string'
          ? user.user_metadata.full_name
          : null),
      plan: 'free',
    },
    {
      onConflict: 'id',
      ignoreDuplicates: false,
    },
  );
}

export async function requireUser() {
  const auth = await getOptionalAuth();

  if (!auth.user) {
    redirect('/login');
  }

  if (!auth.profile) {
    await ensureUserProfile(auth.user);

    return {
      user: auth.user,
      profile: {
        id: auth.user.id,
        email: auth.user.email || '',
        full_name:
          typeof auth.user.user_metadata?.full_name === 'string'
            ? auth.user.user_metadata.full_name
            : null,
        plan: 'free' as const,
        created_at: new Date().toISOString(),
      },
    };
  }

  return {
    user: auth.user,
    profile: auth.profile,
  };
}

export function isAdminEmail(email: string | null | undefined) {
  if (!email) {
    return false;
  }

  return getAdminEmails().includes(email.toLowerCase());
}