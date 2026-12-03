import type { NextConfig } from "next";
import { assertShortLinks, shortLinks } from "./src/data/links";

assertShortLinks(shortLinks);

const nextConfig: NextConfig = {
  typedRoutes: true,
  experimental: {
    viewTransition: true,
  },
  async redirects() {
    return [
      ...shortLinks.map((link) => ({
        source: `/${link.slug}`,
        destination: link.destination,
        permanent: true,
      })),
      {
        source: "/marifet/indir",
        destination: "https://marifet.mahiruslu.com/indir",
        permanent: true,
      },
      {
        source: "/marifet/get",
        destination: "https://marifet.mahiruslu.com/get",
        permanent: true,
      },
      {
        source: "/marifet/es/descargar",
        destination: "https://marifet.mahiruslu.com/es/descargar",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
