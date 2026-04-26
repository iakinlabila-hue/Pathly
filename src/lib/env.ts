const appName = process.env.NEXT_PUBLIC_APP_NAME?.trim() || 'Pathly';

function requireValue(value: string | undefined, label: string) {
  if (!value) {
    throw new Error(`Missing required environment variable: ${label}`);
  }

  return value;
}

export const publicEnv = {
  appName,
  appUrl: process.env.NEXT_PUBLIC_APP_URL?.trim() || 'http://localhost:3000',
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
};

export function getSupabaseEnv() {
  return {
    url: requireValue(publicEnv.supabaseUrl, 'NEXT_PUBLIC_SUPABASE_URL'),
    anonKey: requireValue(
      publicEnv.supabaseAnonKey,
      'NEXT_PUBLIC_SUPABASE_ANON_KEY',
    ),
  };
}

export function getServiceRoleKey() {
  return requireValue(
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    'SUPABASE_SERVICE_ROLE_KEY',
  );
}

export function getAdminEmails() {
  return (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
}

export function getStorageBucket() {
  return process.env.SUPABASE_STORAGE_BUCKET?.trim() || 'career-files';
}

export function getAiConfig() {
  return {
    provider: (process.env.AI_PROVIDER || 'openai').trim().toLowerCase(),
    model: (process.env.OPENAI_MODEL || 'gpt-4.1-mini').trim(),
    apiKey: process.env.OPENAI_API_KEY,
    baseUrl: process.env.OPENAI_BASE_URL?.trim(),
  };
}