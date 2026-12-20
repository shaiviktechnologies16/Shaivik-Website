import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  experimental: {
    agentUpgrade: "security",
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self' https://admin.shaiviktechnologies.in http://localhost:3001 http://127.0.0.1:3001",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
