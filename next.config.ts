import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // The old site's About page is now part of Who We Are.
    return [{ source: "/about", destination: "/who-we-are", permanent: true }];
  },
};

export default nextConfig;
