import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // For Organizers now lives on the merged Find a Venue page.
    return [{ source: "/organizers", destination: "/venues", permanent: true }];
  },
};

export default nextConfig;
