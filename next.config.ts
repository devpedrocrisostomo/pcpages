import type { NextConfig } from 'next';

const isGithubPages = process.env.GITHUB_PAGES === 'true';
const isDevelopment = process.env.NODE_ENV !== 'production';

// CSP compatível com hidratação Next.js e estilos dinâmicos do WebGL.
// Scripts inline ainda são permitidos: reavaliar caso seja adotada CSP por nonce.
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data: blob: https://www.facebook.com https://www.googletagmanager.com https://www.google.com https://googleads.g.doubleclick.net https://px.ads.linkedin.com https://*.tiktok.com",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  `script-src 'self' 'unsafe-inline' https://connect.facebook.net https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://analytics.tiktok.com https://snap.licdn.com${isDevelopment ? " 'unsafe-eval'" : ''}`,
  `connect-src 'self' https://www.facebook.com https://connect.facebook.net https://www.google-analytics.com https://www.google.com https://googleads.g.doubleclick.net https://analytics.tiktok.com https://px.ads.linkedin.com${isDevelopment ? ' ws: wss:' : ''}`,
  "worker-src 'self' blob:",
  "frame-src https://www.googletagmanager.com https://td.doubleclick.net",
  "manifest-src 'self'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isGithubPages
    ? { output: 'export' as const, trailingSlash: true }
    : { async headers() { return [{ source: '/(.*)', headers: securityHeaders }, { source: '/sw.js', headers: [{ key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' }, { key: 'Service-Worker-Allowed', value: '/' }] }]; } }),
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
};

export default nextConfig;
