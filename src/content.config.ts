import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const chapters = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/chapters' }),
  schema: z.object({
    order: z.number(),
    chapterLabel: z.string(),
    labCode: z.string(),
    title: z.string(),
    subtitle: z.string(),
    date: z.string(),
    excerpt: z.string(),
    wordCount: z.number(),
    readingMinutes: z.number(),
    tags: z.array(z.string()).default([]),
    sourceRef: z.string().optional(),
    notes: z
      .array(
        z.object({
          num: z.number(),
          text: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { chapters };
