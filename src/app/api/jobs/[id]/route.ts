import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { supabase } from '@/lib/supabase';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const resolvedParams = await params;
    const data = await request.json();

    const updatedJob = {
      title: data.title,
      category: data.category,
      location: data.location,
      type: data.type,
      salary_range: data.salaryRange || null,
      short_description: data.shortDescription,
      full_description: data.fullDescription,
      requirements: data.requirements.filter((req: string) => req.trim() !== ""),
    };

    const { data: updatedData, error } = await supabase
      .from('jobs')
      .update(updatedJob)
      .eq('id', resolvedParams.id)
      .select()
      .single();

    if (error) {
      console.error('Supabase error updating job:', error);
      throw error;
    }

    revalidatePath('/jobs');
    revalidatePath(`/jobs/${resolvedParams.id}`);
    revalidatePath('/');

    return NextResponse.json({ success: true, job: updatedData });
  } catch (error) {
    console.error('Error updating job:', error);
    return NextResponse.json({ error: 'Failed to update job' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const resolvedParams = await params;

    const { error } = await supabase
      .from('jobs')
      .delete()
      .eq('id', resolvedParams.id);

    if (error) {
      console.error('Supabase error deleting job:', error);
      throw error;
    }

    revalidatePath('/jobs');
    revalidatePath('/');

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting job:', error);
    return NextResponse.json({ error: 'Failed to delete job' }, { status: 500 });
  }
}
