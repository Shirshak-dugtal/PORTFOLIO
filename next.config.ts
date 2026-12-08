import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@keystatic/core", "@keystatic/next"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
