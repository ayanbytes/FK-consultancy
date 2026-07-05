import { supabase } from './supabase';

export interface Job {
  id: string;
  title: string;
  category: string;
  location: string;
  type: string;
  salaryRange?: string;
  shortDescription: string;
  fullDescription: string;
  requirements: string[];
}

export async function getJobs(): Promise<Job[]> {
  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching jobs:', error);
    return [];
  }

  // Map snake_case database columns to camelCase object properties
  return (data || []).map(row => ({
    id: row.id,
    title: row.title,
    category: row.category,
    location: row.location,
    type: row.type,
    salaryRange: row.salary_range,
    shortDescription: row.short_description,
    fullDescription: row.full_description,
    requirements: row.requirements,
  }));
}

export async function getJobById(id: string): Promise<Job | null> {
  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    if (error && error.code !== 'PGRST116') { // PGRST116 is the code for multiple (or no) rows returned when single() is expected
      console.error(`Error fetching job ${id}:`, error);
    }
    return null;
  }

  return {
    id: data.id,
    title: data.title,
    category: data.category,
    location: data.location,
    type: data.type,
    salaryRange: data.salary_range,
    shortDescription: data.short_description,
    fullDescription: data.full_description,
    requirements: data.requirements,
  };
}
