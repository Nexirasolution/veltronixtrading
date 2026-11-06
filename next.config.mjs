const r2Host = process.env.R2_PUBLIC_URL ? new URL(process.env.R2_PUBLIC_URL).hostname : null;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      ...(r2Host ? [{ protocol: 'https', hostname: r2Host }] : []),
      { protocol: 'https', hostname: '**.r2.dev' },
      { protocol: 'https', hostname: 'imagedelivery.net' },
    ],
  },
  experimental: { serverComponentsExternalPackages: ['mongoose', 'bcryptjs', 'nodemailer'] },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      { source: '/(logo.webp|logo-icon.webp|placeholder.svg)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
};
export default nextConfig;
