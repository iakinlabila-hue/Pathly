import { createClient } from '@supabase/supabase-js';

import { getServiceRoleKey, getSupabaseEnv } from '@/lib/env';

export function createAdminSupabaseClient() {
  const { url } = getSupabaseEnv();

  return createClient(url, getServiceRoleKey(), {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}