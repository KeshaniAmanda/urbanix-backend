import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  experimental: {
    isrFlushToDisk: false,
  },
};

export default nextConfig;