import { defineCollection, z } from 'astro:content';

const nonLinkValues = new Set(['private', 'none', 'n/a', 'na']);

const projectLinkSchema = z.string().trim().refine((value) => {
  if (nonLinkValues.has(value.toLowerCase())) {
    return true;
  }

  try {
    const parsedUrl = new URL(value);
    return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:';
  } catch {
    return false;
  }
}, 'Must be a valid http(s) URL or a non-link placeholder such as "private" or "none".');

const projects = defineCollection({
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tech: z.array(z.string()).min(1),
    images: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string()
        })
      )
      .min(1),
    repoUrl: projectLinkSchema.optional(),
    liveUrl: projectLinkSchema.optional(),
    order: z.number().int().nonnegative()
  })
});

export const collections = {
  projects
};
