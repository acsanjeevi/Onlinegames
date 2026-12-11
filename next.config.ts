import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: "export",  // Disabled to allow dynamic routes for game play pages
  typescript: {
    ignoreBuildErrors: true,
  },
  
  // Image optimization - must be disabled for static export
  images: {
    unoptimized: true,
  },

  // Compression and optimization
  compress: true,
  generateEtags: true,
};

export default nextConfig;
