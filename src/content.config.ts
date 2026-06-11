import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const cases = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/cases" }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    role: z.string(),
    period: z.string(),
    status: z.string(),
    category: z.string(),
    link: z.string().optional(),
    publicLink: z.boolean().default(false),
    demoNote: z.string().optional(),
    featured: z.boolean().default(false),
    stack: z.array(z.string()),
    responsibilities: z.array(z.string()),
    highlights: z.array(z.string()),
    aiKeywords: z.array(z.string())
  })
});

export const collections = { cases };
