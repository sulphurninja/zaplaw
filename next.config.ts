import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Allow production builds to succeed even with type errors during early dev.
    ignoreBuildErrors: true,
  },
  eslint: {
    // Allow production builds to succeed even with lint warnings during early dev.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
