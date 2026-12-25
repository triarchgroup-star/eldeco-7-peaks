import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/7peaks",
  images: {
    unoptimized: true,
    qualities: [70, 75, 90, 95],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/7peaks",
        basePath: false,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;