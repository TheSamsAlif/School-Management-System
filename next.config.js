/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  ...(isGitHubPages
    ? {
        output: 'export',
        basePath: '/School-Management-System',
        assetPrefix: '/School-Management-System',
        images: { unoptimized: true },
      }
    : {}),
};

module.exports = nextConfig;
