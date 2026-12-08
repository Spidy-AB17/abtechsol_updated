// Client-side checks for instant, inline feedback. The server re-checks everything
// (Supabase Auth password policy + Postgres CHECK constraints), so these are UX, not security.

export const validateEmail = (value: string): string => {
  const v = value.trim();
  if (!v) return 'Enter your email address.';
  if (v.length > 254 || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/.test(v)) return 'Enter a valid email address.';
  return '';
};

export const passwordChecks = (p: string) => [
  { label: '8+ characters', ok: p.length >= 8 },
  { label: 'A letter', ok: /[A-Za-z]/.test(p) },
  { label: 'A number', ok: /\d/.test(p) },
];

export const validateNewPassword = (p: string): string => {
  if (p.length > 72) return 'Use 72 characters or fewer.';
  return passwordChecks(p).every((c) => c.ok) ? '' : 'Use at least 8 characters, including a letter and a number.';
};

export const validateName = (value: string): string => {
  const v = value.trim();
  return v.length >= 2 && v.length <= 120 ? '' : 'Enter your full name.';
};

export const validatePhone = (value: string): string =>
  /^\+?[0-9][0-9 ()-]{6,18}[0-9]$/.test(value.trim()) ? '' : 'Enter a valid phone number, e.g. +91 98765 43210.';

export const validateHttpsUrl = (value: string): string => {
  const v = value.trim();
  if (!v) return '';
  try {
    return new URL(v).protocol === 'https:' && v.length <= 300 ? '' : 'Use a full https:// link.';
  } catch {
    return 'Use a full https:// link.';
  }
};

type AuthErrorLike = { message?: string; code?: string; status?: number } | null | undefined;

// Clear messages that never reveal whether an account exists.
export function authErrorMessage(err: AuthErrorLike): string {
  if (!err) return '';
  const code = err.code || '';
  if (code === 'invalid_credentials') return 'Email or password is incorrect.';
  if (code === 'email_not_confirmed') return 'Please confirm your email first. Check your inbox for the link.';
  if (code === 'weak_password') return 'That password is too weak. Use at least 8 characters with a letter and a number.';
  if (code === 'same_password') return 'Choose a password different from your current one.';
  if (code.startsWith('over_') || err.status === 429) return 'Too many attempts. Please wait a minute and try again.';
  if (code === 'user_already_exists' || code === 'email_exists')
    return 'Could not create the account. If you already have one, sign in or reset your password.';
  if (/fetch|network/i.test(err.message || '')) return 'Could not reach the server. Check your connection and try again.';
  return 'Something went wrong. Please try again.';
}
