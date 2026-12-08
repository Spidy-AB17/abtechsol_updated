import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Circle,
  GraduationCap,
  KeyRound,
  Link2,
  Lock,
  LogOut,
  Mail,
  MailCheck,
  Phone,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { Logo } from '../brand/Logo';
import { Field, Notice, SubmitButton, inputClass } from '../common/Form';
import { programIcons } from './InternshipsView';
import { internshipPrograms, programById } from '../../data/internshipsData';
import { InternshipApplication, InternshipProgram, InternshipProgramId, PageId } from '../../types';
import {
  isAdminUser,
  resendConfirmation,
  sendPasswordReset,
  signIn,
  signOut,
  signUpStudent,
  updatePassword,
} from '../../services/authService';
import {
  authErrorMessage,
  passwordChecks,
  validateEmail,
  validateHttpsUrl,
  validateName,
  validateNewPassword,
  validatePhone,
} from '../../services/validation';
import { applyToProgram, listApplications } from '../../services/internshipService';

interface StudentPortalViewProps {
  session: Session | null;
  recoveryMode: boolean;
  onRecoveryDone: () => void;
  pendingProgram: InternshipProgramId | null;
  onPendingConsumed: () => void;
  onNavigate: (page: PageId) => void;
  authNotice?: string;
}

const spring = { type: 'spring' as const, bounce: 0, duration: 0.4 };

