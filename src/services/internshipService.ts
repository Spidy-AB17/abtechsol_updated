import { supabase } from './supabaseClient';
import { InternshipApplication } from '../types';

export type NewApplication = Pick<
  InternshipApplication,
  'full_name' | 'phone' | 'program_id' | 'mode' | 'college' | 'qualification' | 'graduation_year' | 'profile_url' | 'motivation'
>;

// RLS returns only the signed-in student's rows, or every row for an admin.
export async function listApplications(): Promise<InternshipApplication[]> {
  const { data, error } = await supabase
    .from('internship_applications')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data as InternshipApplication[];
}

export async function applyToProgram(app: NewApplication): Promise<void> {
  const { error } = await supabase.from('internship_applications').insert(app);
  if (!error) return;
  if (error.code === '23505') throw new Error("You've already applied to this program.");
  if (error.code === '42501') throw new Error('Please confirm your email address before applying.');
  throw new Error('Could not submit your application. Please check the details and try again.');
}

export async function updateApplicationStatus(id: string, status: InternshipApplication['status']): Promise<void> {
  const { error } = await supabase.from('internship_applications').update({ status }).eq('id', id);
  if (error) throw new Error(error.message);
}
