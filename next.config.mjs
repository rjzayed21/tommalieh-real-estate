/** @type {import('next').NextConfig} */

// Practice pages used to live under /orland-park/<slug>. They moved to
// /practice-areas/<slug> so they aren't tied to one town.
const PRACTICE_AREA_SLUGS = [
  "residential-real-estate-lawyer",
  "commercial-real-estate-attorney",
  "real-estate-closing-attorney",
  "title-search-attorney",
  "purchase-agreement-lawyer",
  "landlord-tenant-lawyer",
  "real-estate-litigation-attorney",
  "short-sale-attorney",
  "quitclaim-deed-lawyer",
  "land-installment-agreement-lawyer",
  "trust-agreement-lawyer",
];

// Town pages used to live at /<town>/real-estate-lawyer. They moved to
// /areas-we-serve/<town>, under the existing Areas We Serve hub.
const LOCATION_SLUGS = [
  "orland-park",
  "tinley-park",
  "joliet",
  "naperville",
  "chicago",
  "aurora",
];

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [],
  },
  async redirects() {
    return [
      // Renamed practice area (points straight at the new URL to avoid a chain)
      {
        source: "/orland-park/title-issues-attorney",
        destination: "/practice-areas/title-search-attorney",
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
      // Old town pages -> /areas-we-serve/<town>
      ...LOCATION_SLUGS.map((slug) => ({
        source: `/${slug}/real-estate-lawyer`,
        destination: `/areas-we-serve/${slug}`,
        permanent: true,
      })),
      // Old practice pages -> /practice-areas/<slug>
      ...PRACTICE_AREA_SLUGS.map((slug) => ({
        source: `/orland-park/${slug}`,
        destination: `/practice-areas/${slug}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
