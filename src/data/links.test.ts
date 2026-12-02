import { describe, expect, it } from "bun:test";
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
});
