import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/work` },
    ...getProjects().map((project) => ({ url: `${siteUrl}/work/${project.slug}` })),
  ];
}
