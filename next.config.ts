import type { NextConfig } from "next";
import { assertShortLinks, shortLinks } from "./src/data/links";

assertShortLinks(shortLinks);

const nextConfig: NextConfig = {
  typedRoutes: true,
  experimental: {
    viewTransition: true,
  },
  async redirects() {
    return shortLinks.map((link) => ({
      source: `/${link.slug}`,
      destination: link.destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
