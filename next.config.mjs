/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // Keep server-only drivers here, but NEVER better-auth (due to better-auth/react hooks)
  serverExternalPackages: ['mongodb'],
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'media.istockphoto.com',
      },
    ],
  },
}

export default nextConfig
