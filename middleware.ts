// middleware.ts
import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { getSecurityHeaders } from './lib/securityHeaders';

const intlMiddleware = createMiddleware({
  locales: ['en', 'ta', 'hi', 'ml', 'te', 'kn'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
});

export function middleware(request: NextRequest) {
  // Apply internationalization middleware
  const response = intlMiddleware(request);

  // Apply security headers
  const headers = getSecurityHeaders();
  Object.entries(headers).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  // Add CSRF token to response (can be used by client)
  const csrfToken = generateCSRFToken();
  response.headers.set('X-CSRF-Token', csrfToken);

  return response;
}

function generateCSRFToken(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
