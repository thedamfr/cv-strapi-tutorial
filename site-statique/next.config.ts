import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '9000',
        pathname: '/strapi-uploads/**',
      },
    ],
    unoptimized: true, // Désactive l'optimisation pour localhost
  },
};

export default nextConfig;
