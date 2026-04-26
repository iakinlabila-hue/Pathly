'use server';

import { revalidatePath } from 'next/cache';
import type { Route } from 'next';
import { redirect } from 'next/navigation';

import { ensureUserProfile } from '@/lib/auth';
import { createServerSupabaseClient } from '@/lib/supabase/server';

function getField(formData: FormData, field: string) {
  const value = formData.get(field);
  return typeof value === 'string' ? value.trim() : '';
}

export async function loginAction(formData: FormData) {
  const email = getField(formData, 'email');
  const password = getField(formData, 'password');
  const nextPath = getField(formData, 'next') || '/dashboard';
  const safeNextPath = (nextPath.startsWith('/') ? nextPath : '/dashboard') as Route;
  const supabase = await createServerSupabaseClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    redirect(`/login?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath('/', 'layout');
  redirect(safeNextPath);
}

export async function signupAction(formData: FormData) {
  const fullName = getField(formData, 'full_name');
  const email = getField(formData, 'email');
  const password = getField(formData, 'password');
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });

  if (error) {
    redirect(`/signup?error=${encodeURIComponent(error.message)}`);
  }

  if (data.user) {
    await ensureUserProfile(data.user, fullName);
  }

  revalidatePath('/', 'layout');

  if (data.session) {
    redirect('/dashboard');
  }

  redirect('/login?message=Check your email to confirm your account.');
}

export async function logoutAction() {
  const supabase = await createServerSupabaseClient();

  await supabase.auth.signOut();
  revalidatePath('/', 'layout');
  redirect('/');
}