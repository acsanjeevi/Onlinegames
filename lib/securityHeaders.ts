/**
 * Security Headers Configuration
 * Implements CSP, HSTS, X-Frame-Options, etc.
 */

// Google AdSense / Ad Manager origins (https://support.google.com/adsense/answer/10468011)
const ADS_SCRIPT = [
  'https://pagead2.googlesyndication.com',
  'https://partner.googleadservices.com',
  'https://tpc.googlesyndication.com',
  'https://www.googletagservices.com',
  'https://adservice.google.com',
  'https://*.adtrafficquality.google',
  'https://ep2.adtrafficquality.google',
].join(' ');
const ADS_FRAME = [
  'https://googleads.g.doubleclick.net',
  'https://tpc.googlesyndication.com',
  'https://*.googlesyndication.com',
  'https://www.google.com',
  'https://*.adtrafficquality.google',
].join(' ');
const ADS_IMG = [
  'https://pagead2.googlesyndication.com',
  'https://tpc.googlesyndication.com',
  'https://googleads.g.doubleclick.net',
  'https://www.google.com',
  'https://*.adtrafficquality.google',
].join(' ');
const ADS_CONNECT = [
  'https://pagead2.googlesyndication.com',
  'https://googleads.g.doubleclick.net',
  'https://adservice.google.com',
  'https://*.adtrafficquality.google',
].join(' ');

export const securityHeaders = {
  'Content-Security-Policy': [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.tailwindcss.com https://fonts.googleapis.com ${ADS_SCRIPT}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.tailwindcss.com",
    "font-src 'self' https://fonts.gstatic.com https://cdn.tailwindcss.com",
    `img-src 'self' data: https: ${ADS_IMG}`,
    `connect-src 'self' https: ${ADS_CONNECT}`,
    `frame-src ${ADS_FRAME}`,
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; '),

  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-XSS-Protection': '1; mode=block',
  'Permissions-Policy': [
    'geolocation=()',
    'microphone=()',
    'camera=()',
    'payment=()',
    'usb=()',
    'magnetometer=()',
    'gyroscope=()',
    'accelerometer=()',
  ].join(', '),

  'X-UA-Compatible': 'IE=edge',
  // COEP require-corp and CORP same-origin block cross-origin ad scripts/iframes, so they are not set.
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
};

export function getSecurityHeaders(): Record<string, string> {
  return { ...securityHeaders };
}

export function validateCSP(csp: string): boolean {
  return csp.includes('default-src') && csp.includes(';');
}
