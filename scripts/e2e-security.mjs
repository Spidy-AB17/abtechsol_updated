// End-to-end auth + row-level-security check against a Supabase stack.
// Local:  npx supabase start   then   node scripts/e2e-security.mjs
// Env overrides: SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, MAILPIT_URL
// Creates throwaway users; run it against local/staging, not production.
import { execSync } from 'node:child_process';
import { createClient } from '@supabase/supabase-js';

const status = (() => {
  if (process.env.SUPABASE_URL) return {};
  const out = execSync('npx supabase status -o env', { encoding: 'utf8' });
  return Object.fromEntries([...out.matchAll(/^(\w+)="?([^"\n]*)"?$/gm)].map((m) => [m[1], m[2]]));
})();
const URL_ = process.env.SUPABASE_URL || status.API_URL;
const ANON = process.env.SUPABASE_ANON_KEY || status.ANON_KEY;
const SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY || status.SERVICE_ROLE_KEY;
const MAILPIT = process.env.MAILPIT_URL || status.MAILPIT_URL || status.INBUCKET_URL;

const opts = { auth: { persistSession: false, autoRefreshToken: false } };
const client = () => createClient(URL_, ANON, opts);
const service = createClient(URL_, SERVICE, opts);

let failed = 0;
const check = (name, ok, extra = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `  ${extra}`}`);
  if (!ok) failed++;
};

const run = Date.now();
const studentEmail = `student.${run}@example.com`;
const student2Email = `student2.${run}@example.com`;
const adminEmail = `admin.${run}@example.com`;
const password = 'Intern2027pass';

async function confirmViaMail(email) {
  for (let i = 0; i < 20; i++) {
    const r = await fetch(`${MAILPIT}/api/v1/search?query=${encodeURIComponent(`to:"${email}"`)}`).then((r) => r.json());
    if (r.messages?.length) {
      const msg = await fetch(`${MAILPIT}/api/v1/message/${r.messages[0].ID}`).then((r) => r.json());
      const link = (msg.Text + msg.HTML).match(/https?:\/\/[^\s"<>]+\/auth\/v1\/verify\?[^\s"<>]+/)?.[0].replace(/&amp;/g, '&');
      if (!link) throw new Error('no verify link in email');
      const res = await fetch(link, { redirect: 'manual' });
      return res.status;
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`no email for ${email}`);
}

const application = (over = {}) => ({
  full_name: 'Test Student',
  phone: '+91 98765 43210',
  program_id: 'gen-ai',
  mode: 'Online',
  college: 'Test College',
  qualification: 'B.E. CSE',
  graduation_year: 2026,
  ...over,
});

// ---------------------------------------------------------------- visitors
const anon = client();
const enqId = `ENQ-T${run}`.slice(0, 20);
let r = await anon.from('enquiries').insert({ id: enqId, full_name: 'Visitor', email: 'v@example.com', status: 'New' });
check('visitor can submit an enquiry', !r.error, r.error?.message);
r = await anon.from('enquiries').insert({ id: enqId + 'x', full_name: 'Visitor', email: 'v@example.com', status: 'Won' });
check('visitor cannot set a non-New status', !!r.error);
r = await anon.from('enquiries').upsert({ id: enqId, full_name: 'Overwritten', email: 'x@example.com', status: 'New' });
check('visitor cannot overwrite an existing enquiry', !!r.error);
r = await anon.from('enquiries').select('*');
check('visitor cannot read enquiries', !!r.error || r.data.length === 0, JSON.stringify(r.data?.length));
await anon.from('enquiries').delete().eq('id', enqId);
await anon.from('enquiries').update({ status: 'Lost' }).eq('id', enqId);
r = await service.from('enquiries').select('full_name,status').eq('id', enqId).single();
check('visitor cannot delete or edit enquiries', r.data?.full_name === 'Visitor' && r.data?.status === 'New', JSON.stringify(r.data));
r = await anon.from('internship_applications').select('*');
check('visitor cannot read applications', !!r.error || r.data.length === 0);

// ---------------------------------------------------------------- sign-up
const s1 = client();
r = await s1.auth.signUp({ email: studentEmail, password: 'short' });
check('weak password rejected by server', r.error?.code === 'weak_password', r.error?.code);
r = await s1.auth.signUp({ email: studentEmail, password: 'onlyletters' });
check('password without a digit rejected', r.error?.code === 'weak_password', r.error?.code);
r = await s1.auth.signUp({
  email: studentEmail,
  password,
  options: { emailRedirectTo: 'http://localhost:3000/#student', data: { full_name: 'Test Student' } },
});
check('sign-up needs email confirmation (no session yet)', !r.error && !r.data.session, r.error?.message);
r = await s1.auth.signInWithPassword({ email: studentEmail, password });
check('cannot sign in before confirming email', r.error?.code === 'email_not_confirmed', r.error?.code);
check('confirmation link verifies (303 redirect)', (await confirmViaMail(studentEmail)) === 303);
r = await s1.auth.signInWithPassword({ email: studentEmail, password: password + 'x' });
check('wrong password rejected with generic error', r.error?.code === 'invalid_credentials', r.error?.code);
r = await s1.auth.signInWithPassword({ email: studentEmail, password });
check('confirmed student can sign in', !r.error && !!r.data.session, r.error?.message);
const s1Id = r.data.user?.id;

// ---------------------------------------------------------------- students
r = await s1.from('internship_applications').insert(application());
check('student can apply', !r.error, r.error?.message);
r = await s1.from('internship_applications').insert(application());
check('duplicate application blocked', r.error?.code === '23505', r.error?.code);
r = await s1.from('internship_applications').insert(application({ program_id: 'oracle', status: 'Enrolled' }));
check('student cannot self-enrol', !!r.error);
r = await s1.from('internship_applications').insert(application({ program_id: 'oracle', email: 'someone@else.com' }));
check('student cannot apply under another email', !!r.error);
r = await s1.from('internship_applications').insert(application({ program_id: 'hacking' }));
check('unknown program rejected', !!r.error);
r = await s1.from('internship_applications').insert(application({ program_id: 'oracle', phone: 'call me' }));
check('invalid phone rejected', !!r.error);
r = await s1.from('internship_applications').insert(application({ program_id: 'oracle', profile_url: 'javascript:alert(1)' }));
check('non-https profile link rejected', !!r.error);
await s1.from('internship_applications').update({ status: 'Enrolled' }).eq('user_id', s1Id);
r = await s1.from('internship_applications').select('status');
check('student cannot change own status', r.data?.[0]?.status === 'Applied', JSON.stringify(r.data));
r = await s1.from('enquiries').select('id');
check('student cannot read enquiries', !!r.error || r.data.length === 0);
await s1.auth.updateUser({ data: { role: 'admin' } });
await s1.auth.refreshSession();
r = await s1.from('enquiries').select('id');
check('student cannot self-promote via user_metadata', !!r.error || r.data.length === 0);

const s2 = client();
await s2.auth.signUp({ email: student2Email, password, options: { emailRedirectTo: 'http://localhost:3000/#student' } });
await confirmViaMail(student2Email);
await s2.auth.signInWithPassword({ email: student2Email, password });
r = await s2.from('internship_applications').select('*');
check("student cannot see another student's applications", r.data?.length === 0, JSON.stringify(r.data?.length));
r = await s2.from('internship_applications').insert(application({ user_id: s1Id, program_id: 'oracle' }));
check('student cannot apply on behalf of another user', !!r.error);

// ---------------------------------------------------------------- admin
await service.auth.admin.createUser({ email: adminEmail, password, email_confirm: true, app_metadata: { role: 'admin' } });
const admin = client();
r = await admin.auth.signInWithPassword({ email: adminEmail, password });
check('admin can sign in', !r.error);
check('admin role present in session', r.data.user?.app_metadata?.role === 'admin');
r = await admin.from('enquiries').select('id').eq('id', enqId);
check('admin can read enquiries', r.data?.length === 1, r.error?.message);
r = await admin.from('internship_applications').select('id').eq('user_id', s1Id);
check('admin can read applications', r.data?.length === 1, r.error?.message);
r = await admin.from('internship_applications').update({ status: 'Shortlisted' }).eq('user_id', s1Id).select('status');
check('admin can update application status', r.data?.[0]?.status === 'Shortlisted', r.error?.message);
r = await s1.from('internship_applications').select('status');
check('student sees the new status', r.data?.[0]?.status === 'Shortlisted');
r = await admin.from('enquiries').delete().eq('id', enqId).select('id');
check('admin can delete enquiries', r.data?.length === 1, r.error?.message);

// ---------------------------------------------------------------- cleanup
for (const e of [studentEmail, student2Email, adminEmail]) {
  const { data } = await service.auth.admin.listUsers({ perPage: 200 });
  const u = data.users.find((x) => x.email === e);
  if (u) await service.auth.admin.deleteUser(u.id);
}

console.log(failed ? `\n${failed} check(s) FAILED` : '\nAll checks passed');
process.exit(failed ? 1 : 0);
