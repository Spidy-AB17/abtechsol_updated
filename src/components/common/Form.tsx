import React, { useId, useState } from 'react';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Info, Loader2, LucideIcon } from 'lucide-react';

export const inputClass = (error?: string, withIcon = false) =>
  `w-full h-11 ${withIcon ? 'pl-10' : 'pl-3.5'} pr-3.5 text-sm rounded-xl bg-white text-slate-900 placeholder:text-slate-400 border outline-none transition-[border-color,box-shadow] duration-150 focus:ring-4 ${
    error
      ? 'border-rose-400 focus:ring-rose-500/15'
      : 'border-slate-300 focus:border-[#0596D9] focus:ring-[#0596D9]/15'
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
      <label htmlFor={id} className="block text-[13px] font-semibold text-slate-700 mb-1.5">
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
            className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 rounded-lg text-slate-400 hover:text-slate-700 active:scale-95 transition"
          >
            {reveal ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-600">
          {error}
        </p>
      ) : (
        hint
      )}
    </div>
  );
};

const noticeStyles = {
  error: { icon: AlertCircle, cls: 'bg-rose-50 border-rose-200 text-rose-700' },
  success: { icon: CheckCircle2, cls: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
  info: { icon: Info, cls: 'bg-sky-50 border-sky-200 text-sky-800' },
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
    className={`w-full h-11 px-4 rounded-full bg-[#027DBC] hover:bg-[#0369A1] active:scale-[0.98] text-white text-sm font-semibold shadow-[0_12px_26px_-12px_rgba(2,125,188,0.8)] transition-[transform,background-color] duration-100 flex items-center justify-center gap-2 disabled:opacity-60 disabled:active:scale-100 cursor-pointer disabled:cursor-wait ${className}`}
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
