import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // Wicklight is a standalone page in public/; serve it at /wicklight.
    return [
      { source: "/wicklight", destination: "/wicklight/index.html" },
      { source: "/l", destination: "/wicklight/index.html" },
    ];
  },
};

export default nextConfig;
