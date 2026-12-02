/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Only use static export if explicitly requested via environment variable;
  // otherwise, allow full Next.js server/serverless capabilities (API routes).
  output: process.env.STATIC_EXPORT === 'true' ? 'export' : undefined,
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
