// Grant admin rights to an account (sets app_metadata.role = 'admin', which only the service role can write).
//   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/make-admin.mjs you@example.com
// If the account doesn't exist yet it is created (email pre-confirmed) with the password in ADMIN_PASSWORD.
// Run it from your own machine only; never put the service-role key in the website or in git.
import { createClient } from '@supabase/supabase-js';

const [email] = process.argv.slice(2);
const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ADMIN_PASSWORD } = process.env;
if (!email || !SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Usage: SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/make-admin.mjs <email>');
  process.exit(1);
}

const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } }).auth.admin;

let user;
for (let page = 1; !user; page++) {
  const { data, error } = await admin.listUsers({ page, perPage: 1000 });
  if (error) throw error;
  user = data.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());
  if (data.users.length < 1000) break;
}

if (user) {
  const { error } = await admin.updateUserById(user.id, { app_metadata: { ...user.app_metadata, role: 'admin' } });
  if (error) throw error;
  console.log(`${email} is now an admin. Sign out and back in to pick up the new role.`);
} else {
  if (!ADMIN_PASSWORD || ADMIN_PASSWORD.length < 12) {
    console.error('No account with that email. Set ADMIN_PASSWORD (12+ characters) to create one.');
    process.exit(1);
  }
  const { error } = await admin.createUser({ email, password: ADMIN_PASSWORD, email_confirm: true, app_metadata: { role: 'admin' } });
  if (error) throw error;
  console.log(`Created admin account ${email}.`);
}
