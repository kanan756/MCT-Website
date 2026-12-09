import { MetadataRoute } from "next";
import { getLiveBlogs, getLiveProjects, getLiveServices } from "@/lib/contentRepo";
import { INDUSTRIES_DATA } from "@/data/industries";
import { getAllServiceItems } from "@/data/servicesHelpers";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://mctwebsite-theta.vercel.app";
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/about/leadership", changeFrequency: "monthly", priority: 0.8 },
    { path: "/about/leadership/ravi-brahmbhatt", changeFrequency: "monthly", priority: 0.8 },
    { path: "/about/careers", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about/testimonials", changeFrequency: "monthly", priority: 0.8 },
    // { path: "/case-studies", changeFrequency: "weekly", priority: 0.9 },
    { path: "/services", changeFrequency: "monthly", priority: 0.9 },
    { path: "/industries", changeFrequency: "monthly", priority: 0.9 },
    { path: "/products", changeFrequency: "weekly", priority: 0.9 },
    { path: "/products/crm", changeFrequency: "weekly", priority: 0.9 },
    { path: "/products/crm/cleanmail-pro", changeFrequency: "weekly", priority: 0.9 },
    { path: "/products/crm/multiselect", changeFrequency: "weekly", priority: 0.9 },
    { path: "/products/crm/salespro", changeFrequency: "weekly", priority: 0.9 },
    { path: "/products/ai", changeFrequency: "weekly", priority: 0.9 },
    { path: "/products/ai/intellikb", changeFrequency: "weekly", priority: 0.9 },
    { path: "/products/erp", changeFrequency: "weekly", priority: 0.9 },
    { path: "/products/erp/taxinvoicepro", changeFrequency: "weekly", priority: 0.9 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.9 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/support", changeFrequency: "monthly", priority: 0.7 },
    { path: "/disclaimer", changeFrequency: "yearly", priority: 0.5 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.5 },
    { path: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.5 },
  ];

  const [blogs, projects, serviceCategories] = await Promise.all([
    getLiveBlogs().catch(() => []),
    getLiveProjects().catch(() => []),
    getLiveServices().catch(() => []),
  ]);

  const serviceItems = getAllServiceItems(serviceCategories);

  const entries = new Map<string, MetadataRoute.Sitemap[number]>();

  for (const r of staticRoutes) {
    const url = `${baseUrl}${r.path}`;
    entries.set(url, {
      url,
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    });
  }

  for (const ind of INDUSTRIES_DATA) {
    if (!ind.slug) continue;
    const url = `${baseUrl}/industries/${ind.slug}`;
    entries.set(url, {
      url,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  for (const svc of serviceItems) {
    if (!svc.id) continue;
    const url = `${baseUrl}/services/${svc.id}`;
    entries.set(url, {
      url,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  /* Case Studies hidden for now
  for (const project of projects) {
    if (!project.slug) continue;
    const url = `${baseUrl}/case-studies/${project.slug}`;
    entries.set(url, {
      url,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }
  */

  for (const post of blogs) {
    if (!post.slug || post.published === false) continue;
    const parsedDate = post.date ? new Date(post.date) : now;
    const lastModified = isNaN(parsedDate.getTime()) ? now : parsedDate;
    const url = `${baseUrl}/blog/${post.slug}`;
    entries.set(url, {
      url,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  return Array.from(entries.values());
}
