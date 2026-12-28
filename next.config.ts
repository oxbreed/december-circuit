import type { NextConfig } from "next";
import { slugHistory } from "./app/slug-history";

const eventSlugRedirects = slugHistory().map(({ from, to }) => ({
  source: `/events/${from}`,
  destination: `/events/${to}`,
  permanent: true,
}));

// Zaama Disco moved from the Daily Post Monday date to the organiser's Sunday date.
const retiredEventRedirects = [
  {
    source: "/events/accra-21-december-2026-black-sherif-s-zaama-disco",
    destination: "/events/accra-20-december-2026-black-sherif-s-zaama-disco",
    permanent: true,
  },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    agentUpgrade: "security",
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/cities/lagos", destination: "/lagos", permanent: true },
      { source: "/cities/accra", destination: "/accra", permanent: true },
      { source: "/cities/abuja", destination: "/abuja", permanent: true },
      ...retiredEventRedirects,
      ...eventSlugRedirects,
    ];
  },
};

export default nextConfig;
