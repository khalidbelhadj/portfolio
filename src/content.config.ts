import { z, defineCollection } from "astro:content";

const posts = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.date(),
    description: z.string().optional(),
    draft: z.boolean().default(false),
    // Name of a figure in src/components/figures/registry.ts
    hero: z.string().optional(),
  }),
});

export const collections = { posts };
