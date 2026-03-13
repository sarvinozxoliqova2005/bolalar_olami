import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.freepik.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com', // Xatolik chiqargan domen
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: '192.168.0.193', // Backend serveringiz
        port: '4000',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;