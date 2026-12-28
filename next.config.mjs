/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ['lucide-react', '@radix-ui/react-icons'],
  },
  turbopack: {
    root: process.cwd(),
  },
  allowedDevOrigins: ['localhost', '127.0.0.1'],
  async redirects() {
    return [
      {
        source: '/plan-your-trip',
        destination: '/visit-shenzhen',
        statusCode: 301,
      },
      {
        source: '/contact',
        destination: '/#contact',
        statusCode: 301,
      },
      // Temporary on purpose: /2027 becomes that year's archive page later.
      {
        source: '/2027',
        destination: '/',
        statusCode: 302,
      },
      // Old copies of the sponsors and speakers pages, still carrying 2026 text.
      {
        source: '/sponsors5',
        destination: '/sponsors',
        statusCode: 301,
      },
      {
        source: '/speakers5',
        destination: '/speakers',
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      // The preview address is for the team only, so keep it out of search engines.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'preview.shenzhenseoconference.com' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/:path*.mp4',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'Accept-Ranges',
            value: 'bytes',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
