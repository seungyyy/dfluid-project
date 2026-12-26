import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    turbopackFileSystemCacheForBuild: true
  },
  cacheComponents: true,
  partialPrefetching: true,
  serverExternalPackages: ['sharp'],

  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css'
      },
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js'
      }
    },
    resolveAlias: {
      '@ui/*': './src/ui/*'
    }
  }
};

export default nextConfig;
