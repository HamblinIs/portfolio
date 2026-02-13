import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tech: z.array(z.string()).min(1),
    image: z.string(),
    imageAlt: z.string(),
    repoUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    order: z.number().int().nonnegative()
  })
});

export const collections = {
  projects
};