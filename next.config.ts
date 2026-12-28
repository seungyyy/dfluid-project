import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    turbopackFileSystemCacheForBuild: true
  },
  cacheComponents: true,
  partialPrefetching: true,
  serverExternalPackages: ['sharp', 'lodash'],
  httpAgentOptions: { keepAlive: true },
  output: 'standalone',
  compiler: {
    removeConsole: process.env.NEXT_PUBLIC_ENV === 'prod' ? true : false
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 100], // Next.js 16은 기본 [75] 제한이 있어 원하는 quality를 배열에 포함
    minimumCacheTTL: 2678400 // 31 days
  },
  distDir: 'dist',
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
