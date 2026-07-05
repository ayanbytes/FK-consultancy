import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // If the user is trying to access an admin page (excluding the login page and api)
  if (request.nextUrl.pathname.startsWith('/admin') && !request.nextUrl.pathname.startsWith('/admin/login')) {
    
    // Check for the admin auth cookie
    const authCookie = request.cookies.get('admin_auth_token');

    // If no cookie exists or the value is incorrect, redirect to login
    if (!authCookie || authCookie.value !== 'authenticated') {
      const loginUrl = new URL('/admin/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Check API routes that need protection
  if (request.nextUrl.pathname.startsWith('/api/jobs')) {
    // Only protect POST, PUT, DELETE methods
    if (['POST', 'PUT', 'DELETE'].includes(request.method)) {
      const authCookie = request.cookies.get('admin_auth_token');
      if (!authCookie || authCookie.value !== 'authenticated') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/jobs/:path*'],
};
