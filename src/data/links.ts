export type ShortLink = {
  slug: string;
  destination: string;
};

/** Top-level pages. A short link must not take one of these paths. */
export const reservedShortLinkSlugs = ["projects", "timeline", "blog", "contact"] as const;

export const shortLinks = [
  { slug: "marifet", destination: "https://marifet.mahiruslu.com/get" },
  { slug: "nimbo", destination: "https://nimbo.mahiruslu.com/get" },
  { slug: "bulgu", destination: "https://bulgu.mahiruslu.com/get" },
  { slug: "cv", destination: "/Mahir-Uslu-CV.pdf" },
] as const satisfies readonly ShortLink[];

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function assertShortLinks(links: readonly ShortLink[]) {
  const reserved = new Set<string>(reservedShortLinkSlugs);
  const seen = new Set<string>();

  for (const link of links) {
    if (!slugPattern.test(link.slug)) {
      throw new Error(`Invalid short link slug: ${link.slug}`);
    }
    if (reserved.has(link.slug)) {
      throw new Error(`Short link collides with a page: ${link.slug}`);
    }
    if (seen.has(link.slug)) {
      throw new Error(`Duplicate short link: ${link.slug}`);
    }
    seen.add(link.slug);

    const external = link.destination.startsWith("https://");
    const local = link.destination.startsWith("/") && !link.destination.startsWith("//");
    if (!external && !local) {
      throw new Error(`Short link destination must be an https URL or a site path: ${link.slug}`);
    }
  }
}
