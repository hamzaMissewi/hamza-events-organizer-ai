/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  // eslint: {
  //   ignoreDuringBuilds: true,
  // },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "img.clerk.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  // output: "standalone",
  // Production optimizations
  productionBrowserSourceMaps: false,
  // Disable static generation to avoid hydration issues
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
