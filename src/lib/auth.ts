import { cookies } from 'next/headers';
import { createClient } from './supabase/server';

export const getUserSession = async () => {
  const supabase = createClient(cookies());
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  return { user, error };
};