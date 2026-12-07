import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  agentRules: false,
  allowedDevOrigins: ["192.168.1.23"],
  experimental: {
    agentUpgrade: false,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
