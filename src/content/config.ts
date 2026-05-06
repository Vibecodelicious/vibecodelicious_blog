import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    glyph: z.enum(['t-piece', 'l-piece', 'square', 'cross', 'zigzag', 'long-bar']).default('t-piece'),
    accent: z.enum(['coral', 'lime', 'pink', 'plum']).default('coral'),
  }),
});

export const collections = { blog };
