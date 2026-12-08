/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [],
  },
  async redirects() {
    return [
      // Renamed practice area
      {
        source: "/orland-park/title-issues-attorney",
        destination: "/orland-park/title-search-attorney",
        permanent: true,
      },
      // Retired practice areas
      {
        source: "/orland-park/foreclosure-defense-lawyer",
        destination: "/practice-areas",
        permanent: true,
      },
      {
        source: "/orland-park/zoning-land-use-attorney",
        destination: "/practice-areas",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
