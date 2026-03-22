/** @type {import('next').NextConfig} */
const nextConfig = {
  // ─── Backend API URL ───────────────────────────────────────────────
  // Set NEXT_PUBLIC_API_URL in your .env.local file.
  // Example: NEXT_PUBLIC_API_URL=https://api.hiresense.com/v1
  // All API calls in /lib/api.ts reference this env variable.
  // ──────────────────────────────────────────────────────────────────
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1",
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },

  // Rewrites let you proxy backend calls without exposing API URL on client
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1"}/:path*`,
      },
    ];
  },
};

export default nextConfig;
