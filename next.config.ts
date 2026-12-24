import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.bacii.online' }],
        destination: 'https://bacii.online/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
