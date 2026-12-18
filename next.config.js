/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // A dev server can run beside production builds without the two writing
  // over each other's output (NEXT_DIST_DIR=.next-dev in .claude/launch.json).
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // Security headers on every rendered response. public/_headers carries the
  // same set for static files, which the Worker's asset layer serves
  // without running Next. No Content-Security-Policy yet: the app relies on
  // inline styles and an inline theme script, so a policy needs its own pass.
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(self)' },
        { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
      ],
    }];
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'img.logo.dev' },
      { protocol: 'https', hostname: '*.airtableusercontent.com' },
      { protocol: 'https', hostname: '*.supabase.co' },
    ],
  },
};

module.exports = nextConfig;
