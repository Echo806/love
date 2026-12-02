import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "src/contents/posts",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      published: z.date(),
      draft: z.boolean().optional(),
      description: z.string().optional(),
      cover: z.string().optional(),
      preview: image().optional(),
      tags: z.array(z.string()).optional(),
      category: z.string().optional(),
      author: z.string().optional(),
      sourceLink: z.string().optional(),
      licenseName: z.string().optional(),
      licenseUrl: z.string().optional(),
    }),
});

const specs = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "src/contents/specs",
  }),
});

export const collections = { posts, specs };
