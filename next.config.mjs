/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["@hugeicons/core-free-icons", "framer-motion"],
  },
};

export default nextConfig;
