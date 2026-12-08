import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ExternalLink, LogOut, Mail, Phone, RefreshCw, Search } from 'lucide-react';
import { InternshipApplication } from '../../types';
import { internshipPrograms, programById } from '../../data/internshipsData';
import { listApplications, updateApplicationStatus } from '../../services/internshipService';
import { Notice, inputClass } from '../common/Form';
import { programIcons } from '../views/InternshipsView';

const STATUSES: InternshipApplication['status'][] = ['Applied', 'Shortlisted', 'Enrolled', 'Completed', 'Rejected'];
const statusColor: Record<InternshipApplication['status'], string> = {
  Applied: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
  Shortlisted: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Enrolled: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Completed: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  Rejected: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

export const InternshipApplicationsAdmin: React.FC<{ adminEmail?: string; onBack: () => void; onLogout: () => void }> = ({
  adminEmail,
  onBack,
  onLogout,
}) => {
  const [apps, setApps] = useState<InternshipApplication[] | null>(null);
  const [error, setError] = useState('');
  const [program, setProgram] = useState('all');
  const [status, setStatus] = useState('all');
  const [query, setQuery] = useState('');

  const load = async () => {
    setError('');
    try {
      setApps(await listApplications());
    } catch (e: any) {
      setError(e.message);
      setApps([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const changeStatus = async (id: string, next: InternshipApplication['status']) => {
    const before = apps;
    setApps((list) => list!.map((a) => (a.id === id ? { ...a, status: next } : a)));
    try {
      await updateApplicationStatus(id, next);
    } catch (e: any) {
      setApps(before);
      setError(`Status not saved: ${e.message}`);
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (apps || []).filter(
      (a) =>
        (program === 'all' || a.program_id === program) &&
        (status === 'all' || a.status === status) &&
        (!q || [a.full_name, a.email, a.phone, a.college].some((v) => v.toLowerCase().includes(q)))
    );
  }, [apps, program, status, query]);

  const counts = useMemo(() => Object.fromEntries(STATUSES.map((s) => [s, (apps || []).filter((a) => a.status === s).length])), [apps]);

  return (
    <div className="pt-28 pb-24 min-h-screen bg-white dark:bg-[#07121F] text-slate-900 dark:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <button onClick={onBack} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" /> Project enquiries
            </button>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold font-display tracking-tight">Internship applications</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Review applicants and move them through admissions. Students see status changes in their portal.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 hidden sm:inline">{adminEmail}</span>
            <button onClick={load} className="h-9 px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
            <button onClick={onLogout} className="h-9 px-3 rounded-lg border border-rose-300 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
              <LogOut className="w-3.5 h-3.5" /> Sign out
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setStatus(status === s ? 'all' : s)}
              className={`text-left rounded-2xl border p-4 transition cursor-pointer ${status === s ? 'border-[#0A84FF] ring-2 ring-[#0A84FF]/20' : 'border-slate-200 dark:border-slate-800'}`}
            >
              <div className="text-2xl font-display font-extrabold">{counts[s] ?? 0}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{s}</div>
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, email, phone, college" className={inputClass('', true)} aria-label="Search applications" />
          </div>
          <select value={program} onChange={(e) => setProgram(e.target.value)} className={`${inputClass()} sm:w-64`} aria-label="Filter by program">
            <option value="all">All programs</option>
            {internshipPrograms.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>

        {error && <div className="mb-4"><Notice kind="error">{error}</Notice></div>}

        {apps === null ? (
          <div className="h-40 rounded-2xl bg-slate-100 dark:bg-[#0B1B2B] animate-pulse" />
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-sm text-slate-500">No applications match.</div>
        ) : (
          <div className="space-y-3">
            {filtered.map((a) => {
              const p = programById(a.program_id)!;
              const Icon = programIcons[a.program_id];
              return (
                <article key={a.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1B2B] p-5">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-between">
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${p.accent}1f`, color: p.accent }}>
                        <Icon className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-semibold">{a.full_name}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap gap-x-3 gap-y-1 mt-0.5">
                          <a href={`mailto:${a.email}`} className="inline-flex items-center gap-1 hover:text-[#0A84FF]"><Mail className="w-3 h-3" />{a.email}</a>
                          <a href={`tel:${a.phone.replace(/[^+\d]/g, '')}`} className="inline-flex items-center gap-1 hover:text-[#0A84FF]"><Phone className="w-3 h-3" />{a.phone}</a>
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-300 mt-1.5">
                          {p.shortName} · {a.mode} · {a.qualification}, {a.college} ({a.graduation_year}) · applied {new Date(a.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColor[a.status]}`}>{a.status}</span>
                      <select
                        value={a.status}
                        onChange={(e) => changeStatus(a.id, e.target.value as InternshipApplication['status'])}
                        aria-label={`Change status for ${a.full_name}`}
                        className="h-9 px-2.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#07121F] border border-slate-300 dark:border-slate-700 cursor-pointer"
                      >
                        {STATUSES.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  {(a.motivation || a.profile_url) && (
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400 space-y-2">
                      {a.profile_url && (
                        <a href={a.profile_url} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1 text-[#0A84FF] hover:underline break-all">
                          {a.profile_url} <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {a.motivation && <p className="whitespace-pre-line">{a.motivation}</p>}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
