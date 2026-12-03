import type { MetadataRoute } from "next";
import { cheatSheets } from "@/content/learn";
import { notes } from "@/content/notes";
import { work } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/work`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/classes`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/learn`, changeFrequency: "monthly", priority: 0.9 },
    ...["roadmap", "cheatsheets", "projects", "resources"].map((page) => ({
      url: `${siteUrl}/learn/${page}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...cheatSheets.map((sheet) => ({
      url: `${siteUrl}/learn/cheatsheets/${sheet.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${siteUrl}/notes`, changeFrequency: "weekly", priority: 0.7 },
    ...notes.map((note) => ({ url: `${siteUrl}/notes/${note.slug}`, lastModified: note.date, changeFrequency: "yearly" as const, priority: 0.6 })),
    { url: `${siteUrl}/now`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/uses`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${siteUrl}/videos`, changeFrequency: "weekly", priority: 0.7 },
    ...work.map((project) => ({
      url: `${siteUrl}/work/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
