import { describe, expect, it } from "bun:test";
import nextConfig from "../../next.config.ts";
import { assertShortLinks, shortLinks } from "./links.ts";

describe("short links", () => {
  it("keeps slugs unique, off existing pages, and pointed at a fixed destination", () => {
    expect(() => assertShortLinks(shortLinks)).not.toThrow();
  });

  it("sends each own app to its get page and cv to the pdf", () => {
    expect(shortLinks).toEqual([
      { slug: "marifet", destination: "https://marifet.mahiruslu.com/get" },
      { slug: "nimbo", destination: "https://nimbo.mahiruslu.com/get" },
      { slug: "bulgu", destination: "https://bulgu.mahiruslu.com/get" },
      { slug: "cv", destination: "/Mahir-Uslu-CV.pdf" },
    ]);
  });

  it("keeps /marifet on /get and sends the language paths to the same paths", async () => {
    expect(shortLinks.find((link) => link.slug === "marifet")?.destination).toBe(
      "https://marifet.mahiruslu.com/get",
    );

    const redirects = await nextConfig.redirects?.();
    const marifet = redirects?.filter(
      (rule) => rule.source === "/marifet" || rule.source.startsWith("/marifet/"),
    );

    expect(marifet).toEqual([
      {
        source: "/marifet",
        destination: "https://marifet.mahiruslu.com/get",
        permanent: true,
      },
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
    ]);
  });
});