const PasswordRules: React.FC<{ password: string }> = ({ password }) => (
  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1" aria-label="Password requirements">
    {passwordChecks(password).map((c) => (
      <li key={c.label} className={`flex items-center gap-1.5 text-xs transition-colors ${c.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>
        {c.ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
        {c.label}
      </li>
    ))}
  </ul>
);

// ====================================================================== auth
type AuthMode = 'signin' | 'signup' | 'forgot' | 'check-email' | 'reset-sent';

const useCooldown = () => {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (!left) return;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  return [left, () => setLeft(60)] as const;
};

const AuthCard: React.FC<{ onNavigate: (p: PageId) => void }> = ({ onNavigate }) => {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [needsConfirm, setNeedsConfirm] = useState(false);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [cooldown, startCooldown] = useCooldown();

  const go = (m: AuthMode) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMode(m);
    setErrors({});
    setFormError('');
    setNotice('');
    setNeedsConfirm(false);
  };

  const blur = (key: string, fn: (v: string) => string, value: string) =>
    value && setErrors((e) => ({ ...e, [key]: fn(value) }));

  const validate = (fields: Record<string, string>) => {
    setErrors(fields);
    return Object.values(fields).every((v) => !v);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setNeedsConfirm(false);
    if (!validate({ email: validateEmail(email), password: password ? '' : 'Enter your password.' })) return;
    setBusy(true);
    const { error } = await signIn(email, password);
    setBusy(false);
    if (error) {
      setNeedsConfirm(error.code === 'email_not_confirmed');
      setFormError(authErrorMessage(error));
    }
    // success: App receives the session and this view switches to the dashboard
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const ok = validate({
      fullName: validateName(fullName),
      email: validateEmail(email),
      phone: validatePhone(phone),
      password: validateNewPassword(password),
    });
    if (!ok) return;
    setBusy(true);
    const { data, error } = await signUpStudent({ email, password, fullName, phone });
    setBusy(false);
    if (error) return setFormError(authErrorMessage(error));
    if (!data.session) {
      setPassword('');
      startCooldown();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setMode('check-email');
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate({ email: validateEmail(email) })) return;
    setBusy(true);
    const { error } = await sendPasswordReset(email);
    setBusy(false);
    if (error && error.status === 429) return setFormError(authErrorMessage(error));
    startCooldown();
    setMode('reset-sent'); // same message whether or not the account exists
  };

  const handleResend = async () => {
    setFormError('');
    const { error } = await resendConfirmation(email);
    if (error) return setFormError(authErrorMessage(error));
    startCooldown();
    setNotice('Confirmation email sent again.');
  };

  const tabs: { id: AuthMode; label: string }[] = [
    { id: 'signin', label: 'Sign in' },
    { id: 'signup', label: 'Create account' },
  ];

  return (
    <div className="w-full max-w-md">
      {(mode === 'signin' || mode === 'signup') && (
        <div role="tablist" className="grid grid-cols-2 p-1 rounded-2xl bg-slate-100 dark:bg-[#06101B] border border-slate-200 dark:border-slate-800 mb-7">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={mode === t.id}
              onClick={() => go(t.id)}
              className={`relative h-10 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                mode === t.id ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {mode === t.id && (
                <motion.span layoutId="auth-tab" transition={spring} className="absolute inset-0 rounded-xl bg-white dark:bg-[#0B1B2B] shadow-sm border border-slate-200/70 dark:border-slate-700/70" />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ ...spring, duration: 0.25 }}>
          {mode === 'signin' && (
            <form onSubmit={handleSignIn} noValidate className="space-y-4">
              <div className="mb-2">
                <h1 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.035em] text-[#0B1A33] dark:text-white">Welcome back</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Sign in to track your applications.</p>
              </div>
              {formError && (
                <Notice kind="error">
                  {formError}
                  {needsConfirm && (
                    <button type="button" disabled={cooldown > 0} onClick={handleResend} className="block mt-1 font-semibold underline disabled:no-underline disabled:opacity-60 cursor-pointer">
                      {cooldown > 0 ? `Resend available in ${cooldown}s` : 'Resend confirmation email'}
                    </button>
                  )}
                </Notice>
              )}
              {notice && <Notice kind="success">{notice}</Notice>}
              <Field label="Email" icon={Mail} type="email" autoComplete="email" value={email} error={errors.email}
                onChange={(e) => setEmail(e.target.value)} onBlur={() => blur('email', validateEmail, email)} />
              <Field label="Password" icon={Lock} type="password" autoComplete="current-password" value={password} error={errors.password}
                onChange={(e) => setPassword(e.target.value)} />
              <div className="flex justify-end -mt-1">
                <button type="button" onClick={() => go('forgot')} className="text-[13px] font-semibold text-[#0A84FF] hover:underline cursor-pointer">
                  Forgot password?
                </button>
              </div>
              <SubmitButton busy={busy} busyLabel="Signing in…">
                Sign in <ArrowRight className="w-4 h-4" />
              </SubmitButton>
            </form>
          )}

          {mode === 'signup' && (
            <form onSubmit={handleSignUp} noValidate className="space-y-4">
              <div className="mb-2">
                <h1 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.035em] text-[#0B1A33] dark:text-white">Create your account</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">One account for every internship you apply to.</p>
              </div>
              {formError && <Notice kind="error">{formError}</Notice>}
              <Field label="Full name" icon={User} autoComplete="name" value={fullName} error={errors.fullName}
                onChange={(e) => setFullName(e.target.value)} onBlur={() => blur('fullName', validateName, fullName)} />
              <Field label="Email" icon={Mail} type="email" autoComplete="email" value={email} error={errors.email}
                onChange={(e) => setEmail(e.target.value)} onBlur={() => blur('email', validateEmail, email)} />
              <Field label="Phone" icon={Phone} type="tel" autoComplete="tel" placeholder="+91 98765 43210" value={phone} error={errors.phone}
                onChange={(e) => setPhone(e.target.value)} onBlur={() => blur('phone', validatePhone, phone)} />
              <Field label="Password" icon={Lock} type="password" autoComplete="new-password" value={password} error={errors.password}
                onChange={(e) => setPassword(e.target.value)} hint={<PasswordRules password={password} />} />
              <SubmitButton busy={busy} busyLabel="Creating account…">
                Create account <ArrowRight className="w-4 h-4" />
              </SubmitButton>
              <p className="text-xs text-slate-500 dark:text-slate-400 text-center leading-relaxed">
                By creating an account you agree to our{' '}
                <button type="button" onClick={() => onNavigate('terms')} className="underline cursor-pointer">Terms</button> and{' '}
                <button type="button" onClick={() => onNavigate('privacy')} className="underline cursor-pointer">Privacy Policy</button>.
              </p>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleForgot} noValidate className="space-y-4">
              <button type="button" onClick={() => go('signin')} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer">
                <ArrowLeft className="w-4 h-4" /> Back to sign in
              </button>
              <div>
                <h1 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.035em] text-[#0B1A33] dark:text-white">Reset your password</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">We'll email you a secure link to choose a new one.</p>
              </div>
              {formError && <Notice kind="error">{formError}</Notice>}
              <Field label="Email" icon={Mail} type="email" autoComplete="email" value={email} error={errors.email}
                onChange={(e) => setEmail(e.target.value)} onBlur={() => blur('email', validateEmail, email)} />
              <SubmitButton busy={busy} busyLabel="Sending…">Send reset link</SubmitButton>
            </form>
          )}

          {(mode === 'check-email' || mode === 'reset-sent') && (
            <div className="text-center">
              <span className="mx-auto w-16 h-16 rounded-2xl bg-[#0A84FF]/10 text-[#0A84FF] flex items-center justify-center">
                <MailCheck className="w-8 h-8" />
              </span>
              <h1 className="mt-6 font-display font-semibold text-2xl tracking-[-0.035em] text-[#0B1A33] dark:text-white">Check your inbox</h1>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {mode === 'check-email' ? (
                  <>We sent a confirmation link to <strong className="text-slate-900 dark:text-white">{email.trim()}</strong>. Open it on this device to activate your account.</>
                ) : (
                  <>If an account exists for <strong className="text-slate-900 dark:text-white">{email.trim()}</strong>, a password reset link is on its way.</>
                )}
              </p>
              <div className="mt-6 space-y-3">
                {formError && <Notice kind="error">{formError}</Notice>}
                {notice && <Notice kind="success">{notice}</Notice>}
                {mode === 'check-email' && (
                  <button
                    onClick={handleResend}
                    disabled={cooldown > 0}
                    className="w-full h-11 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-200 disabled:opacity-60 cursor-pointer disabled:cursor-default"
                  >
                    {cooldown > 0 ? `Resend email in ${cooldown}s` : 'Resend email'}
                  </button>
                )}
                <button onClick={() => go('signin')} className="w-full h-11 rounded-xl text-sm font-semibold text-[#0A84FF] hover:bg-[#0A84FF]/5 cursor-pointer">
                  Back to sign in
                </button>
              </div>
              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">Can't find it? Check spam or promotions.</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const SetNewPassword: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validateNewPassword(password);
    if (v) return setError(v);
    setBusy(true);
    const { error: err } = await updatePassword(password);
    setBusy(false);
    if (err) return setError(authErrorMessage(err));
    onDone();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-md space-y-4">
      <span className="w-14 h-14 rounded-2xl bg-[#0A84FF]/10 text-[#0A84FF] flex items-center justify-center">
        <KeyRound className="w-7 h-7" />
      </span>
      <div>
        <h1 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.035em] text-[#0B1A33] dark:text-white">Choose a new password</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">You'll stay signed in on this device.</p>
      </div>
      {error && <Notice kind="error">{error}</Notice>}
      <Field label="New password" icon={Lock} type="password" autoComplete="new-password" value={password}
        onChange={(e) => setPassword(e.target.value)} hint={<PasswordRules password={password} />} />
      <SubmitButton busy={busy} busyLabel="Saving…">Save password</SubmitButton>
    </form>
  );
};

// ====================================================================== dashboard
const STEPS: InternshipApplication['status'][] = ['Applied', 'Shortlisted', 'Enrolled', 'Completed'];

const StatusTrack: React.FC<{ status: InternshipApplication['status']; accent: string }> = ({ status, accent }) => {
  if (status === 'Rejected') {
    return (
      <p className="text-[13px] text-slate-600 dark:text-slate-400">
        <span className="inline-block px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 font-semibold text-xs mr-2">Not selected</span>
        Not selected for this cohort. You're welcome to apply to another track.
      </p>
    );
  }
  const current = STEPS.indexOf(status);
  return (
    <ol className="grid grid-cols-4 gap-2" aria-label={`Status: ${status}`}>
      {STEPS.map((s, i) => (
        <li key={s}>
          <span className="block h-1.5 rounded-full transition-colors" style={{ backgroundColor: i <= current ? accent : undefined }}>
            {i > current && <span className="block h-full rounded-full bg-slate-200 dark:bg-slate-800" />}
          </span>
          <span className={`mt-1.5 block text-[11px] font-semibold ${i <= current ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>{s}</span>
        </li>
      ))}
    </ol>
  );
};

const thisYear = new Date().getFullYear();
const gradYears = Array.from({ length: 11 }, (_, i) => thisYear + 4 - i);
const qualifications = ['B.E. / B.Tech', 'BCA', 'B.Sc', 'B.Com', 'MCA', 'M.Sc', 'M.Tech / M.E.', 'MBA', 'Diploma', 'Other'];

const ApplyForm: React.FC<{ program: InternshipProgram; session: Session; onClose: () => void; onApplied: () => void }> = ({
  program,
  session,
  onClose,
  onApplied,
}) => {
  const meta = session.user.user_metadata || {};
  const [form, setForm] = useState({
    full_name: (meta.full_name as string) || '',
    phone: (meta.phone as string) || '',
    mode: program.modes[0],
    college: '',
    qualification: '',
    graduation_year: String(thisYear),
    profile_url: '',
    motivation: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Braces matter: scrollIntoView returns a Promise in newer browsers, and effects may only return cleanups.
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [program.id]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const next = {
      full_name: validateName(form.full_name),
      phone: validatePhone(form.phone),
      college: form.college.trim().length >= 2 ? '' : 'Enter your college or university.',
      qualification: form.qualification ? '' : 'Choose your qualification.',
      profile_url: validateHttpsUrl(form.profile_url),
      motivation: form.motivation.length <= 1500 ? '' : 'Keep this under 1500 characters.',
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    setBusy(true);
    try {
      await applyToProgram({
        program_id: program.id,
        full_name: form.full_name.trim(),
        phone: form.phone.trim(),
        mode: form.mode,
        college: form.college.trim(),
        qualification: form.qualification,
        graduation_year: Number(form.graduation_year),
        profile_url: form.profile_url.trim() || null,
        motivation: form.motivation.trim() || null,
      });
      onApplied();
    } catch (err: any) {
      setFormError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const Icon = programIcons[program.id];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={spring}
      className="scroll-mt-28 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1B2B] overflow-hidden"
    >
      <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-5 border-b border-slate-200 dark:border-slate-800" style={{ background: `${program.accent}0f` }}>
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ backgroundColor: program.accent }}>
            <Icon className="w-5 h-5" />
          </span>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Application</div>
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white leading-tight">{program.name}</h2>
          </div>
        </div>
        <button onClick={onClose} aria-label="Close application form" className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
          <X className="w-5 h-5 text-slate-500" />
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 grid sm:grid-cols-2 gap-5">
        {formError && <div className="sm:col-span-2"><Notice kind="error">{formError}</Notice></div>}
        <Field label="Full name" icon={User} value={form.full_name} error={errors.full_name} onChange={set('full_name')} autoComplete="name" />
        <Field label="Phone" icon={Phone} type="tel" value={form.phone} error={errors.phone} onChange={set('phone')} autoComplete="tel" />
        <Field label="College / university" icon={Building2} value={form.college} error={errors.college} onChange={set('college')} autoComplete="organization" />

        <div>
          <label htmlFor="qualification" className="block text-[13px] font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Qualification</label>
          <div className="relative">
            <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select id="qualification" value={form.qualification} onChange={set('qualification')} aria-invalid={!!errors.qualification} className={`${inputClass(errors.qualification, true)} appearance-none`}>
              <option value="">Select…</option>
              {qualifications.map((q) => <option key={q}>{q}</option>)}
            </select>
          </div>
          {errors.qualification && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.qualification}</p>}
        </div>

        <div>
          <label htmlFor="grad-year" className="block text-[13px] font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Graduation year</label>
          <select id="grad-year" value={form.graduation_year} onChange={set('graduation_year')} className={`${inputClass()} appearance-none`}>
            {gradYears.map((y) => <option key={y}>{y}</option>)}
          </select>
        </div>

        <fieldset>
          <legend className="block text-[13px] font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Mode</legend>
          <div className="grid grid-cols-3 gap-1.5">
            {program.modes.map((m) => (
              <label key={m} className={`h-11 rounded-xl border text-sm font-semibold flex items-center justify-center cursor-pointer transition-colors ${
                form.mode === m ? 'border-transparent text-white' : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400'
              }`} style={form.mode === m ? { backgroundColor: program.accent } : undefined}>
                <input type="radio" name="mode" value={m} checked={form.mode === m} onChange={set('mode')} className="sr-only" />
                {m}
              </label>
            ))}
          </div>
        </fieldset>

        <Field className="sm:col-span-2" label="LinkedIn / GitHub / portfolio (optional)" icon={Link2} type="url" placeholder="https://github.com/your-name"
          value={form.profile_url} error={errors.profile_url} onChange={set('profile_url')} />

        <div className="sm:col-span-2">
          <label htmlFor="motivation" className="block text-[13px] font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Why this track? <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <textarea id="motivation" rows={4} maxLength={1500} value={form.motivation} onChange={set('motivation')}
            className={`${inputClass(errors.motivation)} h-auto py-3 resize-y`} placeholder="Tell us what you want to build and where you are today." />
          <div className="mt-1 text-right text-[11px] tabular-nums text-slate-400">{form.motivation.length}/1500</div>
        </div>

        <div className="sm:col-span-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          <button type="button" onClick={onClose} className="h-11 px-5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            Cancel
          </button>
          <SubmitButton busy={busy} busyLabel="Submitting…" className="sm:w-auto sm:px-7">
            Submit application <ArrowRight className="w-4 h-4" />
          </SubmitButton>
        </div>
      </form>
    </motion.div>
  );
};

const Dashboard: React.FC<{
  session: Session;
  pendingProgram: InternshipProgramId | null;
  onPendingConsumed: () => void;
  onNavigate: (p: PageId) => void;
}> = ({ session, pendingProgram, onPendingConsumed, onNavigate }) => {
  const [apps, setApps] = useState<InternshipApplication[] | null>(null);
  const [loadError, setLoadError] = useState('');
  const [selected, setSelected] = useState<InternshipProgram | null>(null);
  const [justApplied, setJustApplied] = useState('');
  const user = session.user;
  const name = (user.user_metadata?.full_name as string) || user.email || 'Student';
  const initials = name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  const load = useCallback(async () => {
    try {
      setApps(await listApplications());
      setLoadError('');
    } catch {
      setLoadError('Could not load your applications. Please refresh the page.');
      setApps([]);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, user.id]);

  // Opened from an "Apply" button while signed out: continue straight to the form.
  useEffect(() => {
    if (!pendingProgram || !apps) return;
    if (!apps.some((a) => a.program_id === pendingProgram)) setSelected(programById(pendingProgram) || null);
    onPendingConsumed();
  }, [pendingProgram, apps, onPendingConsumed]);

  const applied = new Set(apps?.map((a) => a.program_id));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-[28px] bg-gradient-to-br from-[#EEF5FF] via-white to-[#EAF7FB] dark:from-[#0B1B2B] dark:via-[#0B1B2B] dark:to-[#0B1B2B] border border-[#0A84FF]/10 dark:border-slate-800 text-[#0B1A33] dark:text-white p-6 sm:p-8 relative overflow-hidden shadow-[0_18px_50px_-30px_rgba(11,26,51,0.35)]">
        <div aria-hidden className="absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black_10%,transparent_60%)]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(11,26,51,0.14) 1px, transparent 0)', backgroundSize: '20px 20px' }} />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <span className="w-14 h-14 rounded-full bg-[#0070E0] text-white flex items-center justify-center font-display font-semibold text-lg shadow-[0_10px_24px_-10px_rgba(0,112,224,0.8)]">{initials}</span>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0066D6] dark:text-[#5AB0FF]">Student Portal</div>
              <h1 className="font-display font-light text-3xl tracking-[-0.04em]">Hi, <span className="font-semibold text-[#0A84FF]">{name.split(' ')[0]}</span></h1>
              <div className="text-sm text-slate-500 dark:text-slate-400">{user.email}</div>
            </div>
          </div>
          <button onClick={() => signOut()} className="self-start sm:self-auto h-10 px-5 rounded-full border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-transparent hover:border-[#0070E0] hover:text-[#0066D6] text-sm font-semibold flex items-center gap-2 cursor-pointer transition">
            <LogOut className="w-4 h-4" /> Sign out
          </button>
        </div>
      </div>

      {isAdminUser(user) && (
        <Notice kind="info">
          You're signed in as an admin.{' '}
          <button onClick={() => onNavigate('admin')} className="font-semibold underline cursor-pointer">Open the admin dashboard</button>
        </Notice>
      )}
      {justApplied && <Notice kind="success">{justApplied}</Notice>}
      {loadError && <Notice kind="error">{loadError}</Notice>}

      <section>
        <h2 className="font-display font-semibold text-xl tracking-[-0.02em] text-[#0B1A33] dark:text-white mb-4">My applications</h2>
        {apps === null ? (
          <div className="h-28 rounded-3xl bg-slate-100 dark:bg-[#0B1B2B] animate-pulse" />
        ) : apps.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center">
            <p className="font-semibold text-slate-900 dark:text-white">No applications yet</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Pick a track below to apply. It takes about five minutes.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {apps.map((a) => {
              const p = programById(a.program_id)!;
              const Icon = programIcons[a.program_id];
              return (
                <div key={a.id} className="rounded-[24px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#0B1B2B] p-5 sm:p-6 shadow-[0_10px_30px_-18px_rgba(11,26,51,0.2)] grid sm:grid-cols-[1fr_1.2fr] gap-5 items-center">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${p.accent}1f`, color: p.accent }}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-semibold text-slate-900 dark:text-white truncate">{p.name}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {a.mode} · Applied {new Date(a.created_at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                  </div>
                  <StatusTrack status={a.status} accent={p.accent} />
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <h2 className="font-display font-semibold text-xl tracking-[-0.02em] text-[#0B1A33] dark:text-white mb-4">Apply to a track</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {internshipPrograms.map((p) => {
            const Icon = programIcons[p.id];
            const done = applied.has(p.id);
            const active = selected?.id === p.id;
            return (
              <button
                key={p.id}
                disabled={done || apps === null}
                onClick={() => {
                  setJustApplied('');
                  setSelected(p);
                }}
                className={`text-left rounded-2xl border p-4 transition active:scale-[0.98] disabled:active:scale-100 cursor-pointer disabled:cursor-default ${
                  active ? 'border-transparent ring-2' : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                } ${done ? 'opacity-60' : ''} bg-white dark:bg-[#0B1B2B]`}
                style={active ? ({ ['--tw-ring-color' as string]: p.accent } as React.CSSProperties) : undefined}
              >
                <span className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${p.accent}1f`, color: p.accent }}>
                  <Icon className="w-4.5 h-4.5" />
                </span>
                <div className="mt-3 font-semibold text-sm text-slate-900 dark:text-white">{p.shortName}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{done ? 'Applied ✓' : `${p.durationWeeks} weeks`}</div>
              </button>
            );
          })}
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <ApplyForm
            key={selected.id}
            program={selected}
            session={session}
            onClose={() => setSelected(null)}
            onApplied={() => {
              setJustApplied(`Application for ${selected.name} submitted. We'll update your status here.`);
              setSelected(null);
              load();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// ====================================================================== page
export const StudentPortalView: React.FC<StudentPortalViewProps> = ({
  session,
  recoveryMode,
  onRecoveryDone,
  pendingProgram,
  onPendingConsumed,
  onNavigate,
  authNotice,
}) => {
  if (session && !recoveryMode) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="pt-28 pb-24 min-h-[85vh] bg-[#F6F9FD] dark:bg-[#07121F]">
          <Dashboard session={session} pendingProgram={pendingProgram} onPendingConsumed={onPendingConsumed} onNavigate={onNavigate} />
        </div>
      </MotionConfig>
    );
  }

  const pending = pendingProgram ? programById(pendingProgram) : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="pt-20 min-h-screen grid lg:grid-cols-2 bg-white dark:bg-[#07121F]">
        <aside className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#EEF5FF] via-[#F6FAFF] to-[#EAF7FB] dark:from-[#0B1B2B] dark:via-[#0B1B2B] dark:to-[#07121F] text-[#0B1A33] dark:text-white p-12 xl:p-16 border-r border-slate-100 dark:border-slate-800">
          <div aria-hidden className="absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top_left,black_15%,transparent_65%)]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(11,26,51,0.14) 1px, transparent 0)', backgroundSize: '22px 22px' }} />
          <div aria-hidden className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-[#0A84FF]/10 blur-3xl" />
          <div className="relative">
            <Logo variant="horizontal" size="md" theme="adaptive" />
          </div>
          <div className="relative max-w-md">
            <span className="text-[11px] uppercase tracking-[0.32em] text-[#0B1A33] dark:text-slate-300 font-semibold">Student Portal</span>
            <h2 className="mt-5 font-display font-light text-5xl xl:text-[3.5rem] tracking-[-0.055em] leading-[1]">
              Your internship,
              <br />
              in <span className="font-semibold text-[#0A84FF]">one place.</span>
            </h2>
            <ul className="mt-8 space-y-4">
              {internshipPrograms.map((p) => {
                const Icon = programIcons[p.id];
                return (
                  <li key={p.id} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <span className="w-10 h-10 rounded-full flex items-center justify-center bg-white dark:bg-white/[0.07] border border-slate-200/80 dark:border-white/10 shadow-sm" style={{ color: p.accent }}>
                      <Icon className="w-4.5 h-4.5" />
                    </span>
                    <span className="text-sm">{p.name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="relative flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            Verified email sign-in · your data is visible only to you and our admissions team
          </div>
        </aside>

        <main className="flex flex-col items-center justify-center px-5 py-14 sm:px-10">
          {authNotice && !recoveryMode && (
            <div className="w-full max-w-md mb-6">
              <Notice kind="info">{authNotice}</Notice>
            </div>
          )}
          {pending && !recoveryMode && (
            <div className="w-full max-w-md mb-6">
              <Notice kind="info">
                Sign in or create an account to apply for <strong>{pending.name}</strong>.
              </Notice>
            </div>
          )}
          {recoveryMode ? <SetNewPassword onDone={onRecoveryDone} /> : <AuthCard onNavigate={onNavigate} />}
          <button onClick={() => onNavigate('internships')} className="mt-10 text-sm font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Explore internship programs
          </button>
        </main>
      </div>
    </MotionConfig>
  );
};
