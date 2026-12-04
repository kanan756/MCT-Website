// Google Sheets import preserved (commented out for MySQL migration)
// import { isGoogleConfigured, getSheetRows } from "@/lib/googleSheets";
import { isMySQLConfigured, queryRows } from "@/lib/mysql";
import { INITIAL_BLOGS, BlogPost } from "@/data/blogs";
import { PROJECTS, Project } from "@/data/projects";
import { servicesData, ServiceCategory } from "@/data/services";

export interface BlogComment {
  id: string;
  slug: string;
  name: string;
  email: string;
  website?: string;
  message: string;
  submittedAt: string;
  status: string;
}

/**
 * Fetch blogs: reads from MySQL when configured, falling back to static INITIAL_BLOGS
 */
export async function getLiveBlogs(): Promise<BlogPost[]> {
  try {
    if (isMySQLConfigured()) {
      const rows = await queryRows<any>("SELECT * FROM `blogs` ORDER BY `id` DESC");
      if (rows.length > 0) {
        return rows.map((r: any) => ({
          slug: String(r.slug || ""),
          title: String(r.title || ""),
          category: String(r.category || ""),
          author: String(r.author || "MCT Team"),
          date: String(r.date || new Date().toISOString().split("T")[0]),
          readTime: String(r.readTime || "5 min read"),
          image: String(r.image || ""),
          summary: String(r.summary || ""),
          content: String(r.content || ""),
          tags: Array.isArray(r.tags) ? r.tags : typeof r.tags === "string" && r.tags ? r.tags.split(",").map((s: string) => s.trim()) : [],
          published: r.published === undefined || r.published === "" ? true : Boolean(r.published === true || r.published === "true" || r.published === "TRUE" || r.published === "1" || r.published === 1),
        }));
      }
    }
    /* --- Google Sheets fallback preserved ---
    if (isGoogleConfigured()) {
      const rows = await getSheetRows("Blogs");
      return (rows || []).map((r: any) => ({
        slug: String(r.slug || ""),
        title: String(r.title || ""),
        category: String(r.category || ""),
        author: String(r.author || "MCT Team"),
        date: String(r.date || new Date().toISOString().split("T")[0]),
        readTime: String(r.readTime || "5 min read"),
        image: String(r.image || ""),
        summary: String(r.summary || ""),
        content: String(r.content || ""),
        tags: Array.isArray(r.tags) ? r.tags : typeof r.tags === "string" ? r.tags.split(",").map((s: string) => s.trim()) : [],
        published: r.published === undefined || r.published === "" ? true : Boolean(r.published === true || r.published === "true" || r.published === "TRUE" || r.published === "1" || r.published === 1),
      }));
    }
    */
  } catch (err) {
    console.warn("Could not fetch blogs from MySQL, falling back to static:", err);
  }
  return INITIAL_BLOGS;
}

export async function getLiveBlogBySlug(slug: string): Promise<BlogPost | undefined> {
  const blogs = await getLiveBlogs();
  return blogs.find((b) => b.slug === slug);
}

/**
 * Fetch projects: reads from MySQL when configured, falling back to static PROJECTS
 */
