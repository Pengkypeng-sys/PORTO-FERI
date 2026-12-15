import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  experimental: { agentUpgrade: "security" },
};

export default nextConfig;
