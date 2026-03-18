import { NextRequest, NextResponse } from 'next/server';

// Simple in-memory rate limiter (For production, use Redis)
// Works decently well for low to medium traffic on single-instance deployments
const ipRequests = new Map<string, { count: number; windowStart: number }>();
const WINDOW_SIZE_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS = 5; // 5 submissions per IP per 15 min

export function middleware(request: NextRequest) {
  // Only apply rate limiting to lead API POST route
  if (request.nextUrl.pathname === '/api/leads' && request.method === 'POST') {
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    
    // Ignore if unknown IP
    if (ip === 'unknown') return NextResponse.next();

    const now = Date.now();
    const record = ipRequests.get(ip);

    if (!record) {
      ipRequests.set(ip, { count: 1, windowStart: now });
      return NextResponse.next();
    }

    if (now - record.windowStart > WINDOW_SIZE_MS) {
      // Reset window
      ipRequests.set(ip, { count: 1, windowStart: now });
      return NextResponse.next();
    }

    if (record.count >= MAX_REQUESTS) {
      return new NextResponse(
        JSON.stringify({ error: 'Too many requests, please try again later.' }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': Math.ceil((record.windowStart + WINDOW_SIZE_MS - now) / 1000).toString(),
          },
        }
      );
    }

    record.count++;
    return NextResponse.next();
  }

  // Next.js static asset and chunk route ignoring
  if (
    request.nextUrl.pathname.startsWith('/_next') ||
    request.nextUrl.pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Dashboard protection
  if (request.nextUrl.pathname.startsWith('/admin/dashboard')) {
    const token = request.cookies.get('admin_token')?.value;
    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/api/leads', '/admin/dashboard/:path*'],
};
