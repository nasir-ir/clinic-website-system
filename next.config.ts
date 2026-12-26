import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export keeps client deployments simple on Cloudflare Pages.
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  trailingSlash: true,
};

export default nextConfig;
