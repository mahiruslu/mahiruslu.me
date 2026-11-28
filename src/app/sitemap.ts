import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { caseStudyProjects } from "@/data/projects";

const routes = ["", "/projects", "/timeline", "/blog", "/contact"];
const baseUrl = profile.siteUrl;
const lastModified = new Date("2026-11-23");
const marifetAdded = new Date("2026-11-28");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: route === "" || route === "/projects" ? marifetAdded : lastModified,
      changeFrequency: route === "" ? ("monthly" as const) : ("weekly" as const),
      priority: route === "" ? 1 : 0.8,
    })),
    ...caseStudyProjects.map((project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified: project.slug === "marifet" ? marifetAdded : lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
