/**
 * Authentication for admins and students, backed by Supabase Auth.
 * Passwords are verified and hashed server-side; no credentials live in this bundle.
 * Admin rights come from app_metadata.role === 'admin', which only the service role can set,
 * and every table is protected by row-level security (see supabase/migrations).
 */
import type { User } from '@supabase/supabase-js';
import { supabase } from './supabaseClient';

export const isAdminUser = (user?: User | null): boolean => user?.app_metadata?.role === 'admin';

const appUrl = (suffix: string) => `${window.location.origin}/${suffix}`;

export const signIn = (email: string, password: string) =>
  supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });

export const signUpStudent = (input: { email: string; password: string; fullName: string; phone: string }) =>
  supabase.auth.signUp({
    email: input.email.trim().toLowerCase(),
    password: input.password,
    options: {
      emailRedirectTo: appUrl('#student'),
      data: { full_name: input.fullName.trim(), phone: input.phone.trim() },
    },
  });

export const resendConfirmation = (email: string) =>
  supabase.auth.resend({
    type: 'signup',
    email: email.trim().toLowerCase(),
    options: { emailRedirectTo: appUrl('#student') },
  });

export const sendPasswordReset = (email: string) =>
  supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
    redirectTo: appUrl('?auth=recovery#student'),
  });

export const updatePassword = (password: string) => supabase.auth.updateUser({ password });

export const signOut = () => supabase.auth.signOut();
