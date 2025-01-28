/** @type {import('next').NextConfig} */
const nextConfig = {

    experimental: {
        appDir: true,
        serverExternalPackages: ["mongoose"],
      },
      reactStrictMode: true,
};

export default nextConfig;
