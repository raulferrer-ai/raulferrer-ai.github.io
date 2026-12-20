import { defineCollection, z } from "astro:content";

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    titleEs: z.string(),
    summary: z.string(),
    summaryEs: z.string(),
    bodyEs: z.array(z.string()).min(1),
    category: z.string(),
    technologies: z.array(z.string()),
    status: z.enum(["in-development", "active", "completed", "concept"]),
    visibility: z.enum(["public", "private", "showcase"]),
    featured: z.boolean().default(false),
    github: z.string().url().nullable().default(null),
    demo: z.string().url().nullable().default(null),
    showArchitecture: z.boolean().default(true),
    showScreenshots: z.boolean().default(false),
    showCodeSnippets: z.boolean().default(false),
    showMetrics: z.boolean().default(false)
  }).superRefine((project, context) => {
    if (project.visibility === "private" && project.github !== null) {
      context.addIssue({
        code: "custom",
        path: ["github"],
        message: "Private projects must never expose a GitHub URL."
      });
    }
  })
});

const articles = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    published: z.coerce.date(),
    source: z.enum(["personal-blog", "medium"]),
    originalUrl: z.string().url(),
    language: z.enum(["en", "es"]),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    license: z.string().optional()
  })
});

export const collections = { projects, articles };
