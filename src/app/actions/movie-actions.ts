'use server';

import { supabase } from '@/lib/supabase/client';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function addMovie(formData: FormData) {
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const video_url = formData.get('video_url') as string;
  const thumbnail_url = formData.get('thumbnail_url') as string;
  const genre = formData.get('genre') as string;
  const release_year = parseInt(formData.get('release_year') as string, 10);

  if (!title || !description || !video_url || !thumbnail_url || !genre || !release_year) {
    return { error: 'All fields are required.' };
  }

  const { error } = await supabase.from('movies').insert([
    {
      title,
      description,
      video_url,
      thumbnail_url,
      genre,
      release_year,
    },
  ]);

  if (error) {
    console.error('Error adding movie:', error);
    return { error: error.message };
  }

  revalidatePath('/');
  redirect('/');
}

export async function deleteMovie(id: string) {
  const { error } = await supabase.from('movies').delete().eq('id', id);

  if (error) {
    console.error('Error deleting movie:', error);
    return { error: error.message };
  }

  revalidatePath('/');
}
