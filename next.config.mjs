// Test pages from the 2026 redesign. They carry old prices, dates and refund
// rules, so each one leads to the page that replaced it.
const OLD_TEST_PAGES = {
  '/home2': '/',
  '/home3': '/',
  '/home5': '/',
  '/about2': '/',
  '/faq2': '/',
  '/test': '/',
  '/kingsway-video-test': '/',
  '/agenda2': '/agenda',
  '/speakers2': '/speakers',
  '/sponsors2': '/sponsors',
  '/sponsors3': '/sponsors',
  '/plan-your-trip2': '/visit-shenzhen',
  '/contact2': '/#contact',
};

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
      // One address for everything: www goes to the same page without www.
      // Form posts and page files are left alone, for people who still have a www page open.
      {
        source: '/:path((?!api/|_next/).*)',
        has: [{ type: 'host', value: 'www.shenzhenseoconference.com' }],
        destination: 'https://shenzhenseoconference.com/:path',
        statusCode: 301,
      },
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
      ...Object.entries(OLD_TEST_PAGES).map(([source, destination]) => ({ source, destination, statusCode: 301 })),
    ];
  },
  async headers() {
    return [
      // The preview address is for the team only, so keep it out of search engines.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'szseo.bridgethegap.ai' }],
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
