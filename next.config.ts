import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "ui-avatars.com",
      },
    ],
    // Allow unoptimized images for external avatar services
    unoptimized: true,
  },
  turbopack: {
    root: __dirname,
    
  },
  typescript: {
    ignoreBuildErrors: true, // For Development build only
  },
};

export default nextConfig;
