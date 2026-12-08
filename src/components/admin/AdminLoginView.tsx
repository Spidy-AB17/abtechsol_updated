import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Lock, Mail, ShieldCheck } from 'lucide-react';
import { Logo } from '../brand/Logo';
import { Field, Notice, SubmitButton } from '../common/Form';
import { isAdminUser, signIn, signOut } from '../../services/authService';
import { authErrorMessage, validateEmail } from '../../services/validation';

interface AdminLoginViewProps {
  onGoHome: () => void;
}

// Access is decided by Supabase (password check + admin role in the signed token) and
// enforced again by row-level security on every query; this screen only collects credentials.
export const AdminLoginView: React.FC<AdminLoginViewProps> = ({ onGoHome }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailErr = validateEmail(email);
    setEmailError(emailErr);
    setError('');
    if (emailErr) return;
    if (!password) return setError('Enter your password.');

    setBusy(true);
    const { data, error: authError } = await signIn(email, password);
    if (authError) {
      setBusy(false);
      return setError(authErrorMessage(authError));
    }
    if (!isAdminUser(data.user)) {
      await signOut();
      setBusy(false);
      return setError("This account doesn't have admin access.");
    }
    // App picks up the new session via onAuthStateChange and renders the dashboard.
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 pt-28 pb-20 bg-[#F5F8FC] dark:bg-[#07121F] transition-colors">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to website</span>
          </button>
          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 font-semibold">
            <ShieldCheck className="w-3 h-3" />
            <span>Restricted area</span>
          </span>
        </div>

        <div className="bg-white dark:bg-[#0B1B2B] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-900/5 p-8 sm:p-9">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Logo variant="stacked" size="lg" />
            </div>
            <h1 className="text-2xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white">Admin sign in</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">For authorised AB TechSol staff only.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && <Notice kind="error">{error}</Notice>}
            <Field
              label="Email"
              icon={Mail}
              type="email"
              autoComplete="username"
              value={email}
              error={emailError}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => email && setEmailError(validateEmail(email))}
            />
            <Field
              label="Password"
              icon={Lock}
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <SubmitButton busy={busy} busyLabel="Verifying…" className="mt-2">
              <span>Sign in</span>
              <ArrowRight className="w-4 h-4" />
            </SubmitButton>
          </form>
        </div>

        <p className="text-center text-[11px] text-slate-500 dark:text-slate-400 mt-6">
          Repeated failed attempts are rate-limited by the server.
        </p>
      </div>
    </div>
  );
};
