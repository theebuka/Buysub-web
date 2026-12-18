/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // A dev server can run beside production builds without the two writing
  // over each other's output (NEXT_DIST_DIR=.next-dev in .claude/launch.json).
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'img.logo.dev' },
      { protocol: 'https', hostname: '*.airtableusercontent.com' },
      { protocol: 'https', hostname: '*.supabase.co' },
    ],
  },
};

module.exports = nextConfig;
