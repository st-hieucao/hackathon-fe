'use server';

import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export async function logoutAction() {
  // Clear any server-side cookies if using HttpOnly cookies
  // This would be needed if you decide to use HttpOnly cookies instead of localStorage
  const cookieStore = await cookies();
  cookieStore.delete('auth_token');
  cookieStore.delete('refresh_token');
  
  // Redirect to home page
  redirect('/');
}

// Server action for logging out with redirect
export async function logoutWithRedirect(redirectTo: string = '/') {
  const cookieStore = await cookies();
  cookieStore.delete('auth_token');
  cookieStore.delete('refresh_token');
  
  redirect(redirectTo);
}
