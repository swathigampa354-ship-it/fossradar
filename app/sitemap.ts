import { MetadataRoute } from "next";
import { loadAllProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

// Revalidate sitemap every hour to ensure new projects appear
// Fully static: content comes from git-tracked data files, so it is
// regenerated on every deploy/build (no ISR needed, and ISR is
// incompatible with the GitHub Pages static export).
export const revalidate = false;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteUrl;
  const projects = loadAllProjects();

  // Static pages
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/radar`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/submit`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Project pages
  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(project.added_at),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...routes, ...projectRoutes];
}