export async function getLiveProjects(): Promise<Project[]> {
  try {
    if (isMySQLConfigured()) {
      const rows = await queryRows<any>("SELECT * FROM `projects` ORDER BY `id` DESC");
      if (rows.length > 0) {
        return rows.map((r: any) => ({
          slug: String(r.slug || ""),
          name: String(r.name || ""),
          solutionCategory: String(r.solutionCategory || ""),
          tagline: String(r.tagline || ""),
          client: String(r.client || ""),
          location: String(r.location || ""),
          duration: String(r.duration || ""),
          year: String(r.year || ""),
          image: String(r.image || ""),
          heroImage: String(r.heroImage || ""),
          tags: Array.isArray(r.tags) ? r.tags : typeof r.tags === "string" && r.tags ? r.tags.split(",").map((s: string) => s.trim()) : [],
          summary: String(r.summary || ""),
          overview: Array.isArray(r.overview) ? r.overview : typeof r.overview === "string" && r.overview ? [r.overview] : [],
          businessChallenges: Array.isArray(r.businessChallenges) ? r.businessChallenges : typeof r.businessChallenges === "string" && r.businessChallenges ? [r.businessChallenges] : [],
          solutionDelivered: Array.isArray(r.solutionDelivered) ? r.solutionDelivered : typeof r.solutionDelivered === "string" && r.solutionDelivered ? [r.solutionDelivered] : [],
          capabilities: Array.isArray(r.capabilities) ? r.capabilities : [],
          businessValues: Array.isArray(r.businessValues) ? r.businessValues : typeof r.businessValues === "string" && r.businessValues ? [r.businessValues] : [],
          technologies: Array.isArray(r.technologies) ? r.technologies : typeof r.technologies === "string" && r.technologies ? r.technologies.split(",").map((s: string) => s.trim()) : [],
        }));
      }
    }
    /* --- Google Sheets fallback preserved ---
    if (isGoogleConfigured()) {
      const rows = await getSheetRows("Projects");
      return (rows || []).map((r: any) => ({
        slug: String(r.slug || ""),
        name: String(r.name || ""),
        solutionCategory: String(r.solutionCategory || ""),
        tagline: String(r.tagline || ""),
        client: String(r.client || ""),
        location: String(r.location || ""),
        duration: String(r.duration || ""),
        year: String(r.year || ""),
        image: String(r.image || ""),
        heroImage: String(r.heroImage || ""),
        tags: Array.isArray(r.tags) ? r.tags : typeof r.tags === "string" ? r.tags.split(",").map((s: string) => s.trim()) : [],
        summary: String(r.summary || ""),
        overview: Array.isArray(r.overview) ? r.overview : typeof r.overview === "string" ? [r.overview] : [],
        businessChallenges: Array.isArray(r.businessChallenges) ? r.businessChallenges : typeof r.businessChallenges === "string" ? [r.businessChallenges] : [],
        solutionDelivered: Array.isArray(r.solutionDelivered) ? r.solutionDelivered : typeof r.solutionDelivered === "string" ? [r.solutionDelivered] : [],
        capabilities: Array.isArray(r.capabilities) ? r.capabilities : [],
        businessValues: Array.isArray(r.businessValues) ? r.businessValues : typeof r.businessValues === "string" ? [r.businessValues] : [],
        technologies: Array.isArray(r.technologies) ? r.technologies : [],
      }));
    }
    */
  } catch (err) {
    console.warn("Could not fetch projects from MySQL, falling back to static:", err);
  }
  return PROJECTS;
}

export async function getLiveProjectBySlug(slug: string): Promise<Project | undefined> {
  const projects = await getLiveProjects();
  return projects.find((p) => p.slug === slug);
}

/**
 * Fetch services: always returns static hardcoded servicesData (no Google Sheets dependency)
 */
export async function getLiveServices(): Promise<ServiceCategory[]> {
  return servicesData;
}

/**
 * Fetch approved blog comments from MySQL when configured
 */
export async function getLiveComments(slug?: string): Promise<BlogComment[]> {
  if (!isMySQLConfigured()) {
    return [];
  }
  try {
    const sql = slug
      ? "SELECT * FROM `comments` WHERE `slug` = ? AND (`status` = '' OR LOWER(`status`) = 'approved') ORDER BY `created_at` DESC"
      : "SELECT * FROM `comments` WHERE (`status` = '' OR LOWER(`status`) = 'approved') ORDER BY `created_at` DESC";
    const rows = await queryRows<any>(sql, slug ? [slug] : []);
    return rows
      .filter((r: any) => r && r.name && r.message)
      .map((r: any) => ({
        id: String(r.id || ""),
        slug: String(r.slug || "general"),
        name: String(r.name || ""),
        email: String(r.email || ""),
        website: String(r.website || ""),
        message: String(r.message || ""),
        submittedAt: String(r.submittedAt || ""),
        status: String(r.status || "Approved"),
      }));
  } catch (err) {
    console.warn("Could not fetch comments from MySQL:", err);
    return [];
  }
  /* --- Google Sheets fallback preserved ---
  if (!isGoogleConfigured()) {
    return [];
  }
  try {
    const rows = await getSheetRows("Comments");
    let comments: BlogComment[] = (rows || [])
      .filter((r: any) => r && r.name && r.message)
      .map((r: any) => ({
        id: String(r.id || ""),
        slug: String(r.slug || "general"),
        name: String(r.name || ""),
        email: String(r.email || ""),
        website: String(r.website || ""),
        message: String(r.message || ""),
        submittedAt: String(r.submittedAt || ""),
        status: String(r.status || "Approved"),
      }))
      .filter((c) => {
        const st = c.status.trim().toLowerCase();
        return st === "" || st === "approved";
      });

    if (slug) {
      comments = comments.filter((c) => c.slug === slug);
    }

    return comments.reverse();
  } catch (err) {
    console.warn("Could not fetch comments from Google Sheet:", err);
    return [];
  }
  */
}
