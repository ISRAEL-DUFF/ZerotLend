import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'suiet-wallet-alpha.s3.ap-east-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: "https",
        hostname: "cdn.martianwallet.xyz",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "sui-wallet-adapter.s3.ap-southeast-1.amazonaws.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "ethoswallet.xyz",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "glass.art",
        port: "",
        pathname: "/Logos/**",
      },
      {
        protocol: "https",
        hostname: "spacecywallet.com",
        port: "",
        pathname: "/**",
      }
    ],
  },
};

export default nextConfig;
