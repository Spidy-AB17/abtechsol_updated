import React, { useId, useState } from 'react';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Info, Loader2, LucideIcon } from 'lucide-react';

export const inputClass = (error?: string, withIcon = false) =>
  `w-full h-11 ${withIcon ? 'pl-10' : 'pl-3.5'} pr-3.5 text-sm rounded-xl bg-white dark:bg-[#07121F] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border outline-none transition-[border-color,box-shadow] duration-150 focus:ring-4 ${
    error
      ? 'border-rose-400 dark:border-rose-500/70 focus:ring-rose-500/15'
      : 'border-slate-300 dark:border-slate-700 focus:border-[#0A84FF] focus:ring-[#0A84FF]/15'
  }`;

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: LucideIcon;
  error?: string;
  hint?: React.ReactNode;
}

export const Field: React.FC<FieldProps> = ({ label, icon: Icon, error, hint, type = 'text', className, ...rest }) => {
  const id = useId();
  const [reveal, setReveal] = useState(false);
  const isPassword = type === 'password';
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[13px] font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon aria-hidden className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        )}
        <input
          id={id}
          type={isPassword && reveal ? 'text' : type}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputClass(error, !!Icon)} ${isPassword ? 'pr-11' : ''}`}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setReveal((v) => !v)}
            aria-label={reveal ? 'Hide password' : 'Show password'}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 active:scale-95 transition"
          >
            {reveal ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
          {error}
        </p>
      ) : (
        hint
      )}
    </div>
  );
};

const noticeStyles = {
  error: { icon: AlertCircle, cls: 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300' },
  success: { icon: CheckCircle2, cls: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60 text-emerald-700 dark:text-emerald-300' },
  info: { icon: Info, cls: 'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-900/60 text-sky-800 dark:text-sky-200' },
};

export const Notice: React.FC<{ kind: keyof typeof noticeStyles; children: React.ReactNode }> = ({ kind, children }) => {
  const { icon: Icon, cls } = noticeStyles[kind];
  return (
    <div role={kind === 'error' ? 'alert' : 'status'} className={`p-3.5 rounded-xl border text-[13px] leading-relaxed flex items-start gap-2.5 ${cls}`}>
      <Icon className="w-4 h-4 shrink-0 mt-0.5" aria-hidden />
      <div>{children}</div>
    </div>
  );
};

export const SubmitButton: React.FC<{ busy: boolean; children: React.ReactNode; busyLabel?: string; className?: string }> = ({
  busy,
  children,
  busyLabel = 'Please wait…',
  className = '',
}) => (
  <button
    type="submit"
    disabled={busy}
    className={`w-full h-11 px-4 rounded-full bg-[#0070E0] hover:bg-[#005FC0] active:scale-[0.98] text-white text-sm font-semibold shadow-[0_12px_26px_-12px_rgba(0,112,224,0.8)] transition-[transform,background-color] duration-100 flex items-center justify-center gap-2 disabled:opacity-60 disabled:active:scale-100 cursor-pointer disabled:cursor-wait ${className}`}
  >
    {busy ? (
      <>
        <Loader2 className="w-4 h-4 animate-spin" aria-hidden />
        <span>{busyLabel}</span>
      </>
    ) : (
      children
    )}
  </button>
);
