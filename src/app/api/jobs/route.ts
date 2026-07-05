import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const newJob = {
      title: data.title,
      category: data.category,
      location: data.location,
      type: data.type,
      salary_range: data.salaryRange || null,
      short_description: data.shortDescription,
      full_description: data.fullDescription,
      requirements: data.requirements.filter((req: string) => req.trim() !== ""),
    };

    const { data: insertedJob, error } = await supabase
      .from('jobs')
      .insert([newJob])
      .select()
      .single();

    if (error) {
      console.error('Supabase error inserting job:', error);
      throw error;
    }

    revalidatePath('/jobs');
    revalidatePath('/');

    return NextResponse.json({ success: true, job: insertedJob });
  } catch (error) {
    console.error('Error saving job:', error);
    return NextResponse.json({ error: 'Failed to save job' }, { status: 500 });
  }
}
